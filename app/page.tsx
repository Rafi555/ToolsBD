import Link from "next/link";
import { Sparkles, Shield, Zap, Lock, ArrowRight } from "lucide-react";
import { MODULES } from "@/lib/navigation";
import ToolCard from "@/components/ToolCard";

export default function HomePage() {
  const totalTools = MODULES.reduce((sum, m) => sum + m.tools.length, 0);

  return (
    <div className="p-4 lg:p-8 max-w-7xl mx-auto animate-fade-in">
      {/* Hero */}
      <section className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-emerald-600 via-emerald-700 to-emerald-800 text-white p-6 lg:p-10 mb-8">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2" />
        <div className="relative">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 backdrop-blur text-xs font-medium mb-4">
            <Sparkles size={12} />
            <span>100% Free · No Sign-up · Client-side</span>
          </div>
          <h1 className="text-3xl lg:text-4xl font-bold mb-3">
            Welcome to BD Tools
          </h1>
          <p className="text-emerald-50 text-sm lg:text-base max-w-2xl mb-6">
            A complete suite of {totalTools} everyday tools designed for Bangladesh — from NID & tax calculators to CV builders, PDF tools, and small-business ledgers. All in one place.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              href="#modules"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-white text-emerald-700 font-semibold rounded-lg hover:bg-emerald-50 transition-colors"
            >
              Explore Tools
              <ArrowRight size={16} />
            </Link>
            <a
              href="https://github.com"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-white/10 backdrop-blur text-white font-semibold rounded-lg hover:bg-white/20 transition-colors"
            >
              Star on GitHub
            </a>
          </div>
        </div>
      </section>

      {/* Feature pills */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-10">
        {[
          { icon: Lock, title: "Privacy First", text: "Files & data stay in your browser. Nothing uploaded." },
          { icon: Zap, title: "Fast & Free", text: "No accounts, no rate limits. Use as much as you want." },
          { icon: Shield, title: "Made for BD", text: "Built around NBR tax slabs, BDT, DESCO/DPDC and more." },
        ].map((f) => {
          const Icon = f.icon;
          return (
            <div key={f.title} className="flex items-start gap-3 p-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl">
              <div className="w-9 h-9 rounded-lg bg-emerald-50 dark:bg-emerald-900/30 flex items-center justify-center text-emerald-600 dark:text-emerald-400 shrink-0">
                <Icon size={18} />
              </div>
              <div>
                <div className="font-semibold text-sm">{f.title}</div>
                <div className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">{f.text}</div>
              </div>
            </div>
          );
        })}
      </section>

      {/* Modules */}
      <div id="modules" className="space-y-10">
        {MODULES.map((module) => {
          const ModuleIcon = module.icon;
          return (
            <section key={module.id}>
              <div className="flex items-center gap-3 mb-4">
                <div className={`w-10 h-10 rounded-lg ${module.bgColor} flex items-center justify-center`}>
                  <ModuleIcon size={20} className={module.color} />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100">{module.name}</h2>
                  <p className="text-sm text-slate-500 dark:text-slate-400">{module.description}</p>
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {module.tools.map((tool) => (
                  <ToolCard
                    key={tool.id}
                    name={tool.name}
                    description={tool.description}
                    href={tool.href}
                    icon={tool.icon}
                    color={module.color}
                    bgColor={module.bgColor}
                  />
                ))}
              </div>
            </section>
          );
        })}
      </div>

      {/* Footer note */}
      <div className="mt-12 p-6 text-center text-xs text-slate-500 dark:text-slate-400 border-t border-slate-200 dark:border-slate-800">
        <p>BD Tools is open-source and built with ❤️ for the people of Bangladesh.</p>
        <p className="mt-1">Disclaimer: Tax, currency, and EMI calculations are for reference only. Always verify with official sources.</p>
      </div>
    </div>
  );
}
