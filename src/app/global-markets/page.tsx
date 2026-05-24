"use client";
import { useEffect, useState, useCallback } from "react";
import { TrendingUp, TrendingDown, RefreshCw, Globe } from "lucide-react";

type Quote = { symbol: string; name: string; price: number; change: number; changePct: number; type: string };

const SECTIONS = [
  { key: "global",    label: "🌍 Global Indices" },
  { key: "commodity", label: "🪙 Commodities" },
  { key: "forex",     label: "💱 Forex (USD/INR)" },
  { key: "crypto",    label: "₿ Crypto" },
];

function QuoteRow({ q }: { q: Quote }) {
  const up = q.changePct >= 0;
  return (
    <div className="flex items-center justify-between py-2.5 border-b border-[#1f2937] last:border-0 hover:bg-[#1f2937]/30 px-2 rounded">
      <div className="text-sm font-semibold text-white">{q.name}</div>
      <div className="text-right">
        <div className="text-sm font-bold text-white">
          {q.price?.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
        </div>
        <div className={`flex items-center justify-end gap-0.5 text-xs font-semibold ${up ? "text-profit" : "text-loss"}`}>
          {up ? <TrendingUp size={10} /> : <TrendingDown size={10} />}
          {up ? "+" : ""}{q.changePct?.toFixed(2)}%
        </div>
      </div>
    </div>
  );
}

function LoadingRows() {
  return (
    <>{Array(3).fill(null).map((_, i) => (
      <div key={i} className="flex justify-between py-2.5 px-2">
        <div className="h-4 bg-[#374151] animate-pulse rounded w-24" />
        <div className="h-4 bg-[#374151] animate-pulse rounded w-16" />
      </div>
    ))}</>
  );
}

export default function GlobalMarketsPage() {
  const [data, setData] = useState<Quote[]>([]);
  const [loading, setLoading] = useState(true);
  const [lastUpdated, setLastUpdated] = useState("");

  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/market?type=global");
      setData(await res.json());
      setLastUpdated(new Date().toLocaleTimeString("en-IN", { timeZone: "Asia/Kolkata" }));
    } catch { /* silent */ }
    setLoading(false);
  }, []);

  useEffect(() => {
    fetchData();
    const interval = setInterval(fetchData, 60000);
    return () => clearInterval(interval);
  }, [fetchData]);

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-2">
            <Globe size={22} /> Global Markets
          </h1>
          <p className="text-slate-400 text-sm mt-1">
            {loading ? "Fetching live data..." : `Last updated: ${lastUpdated} IST · Auto-refreshes every 60s`}
          </p>
        </div>
        <button onClick={fetchData} className="btn-primary flex items-center gap-2" disabled={loading}>
          <RefreshCw size={14} className={loading ? "animate-spin" : ""} /> Refresh
        </button>
      </div>

      {/* Why Global Markets Matter */}
      <div className="card card-blue text-sm text-slate-300 space-y-1">
        <p className="font-semibold text-blue-400 mb-1">Why global markets matter for Indian traders?</p>
        <p>🔴 US markets fall overnight → Nifty likely opens gap-down next morning</p>
        <p>🟢 US markets rise → Nifty likely opens gap-up</p>
        <p>🛢️ Crude oil rises → Rupee weakens, aviation/paint stocks fall</p>
        <p>🥇 Gold rises → Uncertainty in markets, defensive trading recommended</p>
        <p>💵 USD/INR rises (Rupee weakens) → IT companies benefit (they earn in USD)</p>
      </div>

      {/* Sections */}
      <div className="grid grid-cols-2 gap-4">
        {SECTIONS.map(({ key, label }) => {
          const items = data.filter(d => d.type === key);
          return (
            <div key={key} className="card">
              <h2 className="text-sm font-bold text-white mb-3">{label}</h2>
              {loading && items.length === 0 ? <LoadingRows /> : items.map(q => <QuoteRow key={q.symbol} q={q} />)}
            </div>
          );
        })}
      </div>

      {/* Market Impact Table */}
      <section>
        <h2 className="section-title">Global Event → India Impact (Quick Reference)</h2>
        <div className="card overflow-hidden p-0">
          <table className="w-full text-sm">
            <thead className="bg-[#1f2937]">
              <tr>
                <th className="text-left px-4 py-3 text-slate-400 font-medium">Global Event</th>
                <th className="text-left px-4 py-3 text-slate-400 font-medium">Impact on Nifty</th>
                <th className="text-left px-4 py-3 text-slate-400 font-medium">Sectors Affected</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["US Fed raises interest rates",    "Negative — FIIs withdraw from India", "Banking, Real Estate ↓"],
                ["US Fed cuts interest rates",      "Positive — FIIs invest in India",     "All sectors ↑, Smallcap most"],
                ["Crude oil price rises >$90",      "Negative for India (we import oil)",  "Aviation, Paint, Tyres ↓; ONGC ↑"],
                ["Crude oil price falls <$70",      "Positive for India",                   "Aviation, Paint, Logistics ↑"],
                ["USD/INR above 86",                "Rupee weak — mixed signals",           "IT (revenue in USD) ↑; Importers ↓"],
                ["Gold above $2500",                "Risk-off sentiment globally",          "Markets volatile, traders cautious"],
                ["China markets crash",             "Some FII flows to India (safe haven)", "Nifty may benefit short-term"],
                ["US CPI inflation high",           "Fed may hike rates — negative",        "Rate sensitive sectors ↓"],
              ].map(([event, impact, sectors], i) => (
                <tr key={i} className="border-t border-[#1f2937] hover:bg-[#1f2937]/30">
                  <td className="px-4 py-3 text-white text-xs">{event}</td>
                  <td className="px-4 py-3 text-xs text-slate-300">{impact}</td>
                  <td className="px-4 py-3 text-xs text-blue-400">{sectors}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
