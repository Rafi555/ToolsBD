"use client";

import { useState, useMemo } from "react";
import { FileSpreadsheet, Plus, Trash2, Printer, Save } from "lucide-react";
import ModuleLayout from "@/components/ModuleLayout";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import { storage, STORAGE_KEYS } from "@/lib/storage";
import { formatBDT } from "@/lib/format";

interface LineItem { id: string; desc: string; qty: number; price: number; }

export default function InvoicePage() {
  const [biz, setBiz] = useState({ name: "Your Business Name", address: "House 1, Road 1, Dhaka", phone: "01700-000000", email: "you@example.com" });
  const [customer, setCustomer] = useState({ name: "", address: "", phone: "" });
  const [items, setItems] = useState<LineItem[]>([{ id: "1", desc: "", qty: 1, price: 0 }]);
  const [vatRate, setVatRate] = useState(0);
  const [invoiceNo, setInvoiceNo] = useState(`INV-${Date.now().toString().slice(-6)}`);
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));

  const subtotal = useMemo(() => items.reduce((s, i) => s + i.qty * i.price, 0), [items]);
  const vat = subtotal * (vatRate / 100);
  const total = subtotal + vat;

  const addItem = () => setItems((p) => [...p, { id: Date.now().toString(), desc: "", qty: 1, price: 0 }]);
  const updateItem = (id: string, k: keyof LineItem, v: string | number) => setItems((p) => p.map((i) => i.id === id ? { ...i, [k]: k === "desc" ? v : Number(v) || 0 } : i));
  const removeItem = (id: string) => setItems((p) => p.length > 1 ? p.filter((i) => i.id !== id) : p);

  const save = () => {
    const invoices = storage.get<unknown[]>(STORAGE_KEYS.INVOICES, []) || [];
    storage.set(STORAGE_KEYS.INVOICES, [{ id: invoiceNo, date, customer, items, subtotal, vat, total, savedAt: new Date().toISOString() }, ...invoices]);
    alert("Invoice saved!");
  };

  return (
    <ModuleLayout
      title="Invoice Generator"
      description="Create professional BDT invoices. Print or save for your records."
      icon={FileSpreadsheet}
      breadcrumb={[{ label: "Home", href: "/" }, { label: "SME" }, { label: "Invoice" }]}
    >
      breadcrumb={[{ label: "Home", href: "/" }, { label: "SME" }, { label: "Invoice" }]}
    >
      <div className="space-y-4 no-print">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 p-4 bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-lg">
          <div>
            <h3 className="text-sm font-semibold mb-2">Your Business</h3>
            <div className="space-y-2">
              <Input placeholder="Business name" value={biz.name} onChange={(e) => setBiz({ ...biz, name: e.target.value })} />
              <Input placeholder="Address" value={biz.address} onChange={(e) => setBiz({ ...biz, address: e.target.value })} />
              <Input placeholder="Phone" value={biz.phone} onChange={(e) => setBiz({ ...biz, phone: e.target.value })} />
              <Input placeholder="Email" value={biz.email} onChange={(e) => setBiz({ ...biz, email: e.target.value })} />
            </div>
          </div>
          <div>
            <h3 className="text-sm font-semibold mb-2">Customer & Invoice</h3>
            <div className="space-y-2">
              <Input placeholder="Customer name" value={customer.name} onChange={(e) => setCustomer({ ...customer, name: e.target.value })} />
              <Input placeholder="Customer address" value={customer.address} onChange={(e) => setCustomer({ ...customer, address: e.target.value })} />
              <Input placeholder="Customer phone" value={customer.phone} onChange={(e) => setCustomer({ ...customer, phone: e.target.value })} />
              <div className="grid grid-cols-2 gap-2">
                <Input label="Invoice #" value={invoiceNo} onChange={(e) => setInvoiceNo(e.target.value)} />
                <Input label="Date" type="date" value={date} onChange={(e) => setDate(e.target.value)} />
              </div>
            </div>
          </div>
        </div>

        <div className="p-4 bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-lg">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-sm font-semibold">Line Items</h3>
            <Button size="sm" variant="outline" onClick={addItem}><Plus size={14} /> Add</Button>
          </div>
          <div className="space-y-2">
            {items.map((it) => (
              <div key={it.id} className="grid grid-cols-12 gap-2">
                <Input className="col-span-6" placeholder="Description" value={it.desc} onChange={(e) => updateItem(it.id, "desc", e.target.value)} />
                <Input className="col-span-2" type="number" placeholder="Qty" value={it.qty} onChange={(e) => updateItem(it.id, "qty", e.target.value)} />
                <Input className="col-span-3" type="number" placeholder="Price" value={it.price} onChange={(e) => updateItem(it.id, "price", e.target.value)} />
                <button onClick={() => removeItem(it.id)} className="col-span-1 text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-900/30 rounded flex items-center justify-center"><Trash2 size={14} /></button>
              </div>
            ))}
          </div>
          <div className="mt-3 flex items-center gap-2">
            <label className="text-xs font-medium">VAT %:</label>
            <input type="number" min="0" max="100" value={vatRate} onChange={(e) => setVatRate(Number(e.target.value) || 0)} className="w-20 px-2 py-1 text-sm border border-slate-300 dark:border-slate-700 rounded bg-white dark:bg-slate-900" />
          </div>
        </div>

        <div className="flex gap-2 justify-end">
          <Button variant="outline" onClick={save}><Save size={16} /> Save</Button>
          <Button onClick={() => window.print()}><Printer size={16} /> Print / PDF</Button>
        </div>
      </div>


          <Button onClick={() => window.print()}><Printer size={16} /> Print / PDF</Button>
        </div>
      </div>

      <div className="mt-6 p-6 lg:p-8 bg-white border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 print:shadow-none print:border-0 print:p-0" id="invoice-preview">
        <div className="flex items-start justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold">{biz.name}</h1>
            <p className="text-xs text-slate-600 whitespace-pre-line">{biz.address}</p>
            <p className="text-xs text-slate-600">{biz.phone} • {biz.email}</p>
          </div>
          <div className="text-right">
            <h2 className="text-3xl font-bold text-emerald-600">INVOICE</h2>
            <p className="text-xs text-slate-600 mt-1">#{invoiceNo}</p>
            <p className="text-xs text-slate-600">{new Date(date).toLocaleDateString("en-GB", { day: "2-digit", month: "long", year: "numeric" })}</p>
          </div>
        </div>

        <div className="mb-6 p-3 bg-slate-50 border border-slate-200 rounded">
          <p className="text-[10px] uppercase font-bold text-slate-500">Billed To</p>
          <p className="font-semibold text-sm">{customer.name || "Customer Name"}</p>
          <p className="text-xs text-slate-600 whitespace-pre-line">{customer.address}</p>
          {customer.phone && <p className="text-xs text-slate-600">{customer.phone}</p>}
        </div>

        <table className="w-full mb-4 text-sm border-collapse">
          <thead>
            <tr className="border-b-2 border-slate-300">
              <th className="text-left py-2">Description</th>
              <th className="text-right py-2 w-16">Qty</th>
              <th className="text-right py-2 w-24">Price</th>
              <th className="text-right py-2 w-28">Total</th>
            </tr>
          </thead>
          <tbody>
            {items.map((it) => (
              <tr key={it.id} className="border-b border-slate-200">
                <td className="py-2">{it.desc || "—"}</td>
                <td className="text-right py-2">{it.qty}</td>
                <td className="text-right py-2 font-mono">{formatBDT(it.price, false)}</td>
                <td className="text-right py-2 font-mono">{formatBDT(it.qty * it.price, false)}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="flex justify-end">
          <div className="w-64 space-y-1 text-sm">
            <div className="flex justify-between"><span>Subtotal:</span><span className="font-mono">{formatBDT(subtotal)}</span></div>
            {vatRate > 0 && <div className="flex justify-between"><span>VAT ({vatRate}%):</span><span className="font-mono">{formatBDT(vat)}</span></div>}
            <div className="flex justify-between border-t-2 border-slate-800 pt-2 text-lg font-bold">
              <span>Total:</span><span className="font-mono text-emerald-600">{formatBDT(total)}</span>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-4 border-t border-slate-200 text-center text-xs text-slate-500">
          Thank you for your business! Please pay within 7 days. For questions, contact {biz.phone}.
        </div>
      </div>
    </ModuleLayout>
  );
}