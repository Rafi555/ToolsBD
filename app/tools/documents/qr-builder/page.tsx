"use client";

import { useState } from "react";
import { QrCode, Download } from "lucide-react";
import ModuleLayout from "@/components/ModuleLayout";
import { QRCodeCanvas } from "qrcode.react";
import Input from "@/components/ui/Input";
import Select from "@/components/ui/Select";
import Button from "@/components/ui/Button";

type QrType = "url" | "text" | "wifi" | "contact" | "email";

export default function QrBuilderPage() {
  const [type, setType] = useState<QrType>("url");
  const [value, setValue] = useState("https://bdtools.example.com");
  const [fg, setFg] = useState("#000000");
  const [bg, setBg] = useState("#ffffff");
  const [size, setSize] = useState(256);

  const [ssid, setSsid] = useState("MyWiFi");
  const [password, setPassword] = useState("");
  const [encryption, setEncryption] = useState("WPA");

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");

  const buildPayload = (): string => {
    switch (type) {
      case "url": return value;
      case "text": return value;
      case "wifi": return `WIFI:T:${encryption};S:${ssid};P:${password};;`;
      case "contact": return `BEGIN:VCARD\nVERSION:3.0\nFN:${name}\nTEL:${phone}\nEMAIL:${email}\nEND:VCARD`;
      case "email": return `mailto:${value}`;
      default: return value;
    }
  };

  const payload = buildPayload();

  const download = () => {
    const canvas = document.querySelector("canvas") as HTMLCanvasElement;
    if (!canvas) return;
    const url = canvas.toDataURL("image/png");
    const a = document.createElement("a");
    a.href = url;
    a.download = `qr-${type}-${Date.now()}.png`;
    a.click();
  };

  return (
    <ModuleLayout
      title="QR Code Builder"
      description="Generate custom QR codes for URL, text, Wi-Fi, contact, and email."
      icon={QrCode}
      breadcrumb={[{ label: "Home", href: "/" }, { label: "Documents" }, { label: "QR Builder" }]}
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          <Select label="QR Type" value={type} onChange={(e) => setType(e.target.value as QrType)}>
            <option value="url">URL</option>
            <option value="text">Plain Text</option>
            <option value="wifi">Wi-Fi</option>
            <option value="contact">Contact (vCard)</option>
            <option value="email">Email</option>
          </Select>

          {type === "url" && <Input label="URL" value={value} onChange={(e) => setValue(e.target.value)} placeholder="https://example.com" />}
          {type === "text" && (
            <div>
              <label className="block text-xs font-medium mb-1.5">Text</label>
              <textarea value={value} onChange={(e) => setValue(e.target.value)} rows={4} className="w-full px-3 py-2 text-sm bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg outline-none focus:ring-2 focus:ring-emerald-500" placeholder="Enter any text…" />
            </div>
          )}
          {type === "wifi" && (
            <>
              <Input label="SSID" value={ssid} onChange={(e) => setSsid(e.target.value)} />
              <Input label="Password" value={password} onChange={(e) => setPassword(e.target.value)} type="password" />
              <Select label="Encryption" value={encryption} onChange={(e) => setEncryption(e.target.value)}>
                <option value="WPA">WPA/WPA2</option>
                <option value="WEP">WEP</option>
                <option value="nopass">No Password</option>
              </Select>
            </>
          )}
          {type === "contact" && (
            <>
              <Input label="Full Name" value={name} onChange={(e) => setName(e.target.value)} />
              <Input label="Phone" value={phone} onChange={(e) => setPhone(e.target.value)} />
              <Input label="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
            </>
          )}
          {type === "email" && <Input label="Email Address" type="email" value={value} onChange={(e) => setValue(e.target.value)} />}

          <div className="grid grid-cols-3 gap-2">
            <div>
              <label className="block text-xs font-medium mb-1">Foreground</label>
              <input type="color" value={fg} onChange={(e) => setFg(e.target.value)} className="w-full h-9 rounded cursor-pointer" />
            </div>
            <div>
              <label className="block text-xs font-medium mb-1">Background</label>
              <input type="color" value={bg} onChange={(e) => setBg(e.target.value)} className="w-full h-9 rounded cursor-pointer" />
            </div>
            <div>
              <label className="block text-xs font-medium mb-1">Size: {size}px</label>
              <input type="range" min="128" max="512" step="32" value={size} onChange={(e) => setSize(parseInt(e.target.value))} className="w-full mt-2 accent-emerald-600" />
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center justify-center space-y-4">
          <div className="p-6 bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-2xl">
            <QRCodeCanvas value={payload} size={size} fgColor={fg} bgColor={bg} level="H" includeMargin />
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 text-center max-w-xs break-all font-mono">
            {payload.length > 80 ? payload.substring(0, 80) + "…" : payload}
          </p>
          <Button onClick={download}>
            <Download size={16} /> Download QR Code
          </Button>
        </div>
      </div>
    </ModuleLayout>
  );
}
