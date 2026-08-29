"use client";

import { useState, useMemo } from "react";
import { Banknote, ArrowLeftRight } from "lucide-react";
import ModuleLayout from "@/components/ModuleLayout";
import Select from "@/components/ui/Select";
import Input from "@/components/ui/Input";
import { CURRENCIES } from "@/lib/bdt-rates";
import { formatBDT, formatNumber, parseNum } from "@/lib/format";

export default function CurrencyPage() {
  const [amount, setAmount] = useState("100");
  const [from, setFrom] = useState("USD");
  const [to, setTo] = useState("BDT");

  const result = useMemo(() => {
    const amt = parseNum(amount);
    const fromCur = CURRENCIES.find((c) => c.code === from);
    const toCur = CURRENCIES.find((c) => c.code === to);

    // Convert to BDT first, then to target
    let bdtValue: number;
    if (from === "BDT") bdtValue = amt;
    else if (fromCur) bdtValue = amt * fromCur.rate;
    else bdtValue = 0;

    let finalValue: number;
    if (to === "BDT") finalValue = bdtValue;
    else if (toCur) finalValue = bdtValue / toCur.rate;
    else finalValue = 0;

    return { bdtValue, finalValue, rate: fromCur ? fromCur.rate : 1 };
  }, [amount, from, to]);

  const swap = () => {
    setFrom(to);
    setTo(from);
  };

  const formattedFinal = to === "BDT" ? formatBDT(result.finalValue) : `${formatNumber(result.finalValue, 2)} ${to}`;

  return (
    <ModuleLayout
      title="BDT Currency Converter"
      description="Convert Bangladeshi Taka to USD, EUR, GBP, SAR, AED, INR and more."
      icon={Banknote}
      breadcrumb={[{ label: "Home", href: "/" }, { label: "Civic" }, { label: "Currency" }]}
    >
      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <Input
              label="Amount"
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="Enter amount"
            />
          </div>
          <div className="grid grid-cols-2 gap-2">
            <Select label="From" value={from} onChange={(e) => setFrom(e.target.value)}>
              <option value="BDT">🇧🇩 BDT (Taka)</option>
              {CURRENCIES.map((c) => (
                <option key={c.code} value={c.code}>
                  {c.flag} {c.code} — {c.name}
                </option>
              ))}
            </Select>
            <Select label="To" value={to} onChange={(e) => setTo(e.target.value)}>
              <option value="BDT">🇧🇩 BDT (Taka)</option>
              {CURRENCIES.map((c) => (
                <option key={c.code} value={c.code}>
                  {c.flag} {c.code} — {c.name}
                </option>
              ))}
            </Select>
          </div>
        </div>

        <div className="flex justify-center">
          <button
            onClick={swap}
            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-slate-700 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg"
          >
            <ArrowLeftRight size={14} />
            Swap
          </button>
        </div>

        {/* Result */}
        <div className="p-6 bg-gradient-to-br from-emerald-50 to-emerald-100 dark:from-emerald-900/30 dark:to-emerald-900/10 border border-emerald-200 dark:border-emerald-800 rounded-xl text-center">
          <p className="text-xs text-emerald-700 dark:text-emerald-300 mb-1">Converted Amount</p>
          <p className="text-3xl font-bold text-emerald-900 dark:text-emerald-100">{formattedFinal}</p>
          {from !== "BDT" && to !== "BDT" && (
            <p className="text-xs text-emerald-700 dark:text-emerald-300 mt-2">
              via BDT: {formatBDT(result.bdtValue)}
            </p>
          )}
        </div>

        <div className="p-3 bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-lg text-xs text-amber-800 dark:text-amber-200">
          ⚠️ Reference rates only. Actual bank/exchange rates may vary. Verify before large transactions.
        </div>

        {/* Rate table */}
        <div>
          <h3 className="font-semibold mb-2 text-sm">Quick Reference (1 unit → BDT)</h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2">
            {CURRENCIES.slice(0, 12).map((c) => (
              <button
                key={c.code}
                onClick={() => {
                  setFrom(c.code);
                  setTo("BDT");
                }}
                className="text-left p-2.5 bg-slate-50 dark:bg-slate-800/50 hover:bg-emerald-50 dark:hover:bg-emerald-900/20 border border-slate-200 dark:border-slate-800 rounded-lg transition-colors"
              >
                <div className="text-xs font-semibold">{c.flag} {c.code}</div>
                <div className="text-sm font-mono mt-0.5 text-emerald-700 dark:text-emerald-300">
                  ৳{c.rate.toFixed(2)}
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </ModuleLayout>
  );
}
