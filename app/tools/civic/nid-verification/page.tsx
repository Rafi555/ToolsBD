"use client";

import { useState } from "react";
import { IdCard, ExternalLink, CheckCircle2, AlertTriangle, FileText, ChevronDown, ChevronUp } from "lucide-react";
import ModuleLayout from "@/components/ModuleLayout";
import { Card } from "@/components/ui/Card";

const STEPS = [
  { title: "Visit the official NID portal", desc: "Go to services.nidw.gov.bd — the only official National ID e-Service portal maintained by the Election Commission of Bangladesh." },
  { title: "Choose your service", desc: "Click on 'NID Verification', 'Download NID', 'Correction', or 'New Registration' depending on your need." },
  { title: "Enter your 10/13/17-digit NID", desc: "Type your NID number carefully. The new Smart NID is 10 digits; old MRP-based NID is 13 or 17 digits." },
  { title: "Provide date of birth", desc: "Enter your date of birth exactly as on the NID card (DD-MM-YYYY format)." },
  { title: "Solve CAPTCHA & submit", desc: "Complete the reCAPTCHA to prove you're human and click Verify/Submit." },
  { title: "View / download your NID info", desc: "Your NID details will appear. You can save or print a copy for reference." },
];

const FAQS = [
  { q: "What is the official NID verification website?", a: "The official portal is https://services.nidw.gov.bd. Beware of phishing sites — always double-check the URL." },
  { q: "Can I download a digital copy of my NID?", a: "Yes, after verification, you can download a digital NID copy (PDF) from the same portal. You may need to pay a small fee for reprint." },
  { q: "What documents are required for a new NID?", a: "Birth certificate, SSC/JSC certificate (if available), utility bill (proof of address), 2 copies of passport-size photo, and a completed form." },
  { q: "How long does NID correction take?", a: "Typically 7-15 working days. You will receive an SMS notification when the correction is complete." },
  { q: "Is the NID the same as Smart Card?", a: "The Smart NID Card is the new PVC-based card being rolled out across Bangladesh. Your NID number remains the same." },
];

export default function NIDPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
      breadcrumb={[{ label: "Home", href: "/" }, { label: "Civic" }, { label: "NID" }]}
    >
      <div className="space-y-6">
        {/* Official link */}
        <Card className="bg-emerald-50 dark:bg-emerald-900/20 border-emerald-200 dark:border-emerald-800">
          <div className="flex items-start gap-3">
            <CheckCircle2 className="text-emerald-600 dark:text-emerald-400 mt-0.5" size={20} />
            <div>
              <h3 className="font-semibold text-emerald-900 dark:text-emerald-100 mb-1">Official NID Portal</h3>
              <p className="text-sm text-emerald-800 dark:text-emerald-200 mb-2">
                Use only the official government URL to verify your NID.
              </p>
              <a
                href="https://services.nidw.gov.bd"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700 dark:text-emerald-300 hover:underline"
              >
                services.nidw.gov.bd
                <ExternalLink size={14} />
              </a>
            </div>
          </div>
        </Card>

        {/* Steps */}
        <div>
          <h3 className="font-semibold mb-3 flex items-center gap-2">
            <FileText size={18} />
            Step-by-step Verification
          </h3>
          <ol className="space-y-3">
            {STEPS.map((step, i) => (
              <li key={i} className="flex gap-3 p-3 bg-slate-50 dark:bg-slate-800/50 rounded-lg">
                <div className="w-7 h-7 rounded-full bg-emerald-600 text-white flex items-center justify-center text-xs font-bold shrink-0">
                  {i + 1}
                </div>
                <div>
                  <h4 className="font-semibold text-sm">{step.title}</h4>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">{step.desc}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        {/* Common issues */}
        <Card className="bg-amber-50 dark:bg-amber-900/20 border-amber-200 dark:border-amber-800">
          <div className="flex items-start gap-3">
            <AlertTriangle className="text-amber-600 dark:text-amber-400 mt-0.5" size={20} />
            <div>
              <h3 className="font-semibold text-amber-900 dark:text-amber-100 mb-1">Common Issues</h3>
              <ul className="text-sm text-amber-800 dark:text-amber-200 space-y-1 list-disc list-inside">
                <li>Site down / server error: try during off-peak hours (after 11 PM)</li>
                <li>Wrong DOB: ensure DD-MM-YYYY format</li>
                <li>CAPTCHA not loading: clear cookies or use incognito mode</li>
                <li>Number not found: visit your nearest Upazila Election Office</li>
              </ul>
            </div>
          </div>
        </Card>

        {/* FAQ */}
        <div>
          <h3 className="font-semibold mb-3">Frequently Asked Questions</h3>
          <div className="space-y-2">
            {FAQS.map((faq, i) => (
              <div key={i} className="border border-slate-200 dark:border-slate-800 rounded-lg overflow-hidden">
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-center justify-between p-3 text-left hover:bg-slate-50 dark:hover:bg-slate-800/50"
                >
                  <span className="font-medium text-sm">{faq.q}</span>
                  {openFaq === i ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                </button>
                {openFaq === i && (
                  <div className="p-3 pt-0 text-sm text-slate-600 dark:text-slate-400 border-t border-slate-200 dark:border-slate-800">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </ModuleLayout>
  );
}

    <ModuleLayout
      title="NID Verification Guide"
      description="Step-by-step guide to verify, download, and correct your National ID (NID) in Bangladesh."
      icon={IdCard}
      breadcrumb={[{ label: "Home", href: "/" }, { label: "Civic", href: "/tools/civic/nid-verification" }, { label: "NID" }]}
    >