"use client";
import { TrendingUp, TrendingDown, AlertCircle, BookOpen, BarChart2, PiggyBank, Brain, CircleDollarSign } from "lucide-react";
import Link from "next/link";

const indices = [
  { name: "NIFTY 50",     value: "24,198.85", change: "+0.43%", up: true },
  { name: "SENSEX",       value: "79,724.12", change: "+0.38%", up: true },
  { name: "BANK NIFTY",   value: "52,301.40", change: "-0.21%", up: false },
  { name: "NIFTY IT",     value: "38,120.55", change: "+1.12%", up: true },
  { name: "INDIA VIX",    value: "13.24",     change: "-2.10%", up: false },
  { name: "NIFTY MIDCAP", value: "53,410.30", change: "+0.67%", up: true },
];

const quickTips = [
  { color: "blue",   icon: "📊", title: "Intraday Rule #1", tip: "Never risk more than 1% of your capital on a single trade." },
  { color: "green",  icon: "📈", title: "F&O Tip",          tip: "Buy options when India VIX is below 15. High VIX = expensive premiums." },
  { color: "yellow", icon: "💰", title: "Mutual Fund Rule", tip: "SIP on the same date every month beats timing the market." },
  { color: "red",    icon: "⚠️",  title: "Risk Warning",    tip: "9 out of 10 F&O traders lose money. Always use stop-loss." },
];

const modules = [
  { href: "/intraday",     icon: TrendingUp,      label: "Intraday Trading", desc: "Stocks, charts, indicators",   color: "from-blue-600 to-blue-800" },
  { href: "/fno",          icon: BarChart2,        label: "F&O Trading",      desc: "Futures, Options, strategies", color: "from-purple-600 to-purple-800" },
  { href: "/mutual-funds", icon: PiggyBank,        label: "Mutual Funds",     desc: "SIP, NAV, fund selector",      color: "from-green-600 to-green-800" },
  { href: "/paper-trade",  icon: CircleDollarSign, label: "Paper Trading",    desc: "Practice without real money",  color: "from-yellow-600 to-yellow-800" },
  { href: "/journal",      icon: BookOpen,         label: "Trade Journal",    desc: "Log and analyze your trades",  color: "from-pink-600 to-pink-800" },
  { href: "/ai-assistant", icon: Brain,            label: "AI Assistant",     desc: "Ask trading questions",        color: "from-indigo-600 to-indigo-800" },
];

export default function Dashboard() {
  const now = new Date().toLocaleDateString("en-IN", {
    weekday: "long", year: "numeric", month: "long", day: "numeric", timeZone: "Asia/Kolkata"
  });
  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Welcome to TradeLog India</h1>
          <p className="text-slate-400 text-sm mt-1">{now} - IST</p>
        </div>
        <div className="card text-center px-4 py-2">
          <div className="text-xs text-slate-500">Mode</div>
          <div className="text-sm font-semibold text-blue-400">Learning Mode</div>
        </div>
      </div>

      <div className="flex items-start gap-3 bg-yellow-900/20 border border-yellow-700/40 rounded-xl px-4 py-3">
        <AlertCircle size={18} className="text-yellow-400 mt-0.5 shrink-0" />
        <p className="text-sm text-yellow-200">
          <strong>Educational Tool Only:</strong> This app helps you learn and track trading.
          It does NOT provide SEBI-regulated investment advice. Always do your own research before investing.
        </p>
      </div>

      <section>
        <h2 className="section-title">Market Overview (Sample Data)</h2>
        <div className="grid grid-cols-3 gap-3">
          {indices.map((idx) => (
            <div key={idx.name} className={"card " + (idx.up ? "card-green" : "card-red")}>
              <div className="text-xs text-slate-500 font-medium">{idx.name}</div>
              <div className="text-lg font-bold text-white mt-1">{idx.value}</div>
              <div className={"flex items-center gap-1 mt-1 text-sm font-semibold " + (idx.up ? "text-profit" : "text-loss")}>
                {idx.up ? <TrendingUp size={14}/> : <TrendingDown size={14}/>}
                {idx.change}
              </div>
            </div>
          ))}
        </div>
        <p className="text-xs text-slate-600 mt-2">
          Sample data shown. For live prices visit nseindia.com or use the TradingView chart in Intraday section.
        </p>
      </section>

      <section>
        <h2 className="section-title">Quick Access</h2>
        <div className="grid grid-cols-3 gap-3">
          {modules.map(({ href, icon: Icon, label, desc, color }) => (
            <Link key={href} href={href}>
              <div className={"bg-gradient-to-br " + color + " rounded-xl p-4 cursor-pointer hover:opacity-90 transition-opacity"}>
                <Icon size={24} className="text-white mb-2" />
                <div className="text-white font-bold text-sm">{label}</div>
                <div className="text-white/70 text-xs mt-0.5">{desc}</div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section>
        <h2 className="section-title">Today's Trading Rules</h2>
        <div className="grid grid-cols-2 gap-3">
          {quickTips.map((t, i) => (
            <div key={i} className={"card card-" + t.color}>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-xl">{t.icon}</span>
                <span className="text-sm font-bold text-white">{t.title}</span>
              </div>
              <p className="text-sm text-slate-300">{t.tip}</p>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="section-title">Your Learning Roadmap</h2>
        <div className="card space-y-4">
          {[
            { step:"1", title:"Open Zerodha Account",     desc:"Free demat at zerodha.com - takes 10 min with Aadhaar" },
            { step:"2", title:"Complete Zerodha Varsity", desc:"Free course at zerodha.com/varsity - Modules 1, 2, 3" },
            { step:"3", title:"Paper Trade 30 Days",      desc:"Use Paper Trading section - zero real money risk" },
            { step:"4", title:"Start Intraday Rs.5,000",  desc:"Only use money you can afford to lose completely" },
            { step:"5", title:"Learn F&O (Month 2-3)",    desc:"Only after you are profitable in paper trading" },
            { step:"6", title:"SIP in Nifty Index Fund",  desc:"Rs.500/month minimum - long term wealth building" },
          ].map((item) => (
            <div key={item.step} className="flex items-start gap-3">
              <div className="w-7 h-7 rounded-full bg-blue-600/20 border border-blue-600 flex items-center justify-center text-blue-400 text-xs font-bold shrink-0">
                {item.step}
              </div>
              <div>
                <div className="text-sm font-semibold text-white">{item.title}</div>
                <div className="text-xs text-slate-400">{item.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}