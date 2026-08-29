import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { AppShell } from "@/components/AppShell";

export const metadata: Metadata = {
  title: "BD Tools — Multi-Tool App for Bangladesh",
  description:
    "A comprehensive multi-tool web application for Bangladeshi users: NID, currency, tax, EMI, land, PDF, image, CV builder, job search, accounting, and more.",
  keywords: ["Bangladesh", "BDT", "NID", "tax", "EMI", "CV", "SME", "tools"],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider>
          <AppShell>{children}</AppShell>
        </ThemeProvider>
      </body>
    </html>
  );
}
