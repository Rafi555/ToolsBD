import {
  LayoutDashboard,
  IdCard,
  Banknote,
  Ruler,
  Calculator,
  CreditCard,
  Receipt,
  Link2,
  Plane,
  Baby,
  FileText,
  FileImage,
  Minimize2,
  Crop,
  Camera,
  QrCode,
  Briefcase,
  FileCheck2,
  Mail,
  Newspaper,
  MessageSquare,
  TrendingUp,
  Package,
  Wallet,
  FileSpreadsheet,
  type LucideIcon,
} from "lucide-react";

export type ToolCategory = "civic" | "documents" | "career" | "sme";

export interface Tool {
  id: string;
  name: string;
  description: string;
  href: string;
  icon: LucideIcon;
  category: ToolCategory;
}

export interface Module {
  id: ToolCategory;
  name: string;
  description: string;
  color: string;
  bgColor: string;
  icon: LucideIcon;
  tools: Tool[];
}

export const HOME_TOOL: Tool = {
  id: "home",
  name: "Dashboard",
  description: "All modules at a glance.",
  href: "/",
  icon: LayoutDashboard,
  category: "civic",
};

export const MODULES: Module[] = [
  {
    id: "civic",
    name: "Civic & Financial",
    description: "NID, currency, tax, EMI, land, utility bills & government services.",
    color: "text-blue-600 dark:text-blue-400",
    bgColor: "bg-blue-50 dark:bg-blue-900/20",
    icon: Banknote,
    tools: [
      { id: "nid", name: "NID Verification", description: "Guide for National ID verification & services.", href: "/tools/civic/nid-verification", icon: IdCard, category: "civic" },
      { id: "currency", name: "BDT Currency Converter", description: "Convert Taka to USD, EUR, GBP, SAR & more.", href: "/tools/civic/currency-converter", icon: Banknote, category: "civic" },
      { id: "land", name: "Land Area Calculator", description: "Convert Decimal, Katha, Bigha, Acre & Sq Ft.", href: "/tools/civic/land-calculator", icon: Ruler, category: "civic" },
      { id: "tax", name: "Tax Calculator", description: "NBR income tax calculator for individuals.", href: "/tools/civic/tax-calculator", icon: Calculator, category: "civic" },
      { id: "emi", name: "EMI Planner", description: "Loan & installment planner with amortization.", href: "/tools/civic/emi-planner", icon: CreditCard, category: "civic" },
      { id: "utility", name: "Utility Bill Pay", description: "DESCO, DPDC, WASA, Titas, NESCO & PDB directory.", href: "/tools/civic/utility-bills", icon: Receipt, category: "civic" },
      { id: "govt", name: "Govt Service Links", description: "Centralized BD government portal directory.", href: "/tools/civic/govt-links", icon: Link2, category: "civic" },
      { id: "passport", name: "Passport Status", description: "E-Passport & MRP application tracker guide.", href: "/tools/civic/passport-status", icon: Plane, category: "civic" },
      { id: "birth", name: "Birth Certificate", description: "Online birth & death registration guide.", href: "/tools/civic/birth-certificate", icon: Baby, category: "civic" },
    ],
  },

  {
    id: "documents",
    name: "Documents & Images",
    description: "PDF & image tools — all processing happens in your browser.",
    color: "text-purple-600 dark:text-purple-400",
    bgColor: "bg-purple-50 dark:bg-purple-900/20",
    icon: FileText,
    tools: [
      { id: "img-pdf", name: "Image to PDF", description: "Merge multiple images into a single PDF.", href: "/tools/documents/image-to-pdf", icon: FileText, category: "documents" },
      { id: "pdf-img", name: "PDF to Image", description: "Extract PDF pages as PNG/JPG images.", href: "/tools/documents/pdf-to-image", icon: FileImage, category: "documents" },
      { id: "compress", name: "Image Compressor", description: "Reduce image file size without quality loss.", href: "/tools/documents/image-compressor", icon: Minimize2, category: "documents" },
      { id: "crop", name: "Image Cropper", description: "Crop images to standard document dimensions.", href: "/tools/documents/image-cropper", icon: Crop, category: "documents" },
      { id: "passport-photo", name: "Passport Photo", description: "Generate BD passport/visa size photos.", href: "/tools/documents/passport-photo", icon: Camera, category: "documents" },
      { id: "qr", name: "QR Code Builder", description: "QR for URL, text, Wi-Fi, contact & email.", href: "/tools/documents/qr-builder", icon: QrCode, category: "documents" },
    ],
  },

  {
    id: "career",
    name: "Career & Professional",
    description: "Build your CV, check ATS score, and find jobs in Bangladesh.",
    color: "text-amber-600 dark:text-amber-400",
    bgColor: "bg-amber-50 dark:bg-amber-900/20",
    icon: Briefcase,
    tools: [
      { id: "cv-builder", name: "ATS CV Builder", description: "Build an ATS-optimized resume with live preview.", href: "/tools/career/cv-builder", icon: FileText, category: "career" },
      { id: "cv-check", name: "ATS CV Checker", description: "Score your CV against a job description.", href: "/tools/career/cv-checker", icon: FileCheck2, category: "career" },
      { id: "cover", name: "Cover Letter", description: "Generate a tailored cover letter in seconds.", href: "/tools/career/cover-letter", icon: Mail, category: "career" },
      { id: "jobs", name: "Job Circulars", description: "Aggregated BD job sources (Govt, Corp, NGO, Remote).", href: "/tools/career/job-circulars", icon: Newspaper, category: "career" },
      { id: "outreach", name: "Outreach Messages", description: "Cold emails, LinkedIn, interview follow-ups.", href: "/tools/career/outreach-messages", icon: MessageSquare, category: "career" },
    ],
  },

  {
    id: "sme",
    name: "SME & Business",
    description: "Accounting, inventory, dues, and invoices for small businesses.",
    color: "text-emerald-600 dark:text-emerald-400",
    bgColor: "bg-emerald-50 dark:bg-emerald-900/20",
    icon: TrendingUp,
    tools: [
      { id: "accounting", name: "Accounting & P&L", description: "Track income, expenses & view profit/loss.", href: "/tools/sme/accounting", icon: TrendingUp, category: "sme" },
      { id: "inventory", name: "Inventory Tracker", description: "Manage stock with low-stock alerts.", href: "/tools/sme/inventory", icon: Package, category: "sme" },
      { id: "dues", name: "Due Tracker (বাকি)", description: "Customer dues & vendor payables ledger.", href: "/tools/sme/due-tracker", icon: Wallet, category: "sme" },
      { id: "invoice", name: "Invoice Generator", description: "Professional invoices with BDT formatting.", href: "/tools/sme/invoice-generator", icon: FileSpreadsheet, category: "sme" },
    ],
  },
];

export const ALL_TOOLS: Tool[] = MODULES.flatMap((m) => m.tools);

