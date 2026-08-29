"use client";

import { useState, useEffect, useMemo } from "react";
import { Wallet, Plus, Trash2, ArrowUpRight, ArrowDownLeft } from "lucide-react";
import ModuleLayout from "@/components/ModuleLayout";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import Select from "@/components/ui/Select";
import EmptyState from "@/components/EmptyState";
import { storage, STORAGE_KEYS } from "@/lib/storage";
import { formatBDT, formatDate, parseNum } from "@/lib/format";

interface Due {
  id: string;
  party: string;
  type: "receivable" | "payable";
  amount: number;
  paid: number;
  date: string;
  note: string;
}

export default function DueTrackerPage() {
  const [dues, setDues] = useState<Due[]>([]);
  const [form, setForm] = useState({ party: "", type: "receivable" as Due["type"], amount: "", date: new Date().toISOString().slice(0, 10), note: "" });
  const [payForm, setPayForm] = useState<Record<string, string>>({});

  useEffect(() => { setDues(storage.get<Due[]>(STORAGE_KEYS.DUES, []) || []); }, []);
  useEffect(() => { storage.set(STORAGE_KEYS.DUES, dues); }, [dues]);

  const add = () => {
    if (!form.party || !form.amount) return;
    setDues((prev) => [{ id: Date.now().toString(), party: form.party, type: form.type, amount: parseNum(form.amount), paid: 0, date: form.date, note: form.note }, ...prev]);
    setForm({ ...form, party: "", amount: "", note: "" });
  };

  const remove = (id: string) => setDues((prev) => prev.filter((d) => d.id !== id));

  const addPayment = (id: string) => {
    const amt = parseNum(payForm[id]);
    if (amt <= 0) return;
    setDues((prev) => prev.map((d) => d.id === id ? { ...d, paid: d.paid + amt } : d));
    setPayForm((p) => ({ ...p, [id]: "" }));
  };

  const totals = useMemo(() => {
    const receivable = dues.filter((d) => d.type === "receivable").reduce((s, d) => s + (d.amount - d.paid), 0);
    const payable = dues.filter((d) => d.type === "payable").reduce((s, d) => s + (d.amount - d.paid), 0);
    return { receivable, payable, net: receivable - payable };
  }, [dues]);

  return (
    <ModuleLayout
      title="Due Tracker (বাকি / দেনা)"
      description="Track customer dues and vendor payables in Bangladeshi Taka."
      icon={Wallet}
      breadcrumb={[{ label: "Home", href: "/" }, { label: "SME" }, { label: "Due Tracker" }]}
    >
      breadcrumb={[{ label: "Home", href: "/" }, { label: "SME" }, { label: "Due Tracker" }]}
    >
      <div className="space-y-5">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <div className="p-4 bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-800 rounded-xl">
            <div className="flex items-center gap-2 text-xs text-emerald-700 dark:text-emerald-300">
              <ArrowDownLeft size={14} /> Total Receivable (বাকি পাবো)
            </div>
            <p className="text-2xl font-bold text-emerald-900 dark:text-emerald-100">{formatBDT(totals.receivable)}</p>
          </div>
          <div className="p-4 bg-rose-50 dark:bg-rose-900/20 border border-rose-200 dark:border-rose-800 rounded-xl">
            <div className="flex items-center gap-2 text-xs text-rose-700 dark:text-rose-300">
              <ArrowUpRight size={14} /> Total Payable (দেনা আছে)
            </div>
            <p className="text-2xl font-bold text-rose-900 dark:text-rose-100">{formatBDT(totals.payable)}</p>
          </div>
          <div className={`p-4 rounded-xl border ${totals.net >= 0 ? "bg-emerald-50 dark:bg-emerald-900/20 border-emerald-200 dark:border-emerald-800" : "bg-rose-50 dark:bg-rose-900/20 border-rose-200 dark:border-rose-800"}`}>
            <p className="text-xs text-slate-600 dark:text-slate-400">Net Position</p>
            <p className={`text-2xl font-bold ${totals.net >= 0 ? "text-emerald-700 dark:text-emerald-300" : "text-rose-700 dark:text-rose-300"}`}>{formatBDT(totals.net)}</p>
          </div>
        </div>

        <div className="p-4 bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-xl">
          <h3 className="font-semibold text-sm mb-3">Add New Due</h3>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-2">
            <Input placeholder="Customer / Vendor name" value={form.party} onChange={(e) => setForm({ ...form, party: e.target.value })} />
            <Select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value as Due["type"] })}>
              <option value="receivable">Receivable (বাকি)</option>
              <option value="payable">Payable (দেনা)</option>
            </Select>
            <Input type="number" placeholder="Amount" value={form.amount} onChange={(e) => setForm({ ...form, amount: e.target.value })} />
            <Input type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} />
            <Input placeholder="Note" value={form.note} onChange={(e) => setForm({ ...form, note: e.target.value })} />
          </div>
          <div className="mt-2 flex justify-end">
            <Button onClick={add}><Plus size={14} /> Add Due</Button>
          </div>
        </div>

        {dues.length > 0 ? (
          <div className="space-y-2">
            {dues.map((d) => {
              const remaining = d.amount - d.paid;
              return (
                <div key={d.id} className="p-3 bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-lg">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <h4 className="font-semibold text-sm">{d.party}</h4>
                        <span className={`px-2 py-0.5 text-[10px] font-bold rounded ${d.type === "receivable" ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300" : "bg-rose-100 text-rose-700 dark:bg-rose-900/30 dark:text-rose-300"}`}>
                          {d.type === "receivable" ? "Receivable" : "Payable"}
                        </span>
                      </div>
                      <p className="text-xs text-slate-500 mt-0.5">{formatDate(d.date)} {d.note && `• ${d.note}`}</p>
                      <div className="flex gap-3 mt-1.5 text-xs">
                        <span>Total: <strong>{formatBDT(d.amount)}</strong></span>
                        <span>Paid: <strong className="text-emerald-600">{formatBDT(d.paid)}</strong></span>
                        <span>Due: <strong className={d.type === "receivable" ? "text-emerald-700" : "text-rose-700"}>{formatBDT(remaining)}</strong></span>
                      </div>
                    </div>
                    <button onClick={() => remove(d.id)} className="text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-900/30 p-1.5 rounded"><Trash2 size={14} /></button>
                  </div>
                  {remaining > 0 && (
                    <div className="mt-2 flex gap-2">
                      <Input type="number" placeholder="Add payment" value={payForm[d.id] || ""} onChange={(e) => setPayForm({ ...payForm, [d.id]: e.target.value })} />
                      <Button size="sm" onClick={() => addPayment(d.id)}>Add Payment</Button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        ) : (
          <EmptyState icon={Wallet} title="No dues recorded" description="Add a customer's বাকি or a vendor's দেনা to start tracking." />
        )}
      </div>
    </ModuleLayout>
  );
}
            <Button onClick={add}><Plus size={14} /> Add Due</Button>
          </div>
        </div>

