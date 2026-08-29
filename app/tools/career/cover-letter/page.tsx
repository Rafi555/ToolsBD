"use client";

import { useState, useMemo } from "react";
import { Mail, Copy, RefreshCw } from "lucide-react";
import ModuleLayout from "@/components/ModuleLayout";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";

export default function CoverLetterPage() {
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [role, setRole] = useState("");
  const [experience, setExperience] = useState("");
  const [keyPoints, setKeyPoints] = useState("");
  const [tone, setTone] = useState<"formal" | "friendly" | "enthusiastic">("formal");

  const letter = useMemo(() => {
    if (!name && !company) return "";
    const today = new Date().toLocaleDateString("en-GB", { day: "2-digit", month: "long", year: "numeric" });
    const points = keyPoints.split("\n").filter((p) => p.trim());
    const pointsList = points.length > 0
      ? points.map((p, i) => `  ${i + 1}. ${p.trim()}`).join("\n")
      : "  • 3+ years of hands-on experience in this field\n  • Strong problem-solving and communication skills\n  • Proven ability to deliver projects on time";

    const greeting = tone === "formal" ? "Dear Hiring Manager," : "Hello,";
    const opener = tone === "formal"
      ? `I am writing to express my strong interest in the ${role || "[Role]"} position at ${company || "[Company]"}. With my background and skills, I am confident I would be a valuable addition to your team.`
      : `I'm excited to apply for the ${role || "[Role]"} role at ${company || "[Company]"}! Your company caught my attention, and I'd love to bring my skills to your team.`;

    const middle = `In my ${experience || "X years"} of experience, I have developed key strengths that align well with this role:\n\n${pointsList}`;

    const closer = tone === "formal"
      ? `I would welcome the opportunity to discuss how my background and enthusiasm can contribute to ${company || "[Company]"}'s continued success. Thank you for considering my application. I look forward to hearing from you.`
      : `I'd love the chance to chat more about how I can contribute to ${company || "[Company]"} — thanks so much for reading!`;

    return [(name || "[Your Name]"), today, "", "To: Hiring Manager, " + (company || "[Company]"), "", "Subject: Application for " + (role || "[Role]"), "", greeting, "", opener, "", middle, "", closer, "", "Sincerely,", (name || "[Your Name]")].join("\n");

  }, [name, company, role, experience, keyPoints, tone]);

  const copy = () => {
    navigator.clipboard.writeText(letter);
  };

  return (
    <ModuleLayout
      title="AI Cover Letter Assistant"
      description="Generate a tailored cover letter by filling in the form. Copy and edit as needed."
      icon={Mail}
      breadcrumb={[{ label: "Home", href: "/" }, { label: "Career" }, { label: "Cover Letter" }]}
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-3">
          <Input label="Your Name" value={name} onChange={(e) => setName(e.target.value)} />
          <Input label="Company" value={company} onChange={(e) => setCompany(e.target.value)} />
          <Input label="Role / Position" value={role} onChange={(e) => setRole(e.target.value)} />
          <Input label="Years of Experience" value={experience} onChange={(e) => setExperience(e.target.value)} placeholder="e.g. 3 years" />
          <div>
            <label className="block text-xs font-medium mb-1.5">Key Points (one per line)</label>
            <textarea value={keyPoints} onChange={(e) => setKeyPoints(e.target.value)} rows={5} placeholder="Led a team of 5 engineers&#10;Built scalable microservices&#10;Improved performance by 40%" className="w-full px-3 py-2 text-sm bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg outline-none focus:ring-2 focus:ring-emerald-500" />
          </div>
          <div>
            <label className="block text-xs font-medium mb-1.5">Tone</label>
            <div className="flex gap-2">
              {(["formal", "friendly", "enthusiastic"] as const).map((t) => (
                <button key={t} onClick={() => setTone(t)} className={`px-3 py-1.5 text-xs font-medium rounded-lg capitalize ${tone === t ? "bg-emerald-600 text-white" : "bg-slate-100 dark:bg-slate-800"}`}>
                  {t}
                </button>
              ))}
            </div>
          </div>
          <Button onClick={() => { setName(""); setCompany(""); setRole(""); setExperience(""); setKeyPoints(""); }} variant="outline">
            <RefreshCw size={14} /> Reset
          </Button>
        </div>

        <div>
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-sm font-semibold">Generated Cover Letter</h3>
            {letter && (
              <Button size="sm" onClick={copy}>
                <Copy size={14} /> Copy
              </Button>
            )}
          </div>
          <div className="p-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg min-h-[400px]">
            <pre className="whitespace-pre-wrap font-sans text-sm leading-relaxed text-slate-800 dark:text-slate-200">{letter || "Fill in the form to generate your cover letter."}</pre>
          </div>
        </div>
      </div>
    </ModuleLayout>
  );
}
