import type { Metadata } from "next";
import "./globals.css";
import Sidebar from "@/components/Sidebar";

export const metadata: Metadata = {
  title: "TradeLog India — Smart Trading Journal",
  description: "Track, analyze and learn from your intraday, F&O and mutual fund trades",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <body className="min-h-full flex bg-[#0a0e1a] text-slate-200">
        <Sidebar />
        <main className="flex-1 ml-64 min-h-screen overflow-y-auto">
          {children}
        </main>
      </body>
    </html>
  );
}
