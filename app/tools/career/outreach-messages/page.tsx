"use client";

import { useState, useMemo } from "react";
import { MessageSquare, Copy } from "lucide-react";
import ModuleLayout from "@/components/ModuleLayout";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";

type Template = "cold-email" | "linkedin" | "interview-thanks" | "follow-up" | "referral";

const TEMPLATES: { id: Template; name: string; description: string; placeholders: string[] }[] = [
  { id: "cold-email", name: "Cold Email", description: "Reach out to a stranger for a job opportunity.", placeholders: ["recipientName", "company", "role", "yourName"] },
  { id: "linkedin", name: "LinkedIn Connection", description: "Short message to send with a LinkedIn request.", placeholders: ["recipientName", "mutualInterest", "yourName"] },
  { id: "interview-thanks", name: "Interview Thank You", description: "Send after a job interview to leave a great impression.", placeholders: ["recipientName", "company", "role", "specificTopic", "yourName"] },
  { id: "follow-up", name: "Follow-up After Application", description: "Follow up on a job application you haven't heard back on.", placeholders: ["recipientName", "company", "role", "appliedDate", "yourName"] },
  { id: "referral", name: "Referral Request", description: "Ask a connection for a job referral.", placeholders: ["recipientName", "company", "role", "yourName"] },
];

export default function OutreachPage() {
  const [template, setTemplate] = useState<Template>("cold-email");
  const [fields, setFields] = useState<Record<string, string>>({});

  const text = useMemo(() => {
    const f = (k: string) => fields[k] || `[${k}]`;
    if (template === "cold-email") {
      return `Subject: ${f("role")} Opportunity — Quick Question\n\nDear ${f("recipientName")},\n\nMy name is ${f("yourName")}, and I'm reaching out regarding the ${f("role")} position at ${f("company")}.\n\nI've been following ${f("company")}'s work and am excited about the impact your team is making. With my background and skills, I believe I could contribute meaningfully.\n\nWould you be open to a brief 15-minute call?\n\nBest regards,\n${f("yourName")}`;
    }
    if (template === "linkedin") {
      return `Hi ${f("recipientName")}, I came across your profile and was impressed by your work at ${f("mutualInterest")}. I'm ${f("yourName")} and would love to connect and learn from your experience. Looking forward to staying in touch!`;
    }
    if (template === "interview-thanks") {
      return `Dear ${f("recipientName")},\n\nThank you for taking the time to speak with me about the ${f("role")} position at ${f("company")}. I enjoyed learning more about the team.\n\nOur conversation about ${f("specificTopic")} was particularly insightful, and it reinforced my enthusiasm for the opportunity.\n\nBest regards,\n${f("yourName")}`;
    }
    if (template === "follow-up") {
      return `Subject: Following up on my ${f("role")} application\n\nDear ${f("recipientName")},\n\nI wanted to follow up on my application for the ${f("role")} position at ${f("company")}, which I submitted on ${f("appliedDate")}.\n\nI remain very interested in the opportunity.\n\nBest regards,\n${f("yourName")}`;
    }
    if (template === "referral") {
      return `Hi ${f("recipientName")},\n\nI noticed ${f("company")} is hiring for the ${f("role")} position. Given your experience there, would you be willing to refer me?\n\nThanks so much for considering,\n${f("yourName")}`;
    }
    return "";
  }, [template, fields]);

  const current = TEMPLATES.find((t) => t.id === template)!;

  const copy = () => navigator.clipboard.writeText(text);

  return (
    <ModuleLayout
      title="Outreach Message Generator"
      description="Templates for cold emails, LinkedIn, interview follow-ups, and referrals."
      icon={MessageSquare}
      breadcrumb={[{ label: "Home", href: "/" }, { label: "Career" }, { label: "Outreach" }]}
    >
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="space-y-2">
          {TEMPLATES.map((t) => (
            <button
              key={t.id}
              onClick={() => setTemplate(t.id)}
              className={`w-full text-left p-3 rounded-lg border-2 transition-colors ${
                template === t.id ? "border-emerald-500 bg-emerald-50 dark:bg-emerald-900/20" : "border-transparent bg-slate-50 dark:bg-slate-800/50 hover:bg-slate-100 dark:hover:bg-slate-800"
              }`}
            >
              <div className="font-semibold text-sm">{t.name}</div>
              <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{t.description}</div>
            </button>
          ))}
        </div>

        <div className="lg:col-span-2 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {current.placeholders.map((p) => (
              <Input
                key={p}
                label={p.replace(/([A-Z])/g, " $1").replace(/^./, (c) => c.toUpperCase())}
                value={fields[p] || ""}
                onChange={(e) => setFields((f) => ({ ...f, [p]: e.target.value }))}
              />
            ))}
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-semibold">Preview</h3>
              <Button size="sm" onClick={copy}><Copy size={14} /> Copy</Button>
            </div>
            <div className="p-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg">
              <pre className="whitespace-pre-wrap font-sans text-sm leading-relaxed text-slate-800 dark:text-slate-200">{text}</pre>
            </div>
          </div>
        </div>
      </div>
    </ModuleLayout>
  );
}
