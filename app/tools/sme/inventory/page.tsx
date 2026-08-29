"use client";

import { useState, useEffect, useMemo } from "react";
import { Package, Plus, Trash2, Download, AlertTriangle } from "lucide-react";
import ModuleLayout from "@/components/ModuleLayout";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import EmptyState from "@/components/EmptyState";
import { storage, STORAGE_KEYS } from "@/lib/storage";
import { formatBDT, parseNum } from "@/lib/format";

interface Product {
  id: string;
  name: string;
  sku: string;
  qty: number;
  cost: number;
  price: number;
  lowStock: number;
}

export default function InventoryPage() {
  const [items, setItems] = useState<Product[]>([]);
  const [form, setForm] = useState({ name: "", sku: "", qty: "", cost: "", price: "", lowStock: "5" });
  const [filter, setFilter] = useState("");

  useEffect(() => {
    setItems(storage.get<Product[]>(STORAGE_KEYS.INVENTORY, []) || []);
  }, []);

  useEffect(() => { storage.set(STORAGE_KEYS.INVENTORY, items); }, [items]);

  const add = () => {
    if (!form.name) return;
    setItems((prev) => [
      { id: Date.now().toString(), name: form.name, sku: form.sku, qty: parseNum(form.qty), cost: parseNum(form.cost), price: parseNum(form.price), lowStock: parseNum(form.lowStock) || 5 },
      ...prev,
    ]);
    setForm({ name: "", sku: "", qty: "", cost: "", price: "", lowStock: "5" });
  };

  const remove = (id: string) => setItems((prev) => prev.filter((p) => p.id !== id));

  const lowStockItems = useMemo(() => items.filter((p) => p.qty <= p.lowStock), [items]);
  const totalValue = useMemo(() => items.reduce((s, p) => s + p.qty * p.cost, 0), [items]);
  const totalRetail = useMemo(() => items.reduce((s, p) => s + p.qty * p.price, 0), [items]);

  const filtered = items.filter((p) => !filter || p.name.toLowerCase().includes(filter.toLowerCase()) || p.sku.toLowerCase().includes(filter.toLowerCase()));

  const exportCSV = () => {
    const headers = ["Name", "SKU", "Qty", "Cost", "Price", "Low Stock Alert", "Value"];
    const rows = items.map((p) => [p.name, p.sku, p.qty, p.cost, p.price, p.lowStock, p.qty * p.cost]);
    const csv = [headers, ...rows].map((r) => r.map((c) => `"${c}"`).join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob); a.download = "inventory.csv"; a.click();
  };

  return (
    <ModuleLayout
      title="Inventory Tracker"
      description="Manage product stock with low-stock alerts and total value tracking."
      icon={Package}
      breadcrumb={[{ label: "Home", href: "/" }, { label: "SME" }, { label: "Inventory" }]}
    >
      breadcrumb={[{ label: "Home", href: "/" }, { label: "SME" }, { label: "Inventory" }]}
    >
      <div className="space-y-5">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <div className="p-4 bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-xl">
            <p className="text-xs text-slate-600 dark:text-slate-400">Total Products</p>
            <p className="text-2xl font-bold">{items.length}</p>
          </div>
          <div className="p-4 bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-800 rounded-xl">
            <p className="text-xs text-emerald-700 dark:text-emerald-300">Inventory Value (Cost)</p>
            <p className="text-2xl font-bold text-emerald-900 dark:text-emerald-100">{formatBDT(totalValue)}</p>
          </div>
          <div className="p-4 bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-xl">
            <p className="text-xs text-amber-700 dark:text-amber-300">Retail Value</p>
            <p className="text-2xl font-bold text-amber-900 dark:text-amber-100">{formatBDT(totalRetail)}</p>
          </div>
        </div>

        {lowStockItems.length > 0 && (
          <div className="p-3 bg-rose-50 dark:bg-rose-900/20 border border-rose-200 dark:border-rose-800 rounded-lg flex items-start gap-2 text-sm text-rose-800 dark:text-rose-200">
            <AlertTriangle size={16} className="mt-0.5 shrink-0" />
            <div><strong>Low Stock Alert:</strong> {lowStockItems.length} product(s) at or below threshold.</div>
          </div>
        )}

        <div className="p-4 bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-xl">
          <h3 className="font-semibold text-sm mb-3">Add Product</h3>
          <div className="grid grid-cols-2 md:grid-cols-6 gap-2">
            <Input placeholder="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
            <Input placeholder="SKU" value={form.sku} onChange={(e) => setForm({ ...form, sku: e.target.value })} />
            <Input type="number" placeholder="Qty" value={form.qty} onChange={(e) => setForm({ ...form, qty: e.target.value })} />
            <Input type="number" placeholder="Cost" value={form.cost} onChange={(e) => setForm({ ...form, cost: e.target.value })} />
            <Input type="number" placeholder="Price" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} />
            <Input type="number" placeholder="Low Alert" value={form.lowStock} onChange={(e) => setForm({ ...form, lowStock: e.target.value })} />
          {items.length > 0 && <Button variant="outline" onClick={exportCSV}><Download size={14} /> CSV</Button>}
        </div>

        {filtered.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-sm border-collapse">
              <thead className="bg-slate-100 dark:bg-slate-800">
                <tr>
                  <th className="text-left p-2 border border-slate-200 dark:border-slate-700">Name</th>
                  <th className="text-left p-2 border border-slate-200 dark:border-slate-700">SKU</th>
                  <th className="text-right p-2 border border-slate-200 dark:border-slate-700">Qty</th>
                  <th className="text-right p-2 border border-slate-200 dark:border-slate-700">Cost</th>
                  <th className="text-right p-2 border border-slate-200 dark:border-slate-700">Price</th>
                  <th className="text-right p-2 border border-slate-200 dark:border-slate-700">Value</th>
                  <th className="p-2 border border-slate-200 dark:border-slate-700"></th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((p) => (
                  <tr key={p.id} className={p.qty <= p.lowStock ? "bg-rose-50/50 dark:bg-rose-900/10" : ""}>
                    <td className="p-2 border border-slate-200 dark:border-slate-700 text-xs font-medium">{p.name}</td>
                    <td className="p-2 border border-slate-200 dark:border-slate-700 text-xs font-mono">{p.sku}</td>
                    <td className={`p-2 border border-slate-200 dark:border-slate-700 text-right font-mono text-xs ${p.qty <= p.lowStock ? "text-rose-600 font-bold" : ""}`}>{p.qty}</td>
                    <td className="p-2 border border-slate-200 dark:border-slate-700 text-right font-mono text-xs">{formatBDT(p.cost)}</td>
                    <td className="p-2 border border-slate-200 dark:border-slate-700 text-right font-mono text-xs">{formatBDT(p.price)}</td>
                    <td className="p-2 border border-slate-200 dark:border-slate-700 text-right font-mono text-xs font-semibold">{formatBDT(p.qty * p.cost)}</td>
                    <td className="p-2 border border-slate-200 dark:border-slate-700 text-center">
                      <button onClick={() => remove(p.id)} className="text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-900/30 p-1 rounded"><Trash2 size={12} /></button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <EmptyState icon={Package} title={items.length === 0 ? "No products yet" : "No matches"} description={items.length === 0 ? "Add your first product to start tracking." : "Try a different search."} />
        )}
      </div>
    </ModuleLayout>
  );
}
          </div>
          <div className="mt-2 flex justify-end">
            <Button onClick={add}><Plus size={14} /> Add Product</Button>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Input placeholder="Filter…" value={filter} onChange={(e) => setFilter(e.target.value)} />
          {items.length > 0 && <Button variant="outline" onClick={exportCSV}><Download size={14} /> CSV</Button>}
        </div>

