"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ChevronDown, X, LayoutDashboard, Sparkles } from "lucide-react";
import { MODULES, HOME_TOOL } from "@/lib/navigation";
import { cn } from "@/lib/utils";

interface SidebarProps {
  open: boolean;
  onClose: () => void;
}

export default function Sidebar({ open, onClose }: SidebarProps) {
  const pathname = usePathname();
  const [openCategories, setOpenCategories] = useState<string[]>(["civic", "documents", "career", "sme"]);

  const toggleCategory = (id: string) => {
    setOpenCategories((prev) =>
      prev.includes(id) ? prev.filter((c) => c !== id) : [...prev, id]
    );
  };

  const isActive = (href: string) => pathname === href || (href !== "/" && pathname.startsWith(href));

  return (
    <>
      {/* Mobile overlay */}
      {open && (
        <div
          className="fixed inset-0 z-30 bg-black/40 lg:hidden"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      <aside
        className={cn(
          "fixed lg:sticky top-0 left-0 z-40 h-screen w-72 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 flex flex-col transition-transform duration-200",
          open ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        )}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-200 dark:border-slate-800">
          <Link href="/" className="flex items-center gap-2" onClick={onClose}>
            <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-emerald-500 to-emerald-700 flex items-center justify-center text-white">
              <Sparkles size={20} />
            </div>
            <div>
              <h1 className="font-bold text-slate-900 dark:text-slate-100">BD Tools</h1>
              <p className="text-[10px] text-slate-500 dark:text-slate-400">Made for Bangladesh</p>
            </div>
          </Link>
          <button
            onClick={onClose}
            className="lg:hidden p-1.5 rounded-md hover:bg-slate-100 dark:hover:bg-slate-800"
            aria-label="Close menu"
          >
            <X size={18} />
          </button>
        </div>

        {/* Nav */}
        <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
          {/* Dashboard link */}
          <Link
            href="/"
            onClick={onClose}
            className={cn(
              "flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors",
              pathname === "/"
                ? "bg-emerald-50 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300"
                : "text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
            )}
          >
            <LayoutDashboard size={18} />
            <span>Dashboard</span>
          </Link>

          <div className="my-3 border-t border-slate-200 dark:border-slate-800" />

          {/* Modules */}
          {MODULES.map((module) => {
            const ModuleIcon = module.icon;
            const isOpen = openCategories.includes(module.id);
            const hasActive = module.tools.some((t) => isActive(t.href));

            return (
              <div key={module.id}>
                <button
                  onClick={() => toggleCategory(module.id)}
                  className={cn(
                    "w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm font-semibold transition-colors",
                    hasActive
                      ? "text-slate-900 dark:text-slate-100"
                      : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
                  )}
                >
                  <span className="flex items-center gap-2.5">
                    <ModuleIcon size={16} className={module.color} />
                    {module.name}
                  </span>
                  <ChevronDown
                    size={14}
                    className={cn("transition-transform", isOpen ? "rotate-0" : "-rotate-90")}
                  />
                </button>

                {isOpen && (
                  <ul className="mt-1 ml-2 space-y-0.5 border-l border-slate-200 dark:border-slate-800 pl-2">
                    {module.tools.map((tool) => {
                      const ToolIcon = tool.icon;
                      const active = isActive(tool.href);
                      return (
                        <li key={tool.id}>
                          <Link
                            href={tool.href}
                            onClick={onClose}
                            className={cn(
                              "flex items-center gap-2.5 px-3 py-1.5 rounded-md text-xs font-medium transition-colors",
                              active
                                ? "bg-emerald-50 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300"
                                : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-slate-100"
                            )}
                          >
                            <ToolIcon size={14} />
                            <span className="truncate">{tool.name}</span>
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>
            );
          })}
        </nav>

        {/* Footer */}
        <div className="px-5 py-3 border-t border-slate-200 dark:border-slate-800">
          <p className="text-[10px] text-slate-500 dark:text-slate-500 text-center">
            BD Tools · v1.0 · 100% client-side
          </p>
        </div>
      </aside>
    </>
  );
}
