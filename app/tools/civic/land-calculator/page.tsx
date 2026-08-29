"use client";

import { useState, useMemo } from "react";
import { Ruler, ArrowLeftRight } from "lucide-react";
import ModuleLayout from "@/components/ModuleLayout";
import Input from "@/components/ui/Input";
import Select from "@/components/ui/Select";
import { LAND_UNITS, convertLand, LandUnitKey } from "@/lib/land-units";
import { formatNumber } from "@/lib/format";

export default function LandPage() {
  const [value, setValue] = useState("1");
  const [from, setFrom] = useState<LandUnitKey>("decimal");
  const [to, setTo] = useState<LandUnitKey>("katha");

  const result = useMemo(() => {
    const v = parseFloat(value) || 0;
    return convertLand(v, from, to);
  }, [value, from, to]);

  return (
    <ModuleLayout
      title="Land Area Calculator"
      description="Convert between Bangladeshi land units: Decimal, Katha, Bigha, Acre, Sq Ft, Shotok, Sq M."
      icon={Ruler}
      breadcrumb={[{ label: "Home", href: "/" }, { label: "Civic" }, { label: "Land" }]}
    >
      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Input
            label="Area"
            type="number"
            value={value}
            onChange={(e) => setValue(e.target.value)}
          />
          <Select label="From" value={from} onChange={(e) => setFrom(e.target.value as LandUnitKey)}>
            {LAND_UNITS.map((u) => (
              <option key={u.key} value={u.key}>{u.name}</option>
            ))}
          </Select>
          <Select label="To" value={to} onChange={(e) => setTo(e.target.value as LandUnitKey)}>
            {LAND_UNITS.map((u) => (
              <option key={u.key} value={u.key}>{u.name}</option>
            ))}
          </Select>
        </div>

        <div className="p-6 bg-gradient-to-br from-emerald-50 to-emerald-100 dark:from-emerald-900/30 dark:to-emerald-900/10 border border-emerald-200 dark:border-emerald-800 rounded-xl text-center">
          <p className="text-xs text-emerald-700 dark:text-emerald-300 mb-1">Result</p>
          <p className="text-3xl font-bold text-emerald-900 dark:text-emerald-100">
            {formatNumber(result, 4)} <span className="text-base font-normal">{LAND_UNITS.find(u => u.key === to)?.short}</span>
          </p>
        </div>

        <div className="overflow-x-auto">
          <h3 className="font-semibold mb-2 text-sm">Quick Reference Table</h3>
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-slate-100 dark:bg-slate-800">
                <th className="text-left p-2 border border-slate-200 dark:border-slate-700">Unit</th>
                <th className="text-right p-2 border border-slate-200 dark:border-slate-700">Sq Ft</th>
                <th className="text-right p-2 border border-slate-200 dark:border-slate-700">Decimal</th>
                <th className="text-right p-2 border border-slate-200 dark:border-slate-700">Katha</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="p-2 border border-slate-200 dark:border-slate-700 font-medium">1 Decimal</td>
                <td className="p-2 border border-slate-200 dark:border-slate-700 text-right font-mono">435.6</td>
                <td className="p-2 border border-slate-200 dark:border-slate-700 text-right font-mono">1.00</td>
                <td className="p-2 border border-slate-200 dark:border-slate-700 text-right font-mono">0.605</td>
              </tr>
              <tr>
                <td className="p-2 border border-slate-200 dark:border-slate-700 font-medium">1 Katha</td>
                <td className="p-2 border border-slate-200 dark:border-slate-700 text-right font-mono">720</td>
                <td className="p-2 border border-slate-200 dark:border-slate-700 text-right font-mono">1.652</td>
                <td className="p-2 border border-slate-200 dark:border-slate-700 text-right font-mono">1.00</td>
              </tr>
              <tr>
                <td className="p-2 border border-slate-200 dark:border-slate-700 font-medium">1 Bigha (Dhaka)</td>
                <td className="p-2 border border-slate-200 dark:border-slate-700 text-right font-mono">14,400</td>
                <td className="p-2 border border-slate-200 dark:border-slate-700 text-right font-mono">33.06</td>
                <td className="p-2 border border-slate-200 dark:border-slate-700 text-right font-mono">20.00</td>
              </tr>
              <tr>
                <td className="p-2 border border-slate-200 dark:border-slate-700 font-medium">1 Acre</td>
                <td className="p-2 border border-slate-200 dark:border-slate-700 text-right font-mono">43,560</td>
                <td className="p-2 border border-slate-200 dark:border-slate-700 text-right font-mono">100.00</td>
                <td className="p-2 border border-slate-200 dark:border-slate-700 text-right font-mono">60.50</td>
              </tr>
            </tbody>
          </table>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-2">
            Note: Bigha size varies by region (Dhaka = 33 Decimal, Chittagong = 16.5 Decimal, Rajshahi varies). This calculator uses the Dhaka region standard.
          </p>
        </div>
      </div>
    </ModuleLayout>
  );
}
