import Link from "next/link";
import { ArrowRight, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface ToolCardProps {
  name: string;
  description: string;
  href: string;
  icon: LucideIcon;
  color?: string;
  bgColor?: string;
}

export default function ToolCard({ name, description, href, icon: Icon, color = "text-emerald-600 dark:text-emerald-400", bgColor = "bg-emerald-50 dark:bg-emerald-900/20" }: ToolCardProps) {
  return (
    <Link
      href={href}
      className="group block p-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl hover:border-emerald-500 dark:hover:border-emerald-500 hover:shadow-md transition-all"
    >
      <div className="flex items-start justify-between mb-3">
        <div className={cn("w-10 h-10 rounded-lg flex items-center justify-center", bgColor)}>
          <Icon size={20} className={color} />
        </div>
        <ArrowRight
          size={16}
          className="text-slate-400 group-hover:text-emerald-500 group-hover:translate-x-1 transition-all"
        />
      </div>
      <h3 className="font-semibold text-slate-900 dark:text-slate-100 mb-1">{name}</h3>
      <p className="text-sm text-slate-600 dark:text-slate-400 line-clamp-2">{description}</p>
    </Link>
  );
}
