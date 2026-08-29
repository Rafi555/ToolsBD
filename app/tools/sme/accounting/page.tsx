"use client";

import { useState, useEffect, useMemo } from "react";
import { TrendingUp, Plus, Trash2, Download } from "lucide-react";
import ModuleLayout from "@/components/ModuleLayout";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import Select from "@/components/ui/Select";
import EmptyState from "@/components/EmptyState";
import { storage, STORAGE_KEYS } from "@/lib/storage";
import { formatBDT, formatDate } from "@/lib/format";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Legend } from "recharts";

interface Entry {
  id: string;
  date: string;
  type: "income" | "expense";
  amount: number;
  category: string;
  note: string;
}

const CATS = {
  income: ["Sales", "Service", "Investment", "Other Income"],
  expense: ["Inventory", "Rent", "Utilities", "Salary", "Marketing", "Transport", "Other"],
};

export default function AccountingPage() {
  const [entries, setEntries] = useState<Entry[]>([]);
  const [form, setForm] = useState({ date: new Date().toISOString().slice(0, 10), type: "income" as "income" | "expense", amount: "", category: "Sales", note: "" });

  useEffect(() => {
    setEntries(storage.get<Entry[]>(STORAGE_KEYS.ACCOUNTING, []) || []);
  }, []);

  useEffect(() => { storage.set(STORAGE_KEYS.ACCOUNTING, entries); }, [entries]);

  const totals = useMemo(() => {
    const income = entries.filter((e) => e.type === "income").reduce((s, e) => s + e.amount, 0);
    const expense = entries.filter((e) => e.type === "expense").reduce((s, e) => s + e.amount, 0);
    return { income, expense, profit: income - expense };
  }, [entries]);

  const chartData = useMemo(() => {
    const map: Record<string, { month: string; income: number; expense: number }> = {};
    entries.forEach((e) => {
      const m = e.date.slice(0, 7);
      if (!map[m]) map[m] = { month: m, income: 0, expense: 0 };
      if (e.type === "income") map[m].income += e.amount;
      else map[m].expense += e.amount;
    });
    return Object.values(map).sort((a, b) => a.month.localeCompare(b.month));
  }, [entries]);

  const add = () => {
    if (!form.amount || isNaN(parseFloat(form.amount))) return;
    setEntries((prev) => [{ id: Date.now().toString(), ...form, amount: parseFloat(form.amount) }, ...prev]);
    setForm({ ...form, amount: "", note: "" });
  };

  const remove = (id: string) => setEntries((prev) => prev.filter((e) => e.id !== id));

  const exportCSV = () => {
    const headers = ["Date", "Type", "Category", "Amount", "Note"];
    const rows = entries.map((e) => [e.date, e.type, e.category, e.amount, e.note]);
    const csv = [headers, ...rows].map((r) => r.map((c) => `"${c}"`).join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = "accounting.csv"; a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <ModuleLayout
      title="Accounting & P&L"
      description="Track daily income and expenses, and visualize your profit & loss over time."
      icon={TrendingUp}
      breadcrumb={[{ label: "Home", href: "/" }, { label: "SME" }, { label: "Accounting" }]}
    >
      breadcrumb={[{ label: "Home", href: "/" }, { label: "SME" }, { label: "Accounting" }]}
    >
      <div className="space-y-5">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <div className="p-4 bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-800 rounded-xl">
            <p className="text-xs text-emerald-700 dark:text-emerald-300">Total Income</p>
            <p className="text-2xl font-bold text-emerald-900 dark:text-emerald-100">{formatBDT(totals.income)}</p>
          </div>
          <div className="p-4 bg-rose-50 dark:bg-rose-900/20 border border-rose-200 dark:border-rose-800 rounded-xl">
            <p className="text-xs text-rose-700 dark:text-rose-300">Total Expenses</p>
            <p className="text-2xl font-bold text-rose-900 dark:text-rose-100">{formatBDT(totals.expense)}</p>
          </div>
          <div className={`p-4 rounded-xl border ${totals.profit >= 0 ? "bg-emerald-50 dark:bg-emerald-900/20 border-emerald-200 dark:border-emerald-800" : "bg-rose-50 dark:bg-rose-900/20 border-rose-200 dark:border-rose-800"}`}>
            <p className="text-xs text-slate-600 dark:text-slate-400">Net Profit / Loss</p>
            <p className={`text-2xl font-bold ${totals.profit >= 0 ? "text-emerald-700 dark:text-emerald-300" : "text-rose-700 dark:text-rose-300"}`}>{formatBDT(totals.profit)}</p>
          </div>
        </div>

        <div className="p-4 bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-xl">
          <h3 className="font-semibold text-sm mb-3">Add New Entry</h3>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-2">
            <Input type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} />
            <Select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value as "income" | "expense", category: CATS[e.target.value as "income" | "expense"][0] })}>
              <option value="income">Income</option>
              <option value="expense">Expense</option>
            </Select>
            <Select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
              {CATS[form.type].map((c) => <option key={c} value={c}>{c}</option>)}
            </Select>
            <Input type="number" placeholder="Amount" value={form.amount} onChange={(e) => setForm({ ...form, amount: e.target.value })} />
            <Input placeholder="Note (optional)" value={form.note} onChange={(e) => setForm({ ...form, note: e.target.value })} />
          </div>
          <div className="mt-2 flex justify-end">
            <Button onClick={add}><Plus size={14} /> Add Entry</Button>
            <Button onClick={add}><Plus size={14} /> Add Entry</Button>
          </div>
        </div>

        {chartData.length > 0 && (
          <div className="p-4 bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-xl">
            <h3 className="font-semibold text-sm mb-3">Monthly P&L</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(100,116,139,0.2)" />
                  <XAxis dataKey="month" style={{ fontSize: 11 }} />
                  <YAxis style={{ fontSize: 11 }} />
                  <Tooltip contentStyle={{ background: "rgb(15 23 42)", border: "none", borderRadius: 8, color: "white" }} />
                  <Legend />
                  <Bar dataKey="income" fill="#10b981" name="Income" />
                  <Bar dataKey="expense" fill="#f43f5e" name="Expense" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

        {entries.length > 0 && (
          <div>
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-semibold text-sm">All Entries</h3>
              <Button size="sm" variant="outline" onClick={exportCSV}><Download size={14} /> CSV</Button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm border-collapse">
                <thead className="bg-slate-100 dark:bg-slate-800">
                  <tr>
                    <th className="text-left p-2 border border-slate-200 dark:border-slate-700">Date</th>
                    <th className="text-left p-2 border border-slate-200 dark:border-slate-700">Type</th>
                    <th className="text-left p-2 border border-slate-200 dark:border-slate-700">Category</th>
                    <th className="text-right p-2 border border-slate-200 dark:border-slate-700">Amount</th>
                    <th className="text-left p-2 border border-slate-200 dark:border-slate-700">Note</th>
                    <th className="p-2 border border-slate-200 dark:border-slate-700"></th>
                  </tr>
                </thead>
                <tbody>
                  {entries.slice(0, 50).map((e) => (
                    <tr key={e.id}>
                      <td className="p-2 border border-slate-200 dark:border-slate-700 text-xs">{formatDate(e.date)}</td>
                      <td className="p-2 border border-slate-200 dark:border-slate-700">
                        <span className={`px-2 py-0.5 text-[10px] font-bold rounded ${e.type === "income" ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300" : "bg-rose-100 text-rose-700 dark:bg-rose-900/30 dark:text-rose-300"}`}>
                          {e.type}
                        </span>
                      </td>
                      <td className="p-2 border border-slate-200 dark:border-slate-700 text-xs">{e.category}</td>
                      <td className={`p-2 border border-slate-200 dark:border-slate-700 text-right font-mono font-semibold ${e.type === "income" ? "text-emerald-700 dark:text-emerald-400" : "text-rose-700 dark:text-rose-400"}`}>
                        {e.type === "income" ? "+" : "-"}{formatBDT(e.amount)}
                      </td>
                      <td className="p-2 border border-slate-200 dark:border-slate-700 text-xs">{e.note}</td>
                      <td className="p-2 border border-slate-200 dark:border-slate-700 text-center">
                        <button onClick={() => remove(e.id)} className="text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-900/30 p-1 rounded"><Trash2 size={12} /></button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {entries.length === 0 && <EmptyState icon={TrendingUp} title="No entries yet" description="Add your first income or expense to start tracking." />}
      </div>
    </ModuleLayout>
  );
}
          </div>
        </div>

