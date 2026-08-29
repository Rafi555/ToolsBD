"use client";

import { useState, useEffect } from "react";
import { FileText, Download, Plus, Trash2, Save } from "lucide-react";
import ModuleLayout from "@/components/ModuleLayout";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import { storage, STORAGE_KEYS } from "@/lib/storage";

interface Experience { id: string; role: string; company: string; duration: string; description: string; }
interface Education { id: string; degree: string; school: string; year: string; }

const EMPTY = {
  name: "",
  title: "",
  email: "",
  phone: "",
  location: "",
  summary: "",
  skills: "",
  experience: [] as Experience[],
  education: [] as Education[],
};

export default function CvBuilderPage() {
  const [data, setData] = useState(EMPTY);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const cached = storage.get(STORAGE_KEYS.CV_DRAFT, EMPTY);
    setData(cached as typeof EMPTY);
  }, []);

  const update = (k: keyof typeof EMPTY, v: string) => setData((p) => ({ ...p, [k]: v }));

  const save = () => {
    storage.set(STORAGE_KEYS.CV_DRAFT, data);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const addExperience = () => setData((p) => ({ ...p, experience: [...p.experience, { id: Date.now().toString(), role: "", company: "", duration: "", description: "" }] }));
  const updateExperience = (id: string, k: keyof Experience, v: string) => setData((p) => ({ ...p, experience: p.experience.map(e => e.id === id ? { ...e, [k]: v } : e) }));
  const removeExperience = (id: string) => setData((p) => ({ ...p, experience: p.experience.filter(e => e.id !== id) }));

  const addEducation = () => setData((p) => ({ ...p, education: [...p.education, { id: Date.now().toString(), degree: "", school: "", year: "" }] }));
  const updateEducation = (id: string, k: keyof Education, v: string) => setData((p) => ({ ...p, education: p.education.map(e => e.id === id ? { ...e, [k]: v } : e) }));
  const removeEducation = (id: string) => setData((p) => ({ ...p, education: p.education.filter(e => e.id !== id) }));

  const printCV = () => window.print();

  return (
    <ModuleLayout
      title="ATS CV Builder"
      description="Build an ATS-optimized resume with live preview. Auto-saves locally."
      icon={FileText}
      breadcrumb={[{ label: "Home", href: "/" }, { label: "Career" }, { label: "CV Builder" }]}
      breadcrumb={[{ label: "Home", href: "/" }, { label: "Career" }, { label: "CV Builder" }]}
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4 no-print">
          <div className="grid grid-cols-2 gap-3">
            <Input label="Full Name" value={data.name} onChange={(e) => update("name", e.target.value)} />
            <Input label="Job Title" value={data.title} onChange={(e) => update("title", e.target.value)} />
            <Input label="Email" value={data.email} onChange={(e) => update("email", e.target.value)} />
            <Input label="Phone" value={data.phone} onChange={(e) => update("phone", e.target.value)} />
            <Input label="Location" value={data.location} onChange={(e) => update("location", e.target.value)} />
          </div>

          <div>
            <label className="block text-xs font-medium mb-1.5">Professional Summary</label>
            <textarea value={data.summary} onChange={(e) => update("summary", e.target.value)} rows={3} className="w-full px-3 py-2 text-sm bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg outline-none focus:ring-2 focus:ring-emerald-500" />
          </div>

          <div>
            <label className="block text-xs font-medium mb-1.5">Skills (comma-separated)</label>
            <Input value={data.skills} onChange={(e) => update("skills", e.target.value)} placeholder="JavaScript, React, Node.js" />
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-semibold">Work Experience</h3>
              <Button size="sm" variant="outline" onClick={addExperience}><Plus size={14} /> Add</Button>
            </div>
            {data.experience.map((e) => (
              <div key={e.id} className="p-3 mb-2 border border-slate-200 dark:border-slate-700 rounded-lg space-y-2">
                <div className="grid grid-cols-2 gap-2">
                  <Input placeholder="Role" value={e.role} onChange={(ev) => updateExperience(e.id, "role", ev.target.value)} />
                  <Input placeholder="Company" value={e.company} onChange={(ev) => updateExperience(e.id, "company", ev.target.value)} />
                </div>
                <Input placeholder="Duration" value={e.duration} onChange={(ev) => updateExperience(e.id, "duration", ev.target.value)} />
                <textarea placeholder="Description" value={e.description} onChange={(ev) => updateExperience(e.id, "description", ev.target.value)} rows={2} className="w-full px-3 py-2 text-xs bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg outline-none" />
                <button onClick={() => removeExperience(e.id)} className="text-rose-500 text-xs flex items-center gap-1"><Trash2 size={12} /> Remove</button>
              </div>
            ))}
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-semibold">Education</h3>
              <Button size="sm" variant="outline" onClick={addEducation}><Plus size={14} /> Add</Button>
            </div>
            {data.education.map((e) => (
              <div key={e.id} className="p-3 mb-2 border border-slate-200 dark:border-slate-700 rounded-lg space-y-2">
                <div className="grid grid-cols-2 gap-2">
                  <Input placeholder="Degree" value={e.degree} onChange={(ev) => updateEducation(e.id, "degree", ev.target.value)} />
                  <Input placeholder="Institution" value={e.school} onChange={(ev) => updateEducation(e.id, "school", ev.target.value)} />
                </div>
                <Input placeholder="Year" value={e.year} onChange={(ev) => updateEducation(e.id, "year", ev.target.value)} />
                <button onClick={() => removeEducation(e.id)} className="text-rose-500 text-xs flex items-center gap-1"><Trash2 size={12} /> Remove</button>
              </div>
            ))}
          </div>

          <div className="flex gap-2">
            <Button onClick={save} variant="outline"><Save size={16} /> {saved ? "Saved!" : "Save Draft"}</Button>
            <Button onClick={printCV}><Download size={16} /> Print / PDF</Button>
          </div>
        </div>
    >

            <Button onClick={printCV}><Download size={16} /> Print / PDF</Button>
          </div>
        </div>

        <div className="bg-white border border-slate-200 dark:border-slate-700 rounded-lg p-6 lg:p-8 text-slate-900 print:shadow-none print:border-0" id="cv-preview">
          <h1 className="text-2xl font-bold text-slate-900">{data.name || "Your Name"}</h1>
          <p className="text-sm text-slate-600">{data.title || "Job Title"}</p>
          <div className="text-xs text-slate-500 mt-1 flex flex-wrap gap-2">
            {data.email && <span>{data.email}</span>}
            {data.phone && <span>• {data.phone}</span>}
            {data.location && <span>• {data.location}</span>}
          </div>

          {data.summary && (
            <div className="mt-4">
              <h2 className="text-sm font-bold uppercase tracking-wide border-b border-slate-300 pb-1 mb-2">Summary</h2>
              <p className="text-xs leading-relaxed">{data.summary}</p>
            </div>
          )}

          {data.skills && (
            <div className="mt-4">
              <h2 className="text-sm font-bold uppercase tracking-wide border-b border-slate-300 pb-1 mb-2">Skills</h2>
              <p className="text-xs">{data.skills}</p>
            </div>
          )}

          {data.experience.length > 0 && (
            <div className="mt-4">
              <h2 className="text-sm font-bold uppercase tracking-wide border-b border-slate-300 pb-1 mb-2">Experience</h2>
              {data.experience.map((e) => (
                <div key={e.id} className="mb-3">
                  <div className="flex justify-between text-xs">
                    <strong>{e.role || "Role"} — {e.company || "Company"}</strong>
                    <span className="text-slate-500">{e.duration}</span>
                  </div>
                  <p className="text-xs mt-1 whitespace-pre-line">{e.description}</p>
                </div>
              ))}
            </div>
          )}

          {data.education.length > 0 && (
            <div className="mt-4">
              <h2 className="text-sm font-bold uppercase tracking-wide border-b border-slate-300 pb-1 mb-2">Education</h2>
              {data.education.map((e) => (
                <div key={e.id} className="mb-2 text-xs flex justify-between">
                  <strong>{e.degree || "Degree"} — {e.school || "School"}</strong>
                  <span className="text-slate-500">{e.year}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </ModuleLayout>
  );
}