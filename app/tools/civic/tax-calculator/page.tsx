"use client";

import { useState, useMemo } from "react";
import { Calculator, Info } from "lucide-react";
import ModuleLayout from "@/components/ModuleLayout";
import Input from "@/components/ui/Input";
import Select from "@/components/ui/Select";
import { REGIMES, calculateTax, TaxRegime } from "@/lib/tax-brackets";
import { formatBDT, parseNum } from "@/lib/format";

export default function TaxPage() {
  const [income, setIncome] = useState("1000000");
  const [regimeName, setRegimeName] = useState<string>(REGIMES[0].name);
  const [investment, setInvestment] = useState("0");

  const regime: TaxRegime = REGIMES.find((r) => r.name === regimeName) || REGIMES[0];
  const taxableIncome = useMemo(() => Math.max(0, parseNum(income) - parseNum(investment)), [income, investment]);

  const result = useMemo(() => calculateTax(taxableIncome, regime), [taxableIncome, regime]);

  return (
    <ModuleLayout
      title="Income Tax Calculator"
      description="Calculate your Bangladesh income tax as per NBR slabs (FY 2024-25)."
      icon={Calculator}
      breadcrumb={[{ label: "Home", href: "/" }, { label: "Civic" }, { label: "Tax" }]}
    >
      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            label="Annual Taxable Income (BDT)"
            type="number"
            value={income}
            onChange={(e) => setIncome(e.target.value)}
            placeholder="e.g. 1000000"
          />
          <Select label="Tax Regime" value={regimeName} onChange={(e) => setRegimeName(e.target.value)}>
            {REGIMES.map((r) => (
              <option key={r.name} value={r.name}>{r.name}</option>
            ))}
          </Select>
          <Input
            label="Tax Rebate Investment (optional)"
            type="number"
            value={investment}
            onChange={(e) => setInvestment(e.target.value)}
            hint="Up to ৳1,50,000 invested in approved savings reduces taxable income."
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <div className="p-4 bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-800 rounded-xl">
            <p className="text-xs text-emerald-700 dark:text-emerald-300">Total Tax</p>
            <p className="text-2xl font-bold text-emerald-900 dark:text-emerald-100 mt-1">{formatBDT(result.totalTax)}</p>
          </div>
          <div className="p-4 bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-xl">
            <p className="text-xs text-slate-600 dark:text-slate-400">Effective Rate</p>
            <p className="text-2xl font-bold text-slate-900 dark:text-slate-100 mt-1">{result.effectiveRate.toFixed(2)}%</p>
          </div>
          <div className="p-4 bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-xl">
            <p className="text-xs text-slate-600 dark:text-slate-400">Net Take-home</p>
            <p className="text-2xl font-bold text-slate-900 dark:text-slate-100 mt-1">{formatBDT(taxableIncome - result.totalTax)}</p>
          </div>
        </div>

        {/* Slab breakdown */}
        <div>
          <h3 className="font-semibold text-sm mb-2">Slab-wise Breakdown</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-slate-100 dark:bg-slate-800">
                  <th className="text-left p-2 border border-slate-200 dark:border-slate-700">Slab</th>
                  <th className="text-right p-2 border border-slate-200 dark:border-slate-700">Taxable (BDT)</th>
                  <th className="text-right p-2 border border-slate-200 dark:border-slate-700">Rate</th>
                  <th className="text-right p-2 border border-slate-200 dark:border-slate-700">Tax (BDT)</th>
                </tr>
              </thead>
              <tbody>
                {result.breakdown.map((row, i) => (
                  <tr key={i}>
                    <td className="p-2 border border-slate-200 dark:border-slate-700">{row.label}</td>
                    <td className="p-2 border border-slate-200 dark:border-slate-700 text-right font-mono">{formatBDT(row.taxable, false)}</td>
                    <td className="p-2 border border-slate-200 dark:border-slate-700 text-right font-mono">{row.rate}%</td>
                    <td className="p-2 border border-slate-200 dark:border-slate-700 text-right font-mono font-semibold text-emerald-700 dark:text-emerald-400">{formatBDT(row.tax, false)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="flex items-start gap-2 p-3 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg text-xs text-blue-800 dark:text-blue-200">
          <Info size={14} className="shrink-0 mt-0.5" />
          <div>
            <strong>{regime.name}:</strong> {regime.description} Slabs are as per NBR FY 2024-25. Always verify with a tax professional before filing.
          </div>
        </div>
      </div>
    </ModuleLayout>
  );
}
