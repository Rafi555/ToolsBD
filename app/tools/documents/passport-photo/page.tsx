"use client";

import { useState, useRef } from "react";
import { Camera, Upload, Download } from "lucide-react";
import ModuleLayout from "@/components/ModuleLayout";
import Button from "@/components/ui/Button";
import EmptyState from "@/components/EmptyState";
import ReactCrop, { type Crop as CropType, centerCrop, makeAspectCrop } from "react-image-crop";
import "react-image-crop/dist/ReactCrop.css";

const SIZES = [
  { name: "BD Passport (45×35mm)", ratio: 45 / 35 },
  { name: "Visa (600×600)", ratio: 1 },
  { name: "2×2 inch", ratio: 1 },
  { name: "35×45mm (Schengen)", ratio: 35 / 45 },
  { name: "33×48mm", ratio: 33 / 48 },
];

export default function PassportPhotoPage() {
  const [src, setSrc] = useState<string | null>(null);
  const [sizeIdx, setSizeIdx] = useState(0);
  const [crop, setCrop] = useState<CropType>();
  const [completedCrop, setCompletedCrop] = useState<CropType | null>(null);
  const [bg, setBg] = useState<"white" | "blue" | "red">("white");
  const imgRef = useRef<HTMLImageElement>(null);

  const size = SIZES[sizeIdx];

  const handleFile = (f: File | null) => {
    if (!f) return;
    const reader = new FileReader();
    reader.onload = () => setSrc(reader.result as string);
    reader.readAsDataURL(f);
  };

  const onImageLoad = (e: React.SyntheticEvent<HTMLImageElement>) => {
    const { width, height } = e.currentTarget;
    const c = centerCrop(makeAspectCrop({ unit: "%", width: 70 }, size.ratio, width, height), width, height);
    setCrop(c);
  };

  const download = async () => {
    if (!completedCrop || !imgRef.current) return;
    const image = imgRef.current;
    const scaleX = image.naturalWidth / image.width;
    const scaleY = image.naturalHeight / image.height;
    const cropW = completedCrop.width * scaleX;
    const cropH = completedCrop.height * scaleY;

    const dpi = 300;
    const mmToInch = (mm: number) => (mm / 25.4) * dpi;
    const finalW = mmToInch(size.ratio >= 1 ? 45 : 35);
    const finalH = mmToInch(size.ratio >= 1 ? 35 : 45);

    const canvas = document.createElement("canvas");
    canvas.width = finalW;
    canvas.height = finalH;
    const ctx = canvas.getContext("2d")!;

    ctx.fillStyle = bg === "white" ? "#ffffff" : bg === "blue" ? "#3b82f6" : "#ef4444";
    ctx.fillRect(0, 0, finalW, finalH);

    ctx.drawImage(image, completedCrop.x * scaleX, completedCrop.y * scaleY, cropW, cropH, 0, 0, finalW, finalH);

    canvas.toBlob((blob) => {
      if (!blob) return;
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `passport-photo-${sizeIdx}.jpg`;
      a.click();
      URL.revokeObjectURL(url);
    }, "image/jpeg", 0.95);
  };

  return (
    <ModuleLayout
      title="Passport Photo Generator"
      description="Create BD passport, visa, or ID photos with the correct dimensions and background."
      icon={Camera}
      breadcrumb={[{ label: "Home", href: "/" }, { label: "Documents" }, { label: "Passport Photo" }]}
    >
      <div className="space-y-4">
        {!src ? (
          <label className="block border-2 border-dashed border-slate-300 dark:border-slate-700 rounded-xl p-8 text-center cursor-pointer hover:border-emerald-500 transition-colors">
            <Upload className="mx-auto text-slate-400 mb-2" size={32} />
            <p className="text-sm font-medium">Upload a clear, well-lit face photo</p>
            <p className="text-xs text-slate-500 mt-1">Plain background, looking straight, ears visible</p>
            <input type="file" accept="image/*" onChange={(e) => handleFile(e.target.files?.[0] || null)} className="hidden" />
          </label>
        ) : (
          <>
            <div>
              <label className="block text-xs font-medium mb-1">Photo Size</label>
              <div className="flex flex-wrap gap-2">
                {SIZES.map((s, i) => (
                  <button key={s.name} onClick={() => setSizeIdx(i)} className={`px-3 py-1.5 text-xs font-medium rounded-lg ${sizeIdx === i ? "bg-emerald-600 text-white" : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300"}`}>
                    {s.name}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium mb-1">Background</label>
              <div className="flex gap-2">
                {(["white", "blue", "red"] as const).map((b) => (
                  <button key={b} onClick={() => setBg(b)} className={`px-3 py-1.5 text-xs font-medium rounded-lg border-2 ${bg === b ? "border-emerald-500" : "border-transparent"} ${b === "white" ? "bg-white text-slate-700" : b === "blue" ? "bg-blue-500 text-white" : "bg-red-500 text-white"}`}>
                    {b}
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-slate-100 dark:bg-slate-800 p-3 rounded-lg flex justify-center">
              <ReactCrop crop={crop} onChange={(_, percentCrop) => setCrop(percentCrop)} onComplete={(c) => setCompletedCrop(c)} aspect={size.ratio} keepSelection>
                <img ref={imgRef} src={src} onLoad={onImageLoad} alt="passport" className="max-h-[500px]" />
              </ReactCrop>
            </div>

            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setSrc(null)}>Change Image</Button>
              <Button onClick={download} disabled={!completedCrop}><Download size={16} /> Download Photo</Button>
            </div>
          </>
        )}

        {!src && <EmptyState icon={Camera} title="No photo uploaded" description="Upload a clear front-facing photo to convert into a passport/visa photo." />}
      </div>
    </ModuleLayout>
  );
}
