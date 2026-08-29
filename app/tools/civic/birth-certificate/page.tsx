"use client";

import { Baby, ExternalLink, FileText, CheckCircle2 } from "lucide-react";
import ModuleLayout from "@/components/ModuleLayout";
import { Card } from "@/components/ui/Card";

const STEPS = [
  { title: "Visit BRIS Portal", desc: "Go to https://bris.lgd.gov.bd — Birth and Death Registration Information System." },
  { title: "Select 'Online Registration'", desc: "Click on the 'Register Birth' or 'Apply Online' option." },
  { title: "Choose your Union/Pourashava", desc: "Select the relevant local government area where the birth occurred." },
  { title: "Fill in applicant & child details", desc: "Provide child's name, date of birth, gender, parents' NID numbers, address, etc." },
  { title: "Upload supporting documents", desc: "Required: Hospital birth notification / Union Parishad certificate, parents' NID copies, marriage certificate." },
  { title: "Submit and pay fee", desc: "Pay the registration fee (around ৳50-200 depending on area) via the available payment methods." },
  { title: "Download certificate", desc: "Once approved (usually 7-15 days), download the digital birth certificate from the same portal." },
];

const DOCS = [
  "Birth notification from hospital/Union Parishad (original)",
  "Parents' National ID (NID) — copies",
  "Marriage certificate of parents (Nikahnama / Kabinnama)",
  "Passport-size photos of parents (2 each)",
  "Proof of address (utility bill, holding tax receipt)",
  "Old birth certificate (for re-registration / correction)",
];

export default function BirthCertPage() {
  return (
    <ModuleLayout
      title="Birth & Death Registration"
      description="Online guide for birth and death certificate registration in Bangladesh."
      icon={Baby}
      breadcrumb={[{ label: "Home", href: "/" }, { label: "Civic" }, { label: "Birth Certificate" }]}
    >
      <div className="space-y-6">
        <Card className="bg-emerald-50 dark:bg-emerald-900/20 border-emerald-200 dark:border-emerald-800">
          <div className="flex items-start gap-3">
            <CheckCircle2 className="text-emerald-600 dark:text-emerald-400 mt-0.5" size={20} />
            <div>
              <h3 className="font-semibold text-emerald-900 dark:text-emerald-100 mb-1">Official BRIS Portal</h3>
              <a
                href="https://bris.lgd.gov.bd"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700 dark:text-emerald-300 hover:underline"
              >
                bris.lgd.gov.bd
                <ExternalLink size={14} />
              </a>
              <p className="text-xs text-emerald-800 dark:text-emerald-200 mt-1">
                Operated by the Local Government Division (LGD) of Bangladesh.
              </p>
            </div>
          </div>
        </Card>

        <div>
          <h3 className="font-semibold mb-3 flex items-center gap-2">
            <FileText size={18} />
            Online Registration Steps
          </h3>
          <ol className="space-y-2">
            {STEPS.map((s, i) => (
              <li key={i} className="flex gap-3 p-3 bg-slate-50 dark:bg-slate-800/50 rounded-lg">
                <div className="w-7 h-7 rounded-full bg-emerald-600 text-white flex items-center justify-center text-xs font-bold shrink-0">{i + 1}</div>
                <div>
                  <h4 className="font-semibold text-sm">{s.title}</h4>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">{s.desc}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div>
          <h3 className="font-semibold mb-3">Required Documents</h3>
          <ul className="space-y-1.5">
            {DOCS.map((doc, i) => (
              <li key={i} className="flex items-start gap-2 text-sm">
                <CheckCircle2 size={16} className="text-emerald-600 mt-0.5 shrink-0" />
                <span>{doc}</span>
              </li>
            ))}
          </ul>
        </div>

        <Card className="bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800">
          <div className="text-xs text-blue-800 dark:text-blue-200">
            <strong>💡 Tip:</strong> Register within 45 days of birth to avoid late fees. Births after 5 years cannot be registered online — visit your local Union Parishad / City Corporation directly.
          </div>
        </Card>
      </div>
    </ModuleLayout>
  );
}
