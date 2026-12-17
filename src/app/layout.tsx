import type { Metadata } from "next";
import { Heebo } from "next/font/google";
import "./globals.css";
import { ComplianceWidgets } from "@/components/ComplianceWidgets";

const heebo = Heebo({
  subsets: ["hebrew", "latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-heebo",
});

export const metadata: Metadata = {
  title: "ComeBack | מועדוני לקוחות דיגיטליים ל-Apple ו-Google Wallet",
  description:
    "פלטפורמת SaaS לעסקים להקמת כרטיס מועדון דיגיטלי ב-Apple Wallet וב-Google Wallet תוך דקות — בלי אפליקציה ובלי חיבור לקופה.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="he" dir="rtl" className={`${heebo.variable} scroll-smooth`}>
      <body className="min-h-screen bg-[#0B0D12] text-slate-100 font-sans antialiased selection:bg-amber-400/30 selection:text-amber-200">
        {children}
        <ComplianceWidgets />
      </body>
    </html>
  );
}
