import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Afet Simülatörü - Tatbikat Eğitimi",
  description:
    "İnteraktif afet tatbikat simülatörü. Deprem, yangın, sel ve heyelan senaryolarında hayatta kalma becerilerinizi test edin.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="tr">
      <body className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
        {children}
      </body>
    </html>
  );
}
