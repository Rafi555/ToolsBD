"use client";

import { useState } from "react";
import { Receipt, ExternalLink, Phone, Search } from "lucide-react";
import ModuleLayout from "@/components/ModuleLayout";
import { UTILITY_PROVIDERS } from "@/lib/utility-providers";

export default function UtilityPage() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string>("All");

  const categories = ["All", "Electricity", "Water", "Gas"];

  const filtered = UTILITY_PROVIDERS.filter((p) => {
    const matchCat = category === "All" || p.category === category;
    const matchSearch = !query || p.name.toLowerCase().includes(query.toLowerCase()) || p.coverage.toLowerCase().includes(query.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <ModuleLayout
      title="Utility Bill Pay Directory"
      description="Find official portals and helplines for electricity, water, and gas in Bangladesh."
      icon={Receipt}
      breadcrumb={[{ label: "Home", href: "/" }, { label: "Civic" }, { label: "Utility Bills" }]}
    >
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search provider or area…"
              className="w-full pl-9 pr-3 py-2 text-sm bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
            />
          </div>
          <div className="flex gap-1.5 overflow-x-auto">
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

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {filtered.map((p) => (
            <div key={p.name} className="p-4 bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-xl">
              <div className="flex items-start justify-between gap-3 mb-2">
                <div>
                  <h3 className="font-bold text-slate-900 dark:text-slate-100">{p.name}</h3>
                  <span className={`inline-block mt-0.5 px-2 py-0.5 text-[10px] font-semibold rounded-full ${
                    p.category === "Electricity" ? "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300" :
                    p.category === "Water" ? "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300" :
                    "bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-300"
                  }`}>
                    {p.category}
                  </span>
                </div>
                <a
                  href={p.website}
                  target="_blank"
                  rel="noreferrer"
                  className="p-1.5 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-900/30 rounded-lg"
                  title="Visit website"
                >
                  <ExternalLink size={16} />
                </a>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-400 mb-2">{p.description}</p>
              <div className="space-y-1 text-xs">
                <div><strong className="text-slate-700 dark:text-slate-300">Coverage:</strong> <span className="text-slate-600 dark:text-slate-400">{p.coverage}</span></div>
                <div className="flex items-center gap-1.5">
                  <Phone size={12} className="text-emerald-600" />
                  <strong className="text-slate-700 dark:text-slate-300">Helpline:</strong>
                  <a href={`tel:${p.helpline}`} className="text-emerald-600 dark:text-emerald-400 font-mono hover:underline">{p.helpline}</a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filtered.length === 0 && (
          <p className="text-center text-sm text-slate-500 py-8">No providers match your search.</p>
        )}
      </div>
    </ModuleLayout>
  );
}
