"use client";

import { Plane, ExternalLink, FileText, AlertCircle } from "lucide-react";
import ModuleLayout from "@/components/ModuleLayout";
import { Card } from "@/components/ui/Card";

const STEPS = [
  { title: "Visit the e-Passport Portal", desc: "Go to https://www.epassport.gov.bd — the official Department of Immigration & Passports portal." },
  { title: "Click 'Application Status'", desc: "Find the 'Check Application Status' or 'Track' link on the homepage." },
  { title: "Enter your tracking details", desc: "Provide your Application ID (received via SMS) and Passport Number, OR your Web File Number." },
  { title: "Solve CAPTCHA and submit", desc: "Enter the security code shown and click 'Search' / 'Track'." },
  { title: "View your status", desc: "Your current status (Received, Processing, Ready for Pickup, Delivered) will be displayed." },
  { title: "Collect your passport", desc: "If status shows 'Ready' or 'Delivered', visit the passport office with your receipt to collect." },
];

const STATUSES = [
  { code: "RCV", label: "Received", desc: "Application received at the passport office." },
  { code: "PRP", label: "In Process", desc: "Application is being processed." },
  { code: "RDY", label: "Ready for Delivery", desc: "Passport printed, ready for pickup." },
  { code: "DLV", label: "Delivered", desc: "Passport has been delivered to the applicant." },
  { code: "RJT", label: "Rejected", desc: "Application rejected — contact passport office." },
];

export default function PassportPage() {
  return (
    <ModuleLayout
      title="Passport Status Tracker"
      description="Guide to track your E-Passport and MRP application status online."
      icon={Plane}
      breadcrumb={[{ label: "Home", href: "/" }, { label: "Civic" }, { label: "Passport" }]}
    >
      <div className="space-y-6">
        <Card className="bg-emerald-50 dark:bg-emerald-900/20 border-emerald-200 dark:border-emerald-800">
          <div className="flex items-start gap-3">
            <FileText className="text-emerald-600 dark:text-emerald-400 mt-0.5" size={20} />
            <div>
              <h3 className="font-semibold text-emerald-900 dark:text-emerald-100 mb-1">Official Portals</h3>
              <ul className="space-y-1 text-sm">
                <li>
                  <a href="https://www.epassport.gov.bd" target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-emerald-700 dark:text-emerald-300 font-semibold hover:underline">
                    epassport.gov.bd <ExternalLink size={12} />
                  </a>
                </li>
                <li>
                  <a href="https://www.dip.gov.bd" target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-emerald-700 dark:text-emerald-300 font-semibold hover:underline">
                    dip.gov.bd <ExternalLink size={12} />
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </Card>

        <div>
          <h3 className="font-semibold mb-3">How to Track Your Application</h3>
          <ol className="space-y-2">
            {STEPS.map((s, i) => (
              <li key={i} className="flex gap-3 p-3 bg-slate-50 dark:bg-slate-800/50 rounded-lg">
                <div className="w-6 h-6 rounded-full bg-emerald-600 text-white flex items-center justify-center text-xs font-bold shrink-0">{i + 1}</div>
                <div>
                  <h4 className="font-semibold text-sm">{s.title}</h4>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">{s.desc}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div>
          <h3 className="font-semibold mb-3">Application Status Codes</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {STATUSES.map((s) => (
              <div key={s.code} className="p-3 bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-lg">
                <div className="flex items-center gap-2 mb-1">
                  <span className="px-2 py-0.5 text-[10px] font-mono font-bold rounded bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300">{s.code}</span>
                  <span className="font-semibold text-sm">{s.label}</span>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-400">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <Card className="bg-amber-50 dark:bg-amber-900/20 border-amber-200 dark:border-amber-800">
          <div className="flex items-start gap-3">
            <AlertCircle className="text-amber-600 dark:text-amber-400 mt-0.5" size={20} />
            <div className="text-xs text-amber-800 dark:text-amber-200">
              <strong>Note:</strong> Standard processing time is 15-21 working days for E-Passport. Express services may be available for additional fees at the passport office.
            </div>
          </div>
        </Card>
      </div>
    </ModuleLayout>
  );
}
