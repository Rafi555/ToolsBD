import { ReactNode } from "react";
import Link from "next/link";
import { ChevronRight, type LucideIcon } from "lucide-react";

interface ModuleLayoutProps {
  title: string;
  description: string;
  icon: LucideIcon;
  breadcrumb?: { label: string; href?: string }[];
  children: ReactNode;
}

export default function ModuleLayout({ title, description, icon: Icon, breadcrumb, children }: ModuleLayoutProps) {
  return (
    <div className="p-4 lg:p-8 max-w-6xl mx-auto animate-fade-in">
      {breadcrumb && (
        <nav className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 mb-4">
          {breadcrumb.map((crumb, i) => (
            <span key={i} className="flex items-center gap-1.5">
              {crumb.href ? (
                <Link href={crumb.href} className="hover:text-emerald-600 dark:hover:text-emerald-400">
                  {crumb.label}
                </Link>
              ) : (
                <span className="text-slate-700 dark:text-slate-300">{crumb.label}</span>
              )}
              {i < breadcrumb.length - 1 && <ChevronRight size={12} />}
            </span>
          ))}
        </nav>
      )}

      <div className="flex items-start gap-4 mb-6">
        <div className="w-12 h-12 rounded-xl bg-emerald-50 dark:bg-emerald-900/30 flex items-center justify-center text-emerald-600 dark:text-emerald-400 shrink-0">
          <Icon size={24} />
        </div>
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold text-slate-900 dark:text-slate-100">{title}</h1>
          <p className="text-slate-600 dark:text-slate-400 mt-1">{description}</p>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 lg:p-6">
        {children}
      </div>
    </div>
  );
}
