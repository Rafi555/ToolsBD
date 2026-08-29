"use client";

import { useState } from "react";
import { Link2, ExternalLink, Search } from "lucide-react";
import ModuleLayout from "@/components/ModuleLayout";
import { GOV_PORTALS } from "@/lib/govt-portals";

export default function GovtLinksPage() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string>("All");

  const categories = ["All", ...Array.from(new Set(GOV_PORTALS.map((p) => p.category)))];

  const filtered = GOV_PORTALS.filter((p) => {
    const matchCat = category === "All" || p.category === category;
    const matchSearch = !query || p.name.toLowerCase().includes(query.toLowerCase()) || p.description.toLowerCase().includes(query.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <ModuleLayout
      title="Government Service Links"
      description="Centralized directory of essential Bangladesh government portals."
      icon={Link2}
      breadcrumb={[{ label: "Home", href: "/" }, { label: "Civic" }, { label: "Govt Links" }]}
    >
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search portal…"
              className="w-full pl-9 pr-3 py-2 text-sm bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>
          <div className="flex gap-1.5 overflow-x-auto pb-1">
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => setCategory(c)}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg whitespace-nowrap ${
                  category === c
                    ? "bg-emerald-600 text-white"
                    : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {filtered.map((p) => (
            <a
              key={p.url}
              href={p.url}
              target="_blank"
              rel="noreferrer"
              className="group p-3 bg-slate-50 dark:bg-slate-800/50 hover:bg-emerald-50 dark:hover:bg-emerald-900/20 border border-slate-200 dark:border-slate-700 rounded-lg transition-colors"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 mb-0.5">
                    <h3 className="font-semibold text-sm truncate">{p.name}</h3>
                    <span className="px-1.5 py-0.5 text-[9px] font-semibold rounded bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300 shrink-0">
                      {p.category}
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-1">{p.description}</p>
                  <p className="text-[10px] text-emerald-600 dark:text-emerald-400 font-mono mt-0.5 truncate">{p.url}</p>
                </div>
                <ExternalLink size={14} className="text-slate-400 group-hover:text-emerald-600 mt-0.5 shrink-0" />
              </div>
            </a>
          ))}
        </div>

        {filtered.length === 0 && (
          <p className="text-center text-sm text-slate-500 py-8">No portals match your search.</p>
        )}
      </div>
    </ModuleLayout>
  );
}
