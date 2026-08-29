"use client";

import { useState, useRef } from "react";
import { FileText, Upload, Download, X, ArrowUp, ArrowDown } from "lucide-react";
import ModuleLayout from "@/components/ModuleLayout";
import Button from "@/components/ui/Button";
import EmptyState from "@/components/EmptyState";
import { jsPDF } from "jspdf";

interface ImageFile {
  id: string;
  file: File;
  preview: string;
}

export default function ImageToPdfPage() {
  const [images, setImages] = useState<ImageFile[]>([]);
  const [busy, setBusy] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFiles = (files: FileList | null) => {
    if (!files) return;
    const newImages: ImageFile[] = Array.from(files)
      .filter((f) => f.type.startsWith("image/"))
      .map((f) => ({
        id: `${Date.now()}-${Math.random()}`,
        file: f,
        preview: URL.createObjectURL(f),
      }));
    setImages((prev) => [...prev, ...newImages]);
  };

  const remove = (id: string) => {
    setImages((prev) => {
      const target = prev.find((p) => p.id === id);
      if (target) URL.revokeObjectURL(target.preview);
      return prev.filter((p) => p.id !== id);
    });
  };

  const move = (index: number, dir: -1 | 1) => {
    setImages((prev) => {
      const newArr = [...prev];
      const target = index + dir;
      if (target < 0 || target >= newArr.length) return prev;
      [newArr[index], newArr[target]] = [newArr[target], newArr[index]];
      return newArr;
    });
  };

  const convert = async () => {
    if (images.length === 0) return;
    setBusy(true);
    try {
      const pdf = new jsPDF({ unit: "mm", format: "a4" });
      const pageW = pdf.internal.pageSize.getWidth();
      const pageH = pdf.internal.pageSize.getHeight();

      for (let i = 0; i < images.length; i++) {
        const img = images[i];
        const dataUrl = await new Promise<string>((resolve) => {
          const reader = new FileReader();
          reader.onload = () => resolve(reader.result as string);
          reader.readAsDataURL(img.file);
        });

        const dims = await new Promise<{ w: number; h: number }>((resolve) => {
          const im = new Image();
          im.onload = () => resolve({ w: im.width, h: im.height });
          im.src = dataUrl;
        });

        const ratio = Math.min(pageW / dims.w, pageH / dims.h);
        const w = dims.w * ratio;
        const h = dims.h * ratio;
        const x = (pageW - w) / 2;
        const y = (pageH - h) / 2;

        if (i > 0) pdf.addPage();
        const fmt = img.file.type === "image/png" ? "PNG" : "JPEG";
        pdf.addImage(dataUrl, fmt, x, y, w, h);
      }

      pdf.save(`bdtools-images-${Date.now()}.pdf`);
    } catch (e) {
      console.error(e);
      alert("Conversion failed. Please try again.");
    } finally {
      setBusy(false);
    }
      pdf.save(`bdtools-images-${Date.now()}.pdf`);
    } catch (e) {
      console.error(e);
      alert("Conversion failed. Please try again.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <ModuleLayout
      title="Image to PDF"
      description="Merge multiple images (PNG, JPG) into a single PDF — processed locally in your browser."
      icon={FileText}
      breadcrumb={[{ label: "Home", href: "/" }, { label: "Documents" }, { label: "Image to PDF" }]}
    >
      <div className="space-y-4">
        <div
          onClick={() => inputRef.current?.click()}
          onDragOver={(e) => { e.preventDefault(); }}
          onDrop={(e) => { e.preventDefault(); handleFiles(e.dataTransfer.files); }}
          className="border-2 border-dashed border-slate-300 dark:border-slate-700 rounded-xl p-8 text-center cursor-pointer hover:border-emerald-500 transition-colors"
        >
          <Upload className="mx-auto text-slate-400 mb-2" size={32} />
          <p className="text-sm font-medium">Click to upload or drag & drop images</p>
          <p className="text-xs text-slate-500 mt-1">PNG, JPG, JPEG — multiple files supported</p>
          <input
            ref={inputRef}
            type="file"
            multiple
            accept="image/*"
            onChange={(e) => handleFiles(e.target.files)}
            className="hidden"
          />
        </div>

        {images.length > 0 && (
          <>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
              {images.map((img, i) => (
                <div key={img.id} className="relative group border border-slate-200 dark:border-slate-700 rounded-lg overflow-hidden">
                  <img src={img.preview} alt="" className="w-full h-32 object-cover" />
                  <div className="absolute top-1 left-1 px-1.5 py-0.5 text-[10px] font-bold bg-slate-900/80 text-white rounded">
                    {i + 1}
                  </div>
                  <div className="absolute top-1 right-1 flex gap-1">
                    <button onClick={() => move(i, -1)} disabled={i === 0} className="p-1 bg-slate-900/80 text-white rounded disabled:opacity-30"><ArrowUp size={12} /></button>
                    <button onClick={() => move(i, 1)} disabled={i === images.length - 1} className="p-1 bg-slate-900/80 text-white rounded disabled:opacity-30"><ArrowDown size={12} /></button>
                    <button onClick={() => remove(img.id)} className="p-1 bg-rose-600 text-white rounded"><X size={12} /></button>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => { images.forEach(i => URL.revokeObjectURL(i.preview)); setImages([]); }}>
                Clear All
              </Button>
              <Button onClick={convert} disabled={busy}>
                <Download size={16} />
                {busy ? "Converting…" : `Convert ${images.length} to PDF`}
              </Button>
            </div>
          </>
        )}

        {images.length === 0 && (
          <EmptyState icon={FileText} title="No images yet" description="Upload images above to combine them into a single PDF document." />
        )}
      </div>
    </ModuleLayout>
  );
}

  };
