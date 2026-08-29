"use client";

import { useState } from "react";
import { FileImage, Upload, Download, X } from "lucide-react";
import ModuleLayout from "@/components/ModuleLayout";
import Button from "@/components/ui/Button";
import EmptyState from "@/components/EmptyState";
import { formatBytes } from "@/lib/format";

interface Page {
  pageNum: number;
  dataUrl: string;
}

export default function PdfToImagePage() {
  const [file, setFile] = useState<File | null>(null);
  const [pages, setPages] = useState<Page[]>([]);
  const [busy, setBusy] = useState(false);
  const [format, setFormat] = useState<"png" | "jpeg">("png");
  const [scale, setScale] = useState(2);

  const handleFile = async (f: File | null) => {
    if (!f) return;
    setFile(f);
    setPages([]);
    setBusy(true);

    try {
      // @ts-ignore - pdfjs-dist has no types for this deep import
      const pdfjsLib = await import("pdfjs-dist/build/pdf");
      // @ts-ignore
      pdfjsLib.GlobalWorkerOptions.workerSrc = `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjsLib.version}/pdf.worker.min.js`;

      const buffer = await f.arrayBuffer();
      // @ts-ignore
      const pdf = await pdfjsLib.getDocument({ data: buffer }).promise;
      const rendered: Page[] = [];

      for (let i = 1; i <= pdf.numPages; i++) {
        const page = await pdf.getPage(i);
        const viewport = page.getViewport({ scale });
        const canvas = document.createElement("canvas");
        const ctx = canvas.getContext("2d")!;
        canvas.width = viewport.width;
        canvas.height = viewport.height;
        await page.render({ canvasContext: ctx, viewport, canvas }).promise;
        rendered.push({
          pageNum: i,
          dataUrl: canvas.toDataURL(`image/${format}`),
        });
      }
      setPages(rendered);
    } catch (e) {
      console.error(e);
      alert("Failed to process PDF. Please try another file.");
    } finally {
      setBusy(false);
    }
  };

  const downloadOne = (dataUrl: string, num: number) => {
    const a = document.createElement("a");
    a.href = dataUrl;
    a.download = `page-${num}.${format}`;
    a.click();
  };

  const downloadAll = () => {
    pages.forEach((p, i) => {
      setTimeout(() => downloadOne(p.dataUrl, p.pageNum), i * 200);
    });
  };

  return (
    <ModuleLayout
      title="PDF to Image"
      description="Extract each page of a PDF as a PNG or JPEG image — runs in your browser."
      icon={FileImage}
      breadcrumb={[{ label: "Home", href: "/" }, { label: "Documents" }, { label: "PDF to Image" }]}
    >
      <div className="space-y-4">
        {!file && (
          <label className="block border-2 border-dashed border-slate-300 dark:border-slate-700 rounded-xl p-8 text-center cursor-pointer hover:border-emerald-500 transition-colors">
            <Upload className="mx-auto text-slate-400 mb-2" size={32} />
            <p className="text-sm font-medium">Click to upload a PDF</p>
            <p className="text-xs text-slate-500 mt-1">Max ~50MB recommended</p>
            <input
              type="file"
              accept="application/pdf"
              onChange={(e) => handleFile(e.target.files?.[0] || null)}
              className="hidden"
            />
          </label>
        )}

        {file && (
          <div className="flex items-center gap-3 p-3 bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-lg">
            <FileImage className="text-rose-500" size={20} />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium truncate">{file.name}</p>
              <p className="text-xs text-slate-500">{formatBytes(file.size)}</p>
            </div>
            <button onClick={() => { setFile(null); setPages([]); }} className="p-1.5 text-slate-500 hover:bg-slate-200 dark:hover:bg-slate-700 rounded">
              <X size={16} />
            </button>
          </div>
        )}

        {file && (
          <div className="flex flex-wrap gap-3">
            <div className="flex items-center gap-2">
              <label className="text-xs font-medium">Format:</label>
              <select value={format} onChange={(e) => setFormat(e.target.value as "png" | "jpeg")} className="text-sm px-2 py-1.5 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded">
                <option value="png">PNG</option>
                <option value="jpeg">JPEG</option>
              </select>
            </div>
            <div className="flex items-center gap-2">
              <label className="text-xs font-medium">Scale:</label>
              <select value={scale} onChange={(e) => setScale(parseInt(e.target.value))} className="text-sm px-2 py-1.5 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded">
                <option value="1">1x</option>
                <option value="2">2x (recommended)</option>
                <option value="3">3x</option>
              </select>
            </div>
            <Button onClick={() => handleFile(file)} disabled={busy} size="sm" variant="outline">
              {busy ? "Processing…" : "Re-process"}
            </Button>
          </div>
        )}

        {busy && <div className="text-center py-8 text-sm text-slate-500">Processing PDF, please wait…</div>}

        {pages.length > 0 && (
          <>
            <div className="flex items-center justify-between">
              <p className="text-sm text-slate-600 dark:text-slate-400">{pages.length} page(s) extracted</p>
              <Button onClick={downloadAll} size="sm">
                <Download size={14} /> Download All
              </Button>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
              {pages.map((p) => (
                <div key={p.pageNum} className="border border-slate-200 dark:border-slate-700 rounded-lg overflow-hidden">
                  <img src={p.dataUrl} alt={`Page ${p.pageNum}`} className="w-full h-40 object-contain bg-slate-50" />
                  <div className="p-2 flex items-center justify-between">
                    <span className="text-xs font-medium">Page {p.pageNum}</span>
                    <button onClick={() => downloadOne(p.dataUrl, p.pageNum)} className="text-xs text-emerald-600 dark:text-emerald-400 hover:underline">Save</button>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {!file && <EmptyState icon={FileImage} title="No PDF selected" description="Upload a PDF to extract its pages as images." />}
      </div>
    </ModuleLayout>
  );
}
