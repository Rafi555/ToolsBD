"use client";

import { useState, useRef } from "react";
import { Minimize2, Upload, Download } from "lucide-react";
import ModuleLayout from "@/components/ModuleLayout";
import Button from "@/components/ui/Button";
import EmptyState from "@/components/EmptyState";
import imageCompression from "browser-image-compression";
import { formatBytes } from "@/lib/format";

interface CompressedResult {
  original: { name: string; size: number };
  compressed: { name: string; size: number; blob: Blob };
}

export default function CompressorPage() {
  const [results, setResults] = useState<CompressedResult[]>([]);
  const [busy, setBusy] = useState(false);
  const [quality, setQuality] = useState(0.7);
  const [maxWidth, setMaxWidth] = useState(1920);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFiles = async (files: FileList | null) => {
    if (!files) return;
    setBusy(true);
    const newResults: CompressedResult[] = [];

    for (const file of Array.from(files)) {
      try {
        const compressed = await imageCompression(file, {
          maxSizeMB: 1,
          maxWidthOrHeight: maxWidth,
          initialQuality: quality,
          useWebWorker: true,
        });
        newResults.push({
          original: { name: file.name, size: file.size },
          compressed: { name: `compressed-${file.name}`, size: compressed.size, blob: compressed },
        });
      } catch (e) {
        console.error("compress error", e);
      }
    }

    setResults((prev) => [...prev, ...newResults]);
    setBusy(false);
  };

  const downloadOne = (r: CompressedResult) => {
    const url = URL.createObjectURL(r.compressed.blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = r.compressed.name;
    a.click();
    URL.revokeObjectURL(url);
  };

  const downloadAll = () => {
    results.forEach((r, i) => setTimeout(() => downloadOne(r), i * 200));
  };

  return (
    <ModuleLayout
      title="Image Compressor"
      description="Reduce image file size while keeping good quality. All processing in your browser."
      icon={Minimize2}
      breadcrumb={[{ label: "Home", href: "/" }, { label: "Documents" }, { label: "Compressor" }]}
    >
      <div className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4 bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-lg">
          <div>
            <label className="block text-xs font-medium mb-1">Quality: {(quality * 100).toFixed(0)}%</label>
            <input type="range" min="0.1" max="1" step="0.05" value={quality} onChange={(e) => setQuality(parseFloat(e.target.value))} className="w-full accent-emerald-600" />
          </div>
          <div>
            <label className="block text-xs font-medium mb-1">Max width/height: {maxWidth}px</label>
            <input type="range" min="400" max="3840" step="100" value={maxWidth} onChange={(e) => setMaxWidth(parseInt(e.target.value))} className="w-full accent-emerald-600" />
          </div>
        </div>

        <button
          onClick={() => inputRef.current?.click()}
          className="w-full border-2 border-dashed border-slate-300 dark:border-slate-700 rounded-xl p-8 text-center hover:border-emerald-500 transition-colors"
        >
          <Upload className="mx-auto text-slate-400 mb-2" size={32} />
          <p className="text-sm font-medium">Click to upload images</p>
          <p className="text-xs text-slate-500 mt-1">JPG, PNG, WebP</p>
          <input ref={inputRef} type="file" multiple accept="image/*" onChange={(e) => handleFiles(e.target.files)} className="hidden" />
        </button>

        {busy && <div className="text-center py-4 text-sm text-slate-500">Compressing…</div>}

        {results.length > 0 && (
          <>
            <div className="flex justify-end">
              <Button onClick={downloadAll} size="sm">
                <Download size={14} /> Download All
              </Button>
            </div>
            <div className="space-y-2">
              {results.map((r, i) => {
                const ratio = ((1 - r.compressed.size / r.original.size) * 100).toFixed(1);
                return (
                  <div key={i} className="p-3 bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-lg flex items-center gap-3">
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">{r.original.name}</p>
                      <div className="flex gap-3 text-xs text-slate-500 mt-1">
                        <span>{formatBytes(r.original.size)}</span>
                        <span>→</span>
                        <span className="font-mono font-semibold text-emerald-600 dark:text-emerald-400">{formatBytes(r.compressed.size)}</span>
                        <span className="px-1.5 py-0.5 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300 rounded text-[10px] font-bold">
                          -{ratio}%
                        </span>
                      </div>
                    </div>
                    <button onClick={() => downloadOne(r)} className="p-2 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-900/30 rounded-lg">
                      <Download size={16} />
                    </button>
                  </div>
                );
              })}
            </div>
          </>
        )}

        {!busy && results.length === 0 && <EmptyState icon={Minimize2} title="No compressed images" description="Upload images to compress them without losing much quality." />}
      </div>
    </ModuleLayout>
  );
}
