import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "OTLearn — Master Operational Technology",
  description: "Platform belajar OT komprehensif: dari komponen dasar hingga OT Security practitioner.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className="h-full">
      <body className="min-h-full bg-slate-950 text-slate-100 antialiased">{children}</body>
    </html>
  );
}
