"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard, TrendingUp, BarChart2, PiggyBank,
  BookOpen, Brain, CircleDollarSign, BookMarked,
  Activity, Newspaper, Globe, GraduationCap
} from "lucide-react";

const nav = [
  { href: "/",               label: "Dashboard",       icon: LayoutDashboard, group: "main" },
  { href: "/markets",        label: "Live Markets",     icon: Activity,        group: "markets" },
  { href: "/global-markets", label: "Global Markets",   icon: Globe,           group: "markets" },
  { href: "/news",           label: "Market News",      icon: Newspaper,       group: "markets" },
  { href: "/intraday",       label: "Intraday",         icon: TrendingUp,      group: "trade" },
  { href: "/fno",            label: "F&O Trading",      icon: BarChart2,       group: "trade" },
  { href: "/mutual-funds",   label: "Mutual Funds",     icon: PiggyBank,       group: "trade" },
  { href: "/paper-trade",    label: "Paper Trade",      icon: CircleDollarSign,group: "practice" },
  { href: "/journal",        label: "Trade Journal",    icon: BookOpen,        group: "practice" },
  { href: "/ai-assistant",   label: "AI Assistant",     icon: Brain,           group: "tools" },
  { href: "/learn",          label: "Learn Trading",    icon: GraduationCap,   group: "tools" },
];

const groups: Record<string, string> = {
  main: "",
  markets: "MARKETS",
  trade: "TRADING",
  practice: "PRACTICE",
  tools: "TOOLS",
};

export default function Sidebar() {
  const pathname = usePathname();
  return (
    <aside className="fixed left-0 top-0 h-screen w-64 bg-[#0d1117] border-r border-[#1f2937] flex flex-col z-50">
      {/* Logo */}
      <div className="px-6 py-5 border-b border-[#1f2937]">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white font-bold text-sm">T</div>
          <div>
            <div className="font-bold text-white text-sm">TradeLog India</div>
            <div className="text-xs text-slate-500">Smart Trade Tracker</div>
          </div>
        </div>
      </div>

      {/* Market Status */}
      <div className="px-4 py-3 border-b border-[#1f2937]">
        <MarketStatus />
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-3 overflow-y-auto">
        {(() => {
          const rendered: React.ReactNode[] = [];
          let lastGroup = "";
          nav.forEach(({ href, label, icon: Icon, group }) => {
            if (group !== lastGroup && groups[group]) {
              rendered.push(
                <div key={`g-${group}`} className="text-xs font-bold text-slate-600 px-3 pt-3 pb-1 tracking-wider">
                  {groups[group]}
                </div>
              );
              lastGroup = group;
            }
            const active = pathname === href;
            rendered.push(
              <Link
                key={href}
                href={href}
                className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-all mb-0.5 ${
                  active ? "bg-blue-600 text-white" : "text-slate-400 hover:bg-[#1f2937] hover:text-white"
                }`}
              >
                <Icon size={16} />
                {label}
              </Link>
            );
          });
          return rendered;
        })()}
      </nav>

      {/* Footer */}
      <div className="px-4 py-3 border-t border-[#1f2937]">
        <div className="text-xs text-slate-600 text-center">
          Educational tool only · Not SEBI advice
        </div>
      </div>
    </aside>
  );
}

function MarketStatus() {
  const now = new Date();
  const ist = new Date(now.toLocaleString("en-US", { timeZone: "Asia/Kolkata" }));
  const h = ist.getHours(), m = ist.getMinutes();
  const day = ist.getDay();
  const isWeekday = day >= 1 && day <= 5;
  const isOpen = isWeekday && ((h === 9 && m >= 15) || (h >= 10 && h < 15) || (h === 15 && m <= 30));
  const isPreOpen = isWeekday && h === 9 && m >= 0 && m < 15;

  return (
    <div className="flex items-center gap-2">
      <div className={`w-2 h-2 rounded-full ${isOpen ? "bg-green-400 animate-pulse" : isPreOpen ? "bg-yellow-400" : "bg-red-500"}`} />
      <div>
        <div className={`text-xs font-semibold ${isOpen ? "text-green-400" : isPreOpen ? "text-yellow-400" : "text-red-400"}`}>
          {isOpen ? "Market Open" : isPreOpen ? "Pre-Open" : "Market Closed"}
        </div>
        <div className="text-xs text-slate-600">NSE · 9:15 AM – 3:30 PM IST</div>
      </div>
    </div>
  );
}
