"use client";

import { useState, useMemo } from "react";
import { FileCheck2 } from "lucide-react";
import ModuleLayout from "@/components/ModuleLayout";
import Button from "@/components/ui/Button";

function extractKeywords(text: string): Set<string> {
  const stopWords = new Set([
    "the","a","an","and","or","but","is","are","was","were","in","on","at","to","for","of","with","by","from","as","i","you","we","they","he","she","it","this","that","these","those","be","been","have","has","had","do","does","did","will","would","can","could","should","may","might","must","shall","about","into","through","during","before","after","above","below","up","down","out","off","over","under","again","further","then","once","all","any","both","each","few","more","most","other","some","such","no","nor","not","only","own","same","so","than","too","very","just","if","their","our","your","my","me","him","her","us","them"
  ]);
  const words = text.toLowerCase().match(/[a-z][a-z+#./-]{2,}/g) || [];
  return new Set(words.filter((w) => !stopWords.has(w) && w.length > 2));
}

export default function CvCheckerPage() {
  const [cv, setCv] = useState("");
  const [jd, setJd] = useState("");

  const result = useMemo(() => {
    if (!cv.trim() || !jd.trim()) return null;
    const jdKeywords = extractKeywords(jd);
    const cvKeywords = extractKeywords(cv);
    const matched: string[] = [];
    const missing: string[] = [];
    jdKeywords.forEach((k) => {
      if (cvKeywords.has(k)) matched.push(k);
      else missing.push(k);
    });
    const total = jdKeywords.size;
    const score = total > 0 ? Math.round((matched.length / total) * 100) : 0;
    return { score, matched, missing, total };
  }, [cv, jd]);

  const scoreColor = result ? (result.score >= 70 ? "text-emerald-600 dark:text-emerald-400" : result.score >= 40 ? "text-amber-600 dark:text-amber-400" : "text-rose-600 dark:text-rose-400") : "text-slate-400";

  return (
    <ModuleLayout
      title="ATS CV Checker"
      description="Score your CV against a job description. Find missing keywords instantly."
      icon={FileCheck2}
      breadcrumb={[{ label: "Home", href: "/" }, { label: "Career" }, { label: "CV Checker" }]}
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-medium mb-1.5">Your CV / Resume Text</label>
          <textarea value={cv} onChange={(e) => setCv(e.target.value)} rows={14} placeholder="Paste your full CV text here…" className="w-full px-3 py-2 text-sm bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg outline-none focus:ring-2 focus:ring-emerald-500 font-mono" />
        </div>
        <div>
          <label className="block text-xs font-medium mb-1.5">Job Description</label>
          <textarea value={jd} onChange={(e) => setJd(e.target.value)} rows={14} placeholder="Paste the job description here…" className="w-full px-3 py-2 text-sm bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg outline-none focus:ring-2 focus:ring-emerald-500 font-mono" />
        </div>
      </div>

      {result && (
        <div className="mt-6 space-y-4">
          <div className="p-6 bg-gradient-to-br from-emerald-50 to-emerald-100 dark:from-emerald-900/30 dark:to-emerald-900/10 border border-emerald-200 dark:border-emerald-800 rounded-xl text-center">
            <p className="text-xs text-emerald-700 dark:text-emerald-300 mb-1">Match Score</p>
            <p className={`text-5xl font-bold ${scoreColor}`}>{result.score}%</p>
            <p className="text-xs text-slate-600 dark:text-slate-400 mt-2">
              {result.matched.length} of {result.total} keywords matched
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <h3 className="text-sm font-semibold mb-2 text-emerald-700 dark:text-emerald-400">✓ Matched Keywords ({result.matched.length})</h3>
              <div className="flex flex-wrap gap-1.5 p-3 bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-800 rounded-lg min-h-[80px]">
                {result.matched.length === 0 ? <p className="text-xs text-slate-500">No matches yet.</p> :
                  result.matched.slice(0, 50).map((k) => <span key={k} className="px-2 py-0.5 text-[11px] font-medium bg-white dark:bg-slate-800 text-emerald-700 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-700 rounded">{k}</span>)}
              </div>
            </div>
            <div>
              <h3 className="text-sm font-semibold mb-2 text-rose-700 dark:text-rose-400">✗ Missing Keywords ({result.missing.length})</h3>
              <div className="flex flex-wrap gap-1.5 p-3 bg-rose-50 dark:bg-rose-900/20 border border-rose-200 dark:border-rose-800 rounded-lg min-h-[80px]">
                {result.missing.length === 0 ? <p className="text-xs text-slate-500">No missing keywords!</p> :
                  result.missing.slice(0, 50).map((k) => <span key={k} className="px-2 py-0.5 text-[11px] font-medium bg-white dark:bg-slate-800 text-rose-700 dark:text-rose-300 border border-rose-300 dark:border-rose-700 rounded">{k}</span>)}
              </div>
            </div>
          </div>

          <div className="p-4 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg text-xs text-blue-800 dark:text-blue-200">
            <strong>Tip:</strong> Aim for 70%+ match. Add relevant missing keywords naturally into your CV (skills, experience descriptions). Avoid keyword stuffing.
          </div>
        </div>
      )}

      {!cv && !jd && (
        <div className="mt-4 p-4 text-center text-sm text-slate-500">
          Paste your CV and a job description to see your ATS match score.
        </div>
      )}
    </ModuleLayout>
  );
}
