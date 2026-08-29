"use client";

import { useState, useMemo } from "react";
import { CreditCard } from "lucide-react";
import ModuleLayout from "@/components/ModuleLayout";
import Input from "@/components/ui/Input";
import { formatBDT, parseNum } from "@/lib/format";

export default function EMIPage() {
  const [principal, setPrincipal] = useState("1000000");
  const [rate, setRate] = useState("12");
  const [years, setYears] = useState("5");

  const { emi, totalInterest, totalPay, schedule } = useMemo(() => {
    const P = parseNum(principal);
    const annualRate = parseNum(rate);
    const Y = parseNum(years);
    const r = annualRate / 12 / 100;
    const n = Y * 12;

    let emiValue = 0;
    if (r > 0 && n > 0) {
      emiValue = (P * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    }

    const totalPayValue = emiValue * n;
    const totalIntValue = totalPayValue - P;

    // Amortization schedule (first 12 months)
    const sched = [];
    let balance = P;
    for (let i = 1; i <= Math.min(n, 60); i++) {
      const interest = balance * r;
      const principalPaid = emiValue - interest;
      balance = Math.max(0, balance - principalPaid);
      sched.push({ month: i, principal: principalPaid, interest, balance });
    }

    return { emi: emiValue, totalInterest: totalIntValue, totalPay: totalPayValue, schedule: sched };
  }, [principal, rate, years]);

  return (
    <ModuleLayout
      title="EMI Planner"
      description="Calculate Equated Monthly Installments for personal, home, or car loans."
      icon={CreditCard}
      breadcrumb={[{ label: "Home", href: "/" }, { label: "Civic" }, { label: "EMI" }]}
    >
      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Input label="Loan Amount (BDT)" type="number" value={principal} onChange={(e) => setPrincipal(e.target.value)} />
          <Input label="Interest Rate (% p.a.)" type="number" step="0.1" value={rate} onChange={(e) => setRate(e.target.value)} />
          <Input label="Tenure (years)" type="number" value={years} onChange={(e) => setYears(e.target.value)} />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <div className="p-4 bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-800 rounded-xl">
            <p className="text-xs text-emerald-700 dark:text-emerald-300">Monthly EMI</p>
            <p className="text-2xl font-bold text-emerald-900 dark:text-emerald-100 mt-1">{formatBDT(emi)}</p>
          </div>
          <div className="p-4 bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-xl">
            <p className="text-xs text-slate-600 dark:text-slate-400">Total Interest</p>
            <p className="text-2xl font-bold text-rose-600 dark:text-rose-400 mt-1">{formatBDT(totalInterest)}</p>
          </div>
          <div className="p-4 bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-xl">
            <p className="text-xs text-slate-600 dark:text-slate-400">Total Payment</p>
            <p className="text-2xl font-bold text-slate-900 dark:text-slate-100 mt-1">{formatBDT(totalPay)}</p>
          </div>
        </div>

        {schedule.length > 0 && (
          <div>
            <h3 className="font-semibold text-sm mb-2">Amortization Schedule (first 5 years)</h3>
            <div className="overflow-x-auto max-h-96">
              <table className="w-full text-xs border-collapse">
                <thead className="sticky top-0 bg-slate-100 dark:bg-slate-800">
                  <tr>
                    <th className="text-left p-2 border border-slate-200 dark:border-slate-700">Month</th>
                    <th className="text-right p-2 border border-slate-200 dark:border-slate-700">Principal</th>
                    <th className="text-right p-2 border border-slate-200 dark:border-slate-700">Interest</th>
                    <th className="text-right p-2 border border-slate-200 dark:border-slate-700">Balance</th>
                  </tr>
                </thead>
                <tbody>
                  {schedule.map((row) => (
                    <tr key={row.month}>
                      <td className="p-2 border border-slate-200 dark:border-slate-700 font-mono">{row.month}</td>
                      <td className="p-2 border border-slate-200 dark:border-slate-700 text-right font-mono">{formatBDT(row.principal, false)}</td>
                      <td className="p-2 border border-slate-200 dark:border-slate-700 text-right font-mono text-rose-600 dark:text-rose-400">{formatBDT(row.interest, false)}</td>
                      <td className="p-2 border border-slate-200 dark:border-slate-700 text-right font-mono">{formatBDT(row.balance, false)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </ModuleLayout>
  );
}
