"use client";

import { useState, useRef } from "react";
import { Crop, Upload, Download } from "lucide-react";
import ModuleLayout from "@/components/ModuleLayout";
import Button from "@/components/ui/Button";
import EmptyState from "@/components/EmptyState";
import ReactCrop, { type Crop as CropType, centerCrop, makeAspectCrop } from "react-image-crop";
import "react-image-crop/dist/ReactCrop.css";

const PRESETS = [
  { name: "Free", ratio: undefined },
  { name: "Square (1:1)", ratio: 1 },
  { name: "A4 (210:297)", ratio: 210 / 297 },
  { name: "Passport (45:35)", ratio: 45 / 35 },
  { name: "ID Card (85.6:53.98)", ratio: 85.6 / 53.98 },
  { name: "Wide 16:9", ratio: 16 / 9 },
];

export default function CropperPage() {
  const [src, setSrc] = useState<string | null>(null);
  const [crop, setCrop] = useState<CropType>();
  const [completedCrop, setCompletedCrop] = useState<CropType | null>(null);
  const [aspect, setAspect] = useState<number | undefined>(undefined);
  const imgRef = useRef<HTMLImageElement>(null);

  const handleFile = (f: File | null) => {
    if (!f) return;
    const reader = new FileReader();
    reader.onload = () => setSrc(reader.result as string);
    reader.readAsDataURL(f);
  };

  const onImageLoad = (e: React.SyntheticEvent<HTMLImageElement>) => {
    const { width, height } = e.currentTarget;
    if (aspect) {
      const c = centerCrop(makeAspectCrop({ unit: "%", width: 80 }, aspect, width, height), width, height);
      setCrop(c);
    }
  };

  const downloadCrop = async () => {
    if (!completedCrop || !imgRef.current) return;
    const image = imgRef.current;
    const scaleX = image.naturalWidth / image.width;
    const scaleY = image.naturalHeight / image.height;

    const canvas = document.createElement("canvas");
    canvas.width = completedCrop.width * scaleX;
    canvas.height = completedCrop.height * scaleY;
    const ctx = canvas.getContext("2d")!;
    ctx.drawImage(
      image,
      completedCrop.x * scaleX,
      completedCrop.y * scaleY,
      completedCrop.width * scaleX,
      completedCrop.height * scaleY,
      0,
      0,
      canvas.width,
      canvas.height
    );

    canvas.toBlob((blob) => {
      if (!blob) return;
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `cropped-${Date.now()}.png`;
      a.click();
      URL.revokeObjectURL(url);
    }, "image/png");
  };

  return (
    <ModuleLayout
      title="Image Cropper"
      description="Crop images to standard document dimensions (A4, ID, passport, square, etc)."
      icon={Crop}
      breadcrumb={[{ label: "Home", href: "/" }, { label: "Documents" }, { label: "Cropper" }]}
    >
      <div className="space-y-4">
        {!src ? (
          <label className="block border-2 border-dashed border-slate-300 dark:border-slate-700 rounded-xl p-8 text-center cursor-pointer hover:border-emerald-500 transition-colors">
            <Upload className="mx-auto text-slate-400 mb-2" size={32} />
            <p className="text-sm font-medium">Upload an image to crop</p>
            <input type="file" accept="image/*" onChange={(e) => handleFile(e.target.files?.[0] || null)} className="hidden" />
          </label>
        ) : (
          <>
            <div className="flex flex-wrap gap-2">
              {PRESETS.map((p) => (
                <button
                  key={p.name}
                  onClick={() => setAspect(p.ratio)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-lg ${
                    aspect === p.ratio ? "bg-emerald-600 text-white" : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
                  }`}
                >
                  {p.name}
                </button>
              ))}
            </div>

            <div className="bg-slate-100 dark:bg-slate-800 p-3 rounded-lg flex justify-center">
              <ReactCrop
                crop={crop}
                onChange={(_, percentCrop) => setCrop(percentCrop)}
                onComplete={(c) => setCompletedCrop(c)}
                aspect={aspect}
                keepSelection
              >
                <img ref={imgRef} src={src} onLoad={onImageLoad} alt="to crop" className="max-h-[500px]" />
              </ReactCrop>
            </div>

            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setSrc(null)}>Change Image</Button>
              <Button onClick={downloadCrop} disabled={!completedCrop}>
                <Download size={16} /> Download Cropped
              </Button>
            </div>
          </>
        )}

        {!src && <EmptyState icon={Crop} title="No image loaded" description="Upload an image and apply aspect-ratio presets to crop." />}
      </div>
    </ModuleLayout>
  );
}
