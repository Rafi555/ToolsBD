# 🇧🇩 BD Tools — Multi-Tool Web App for Bangladesh

A comprehensive, privacy-first, multi-tool web application tailored specifically for **Bangladeshi users**. Features 23+ utility modules across Civic Services, Document Tools, Career Resources, and SME Business Management.

> ✅ 100% client-side processing · ✅ No sign-up · ✅ Dark/Light mode · ✅ Mobile responsive

---

## ✨ Modules Overview

### 🏛️ Civic, Financial & Government Services (9 tools)
- **NID Verification Guide** — Step-by-step National ID process + FAQ
- **BDT Currency Converter** — Taka vs 16 global currencies (USD, EUR, GBP, SAR, AED, INR, …)
- **Land Area Calculator** — Decimal / Katha / Bigha / Acre / Sq Ft conversions
- **Tax Calculator** — NBR FY 2024-25 income tax slabs (Male / Female / Senior)
- **EMI Planner** — Loan calculator with full amortization schedule
- **Utility Bill Pay Directory** — DESCO, DPDC, WASA, Titas Gas, NESCO, PDB
- **Govt Service Links** — 25+ categorized BD government portals
- **Passport Status Guide** — E-Passport / MRP tracking workflow
- **Birth Certificate Guide** — BRIS online registration walkthrough

### 📄 Document & Image Utilities (6 tools — all client-side)
- **Image → PDF** — Merge multiple images into a single PDF
- **PDF → Image** — Extract PDF pages as PNG/JPG
- **Image Compressor** — Reduce file size without quality loss
- **Image Cropper** — A4, ID, passport, square aspect ratios
- **Passport Photo Generator** — BD passport / visa dimensions (45×35mm, 600×600, etc.)
- **QR Code Builder** — URL, text, Wi-Fi, vCard, email QR codes

### 💼 Career & Professional Tools (5 tools)
- **ATS CV Builder** — Multi-section resume with live preview, localStorage autosave, print/PDF
- **ATS CV Checker** — Match score against job descriptions + missing keywords
- **Cover Letter Assistant** — Tailored cover letters in 3 tones
- **Job Circulars Aggregator** — Govt, Corporate, NGO, Bank, Remote, International sources
- **Outreach Messages** — Cold email, LinkedIn, interview thank-you, follow-up templates

### 🏪 SME & Business Tools (4 tools)
- **Accounting & P&L** — Income/expense ledger with charts (Recharts) + CSV export
- **Inventory Tracker** — Stock management with low-stock alerts
- **Due Tracker (বাকি/দেনা)** — Customer/vendor ledger with partial payment support
- **Invoice Generator** — Professional BDT invoices with print-to-PDF

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS 3 |
| Icons | Lucide React |
| PDF | jspdf, pdf-lib, pdfjs-dist |
| Images | browser-image-compression, react-image-crop |
| QR | qrcode.react |
| Charts | Recharts |
| Forms | Native React (lightweight) |
| Persistence | localStorage |

---

## 🚀 Getting Started

### Prerequisites
- **Node.js** ≥ 18
- **npm** / **pnpm** / **yarn**

### Installation

```bash
cd bd-tools
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### Production Build

```bash
npm run build
npm start
```

---

## 📁 Project Structure

```
bd-tools/
├── app/                    # Next.js app router
│   ├── layout.tsx          # Root layout + ThemeProvider
│   ├── page.tsx            # Dashboard home
│   ├── globals.css         # Tailwind + custom CSS
│   └── tools/              # All 23 tool pages
│       ├── civic/          # 9 civic tools
│       ├── documents/      # 6 document tools
│       ├── career/         # 5 career tools
│       └── sme/            # 4 SME tools
├── components/             # Reusable UI
│   ├── Sidebar.tsx
│   ├── Header.tsx
│   ├── AppShell.tsx
│   ├── ModuleLayout.tsx
│   ├── ToolCard.tsx
│   ├── EmptyState.tsx
│   ├── ThemeProvider.tsx
│   └── ui/                 # Button, Input, Card, Select
├── lib/                    # Data & utilities
│   ├── bdt-rates.ts
│   ├── tax-brackets.ts
│   ├── land-units.ts
│   ├── utility-providers.ts
│   ├── govt-portals.ts
│   ├── job-sources.ts
│   ├── navigation.ts
│   ├── format.ts
│   ├── storage.ts
│   └── utils.ts
├── package.json
├── tailwind.config.ts
├── next.config.js
└── tsconfig.json
```

---

## 🎨 Design System

- **Brand color:** Emerald (BD green) — `emerald-600`
- **Module colors:** Blue (Civic), Purple (Documents), Amber (Career), Emerald (SME)
- **Typography:** Inter (system fallback)
- **Dark mode:** class-based, default-respects system preference
- **Currency:** Bangladeshi Taka (৳) with lakh-crore formatting
- **Date format:** DD MMM YYYY (e.g., 29 Aug 2026)

---

## 🔒 Privacy

- All PDF/Image tools run **100% in the browser** — no upload to any server
- CV drafts, accounting entries, inventory, dues, and invoices are stored in **localStorage** only
- No tracking, no analytics, no cookies

---

## ⚠️ Disclaimers

- Tax, currency, and EMI calculations are for **reference only**. Always verify with official sources.
- NBR tax slabs are based on **FY 2024-25** published rates.
- Exchange rates are static reference values — update `lib/bdt-rates.ts` periodically or integrate a live API.

---

## 🤝 Contributing

PRs welcome! Please:
1. Keep all processing client-side
2. Maintain Bangladeshi context (BDT, NBR, local terminology)
3. Add tools to the appropriate `MODULES` array in `lib/navigation.ts`

---

## 📜 License

MIT — free to use, modify, and distribute.

---

**Built with ❤️ for the people of Bangladesh.**
"# ToolsBD" 
