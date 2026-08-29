"use client";

import { useState } from "react";
import { Newspaper, ExternalLink, Search } from "lucide-react";
import ModuleLayout from "@/components/ModuleLayout";
import { JOB_SOURCES } from "@/lib/job-sources";

const CATEGORIES = ["All", "Government", "Corporate", "NGO", "Bank", "Remote", "International"];

export default function JobCircularsPage() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");

  const filtered = JOB_SOURCES.filter((s) => {
    const matchCat = category === "All" || s.category === category;
    const matchSearch = !query || s.name.toLowerCase().includes(query.toLowerCase()) || s.description.toLowerCase().includes(query.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <ModuleLayout
      title="Job Circulars Aggregator"
      description="Find job circulars from Government, Corporate, NGO, Bank, Remote and International sources."
      icon={Newspaper}
      breadcrumb={[{ label: "Home", href: "/" }, { label: "Career" }, { label: "Jobs" }]}
    >
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input type="text" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search sources…" className="w-full pl-9 pr-3 py-2 text-sm bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg outline-none focus:ring-2 focus:ring-emerald-500" />
          </div>
          <div className="flex gap-1.5 overflow-x-auto pb-1">
            {CATEGORIES.map((c) => (
              <button key={c} onClick={() => setCategory(c)} className={`px-3 py-1.5 text-xs font-medium rounded-lg whitespace-nowrap ${category === c ? "bg-emerald-600 text-white" : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300"}`}>
                {c}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {filtered.map((s) => (
            <a key={s.url} href={s.url} target="_blank" rel="noreferrer" className="group p-4 bg-slate-50 dark:bg-slate-800/50 hover:bg-amber-50 dark:hover:bg-amber-900/20 border border-slate-200 dark:border-slate-700 rounded-xl transition-colors">
              <div className="flex items-start justify-between gap-2 mb-1">
                <h3 className="font-semibold text-sm">{s.name}</h3>
                <ExternalLink size={14} className="text-slate-400 group-hover:text-amber-600 shrink-0" />
              </div>
              <span className="inline-block px-2 py-0.5 text-[10px] font-semibold rounded bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300 mb-2">
                {s.category}
              </span>
              <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2">{s.description}</p>
              <p className="text-[10px] text-slate-500 dark:text-slate-500 mt-2">Updates: {s.frequency}</p>
            </a>
          ))}
        </div>

        {filtered.length === 0 && <p className="text-center text-sm text-slate-500 py-8">No sources match your search.</p>}

        <div className="p-4 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg text-xs text-blue-800 dark:text-blue-200">
          💡 <strong>Pro tip:</strong> Set up Google Alerts for "Bangladesh job circular" to never miss an opportunity. Also follow the official Facebook pages of your target organizations.
        </div>
      </div>
    </ModuleLayout>
  );
}
