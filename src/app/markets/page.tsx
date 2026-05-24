"use client";
import { useEffect, useState, useCallback } from "react";
import { TrendingUp, TrendingDown, RefreshCw, Search } from "lucide-react";

type Quote = { symbol: string; name: string; price: number; change: number; changePct: number; high: number; low: number; volume: number; open: number; prevClose: number; type?: string };

function PctBadge({ v }: { v: number }) {
  const up = v >= 0;
  return (
    <span className={`flex items-center gap-0.5 text-xs font-bold ${up ? "text-profit" : "text-loss"}`}>
      {up ? <TrendingUp size={11} /> : <TrendingDown size={11} />}
      {up ? "+" : ""}{v.toFixed(2)}%
    </span>
  );
}

function QuoteCard({ q }: { q: Quote }) {
  const up = q.changePct >= 0;
  return (
    <div className={`card ${up ? "card-green" : "card-red"}`}>
      <div className="flex justify-between items-start">
        <div>
          <div className="text-xs text-slate-500 font-medium">{q.name}</div>
          <div className="text-xl font-bold text-white mt-0.5">
            {q.price?.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </div>
          <div className={`text-xs font-semibold mt-0.5 ${up ? "text-profit" : "text-loss"}`}>
            {up ? "+" : ""}{q.change?.toFixed(2)}
          </div>
        </div>
        <PctBadge v={q.changePct} />
      </div>
      <div className="mt-2 grid grid-cols-2 gap-x-4 text-xs text-slate-500">
        <span>H: <span className="text-slate-300">{q.high?.toFixed(2)}</span></span>
        <span>L: <span className="text-slate-300">{q.low?.toFixed(2)}</span></span>
        <span>O: <span className="text-slate-300">{q.open?.toFixed(2)}</span></span>
        <span>PC: <span className="text-slate-300">{q.prevClose?.toFixed(2)}</span></span>
      </div>
    </div>
  );
}

export default function MarketsPage() {
  const [indices, setIndices] = useState<Quote[]>([]);
  const [stocks, setStocks] = useState<{ gainers: Quote[]; losers: Quote[]; all: Quote[] }>({ gainers: [], losers: [], all: [] });
  const [loading, setLoading] = useState(true);
  const [lastUpdated, setLastUpdated] = useState("");
  const [search, setSearch] = useState("");
  const [searchResults, setSearchResults] = useState<any[]>([]);
  const [searchQuote, setSearchQuote] = useState<Quote | null>(null);
  const [activeTab, setActiveTab] = useState<"gainers" | "losers" | "all">("gainers");

  const fetchAll = useCallback(async () => {
    setLoading(true);
    try {
      const [idxRes, stockRes] = await Promise.all([
        fetch("/api/market?type=indices"),
        fetch("/api/market?type=stocks"),
      ]);
      setIndices(await idxRes.json());
      setStocks(await stockRes.json());
      setLastUpdated(new Date().toLocaleTimeString("en-IN", { timeZone: "Asia/Kolkata" }));
    } catch { /* silent */ }
    setLoading(false);
  }, []);

  useEffect(() => {
    fetchAll();
    const interval = setInterval(fetchAll, 60000); // refresh every 60s
    return () => clearInterval(interval);
  }, [fetchAll]);

  async function doSearch(q: string) {
    setSearch(q);
    if (q.length < 2) { setSearchResults([]); return; }
    try {
      const res = await fetch(`/api/market?type=search&q=${encodeURIComponent(q)}`);
      setSearchResults(await res.json());
    } catch { setSearchResults([]); }
  }

  async function loadQuote(symbol: string) {
    setSearchResults([]);
    setSearch(symbol);
    try {
      const res = await fetch(`/api/market?type=quote&symbol=${symbol}`);
      const data = await res.json();
      setSearchQuote({ ...data, name: symbol });
    } catch { /* silent */ }
  }

  const displayList = activeTab === "gainers" ? stocks.gainers : activeTab === "losers" ? stocks.losers : stocks.all;

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Live Markets</h1>
          <p className="text-slate-400 text-sm mt-1">
            {loading ? "Fetching live data..." : `Last updated: ${lastUpdated} IST`}
          </p>
        </div>
        <button onClick={fetchAll} className="btn-primary flex items-center gap-2" disabled={loading}>
          <RefreshCw size={14} className={loading ? "animate-spin" : ""} /> Refresh
        </button>
      </div>

      {/* Indian Indices */}
      <section>
        <h2 className="section-title">Indian Indices (Live)</h2>
        {loading && indices.length === 0 ? (
          <div className="grid grid-cols-3 gap-3">{[...Array(6)].map((_, i) => <div key={i} className="card h-24 animate-pulse bg-[#1f2937]" />)}</div>
        ) : (
          <div className="grid grid-cols-3 gap-3">
            {indices.map((q) => <QuoteCard key={q.symbol} q={q} />)}
          </div>
        )}
      </section>

      {/* Stock Search */}
      <section>
        <h2 className="section-title">Search Any Stock / Index</h2>
        <div className="relative">
          <div className="flex gap-2">
            <div className="relative flex-1">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
              <input
                className="input-field pl-8"
                placeholder="Search stock... e.g. Reliance, TCS, Infosys"
                value={search}
                onChange={e => doSearch(e.target.value)}
              />
            </div>
          </div>
          {searchResults.length > 0 && (
            <div className="absolute z-20 w-full mt-1 bg-[#1f2937] border border-[#374151] rounded-xl overflow-hidden shadow-xl">
              {searchResults.map((r: any) => (
                <button
                  key={r.symbol}
                  className="w-full text-left px-4 py-2.5 hover:bg-[#374151] flex items-center justify-between"
                  onClick={() => loadQuote(r.symbol)}
                >
                  <div>
                    <div className="text-sm font-semibold text-white">{r.symbol}</div>
                    <div className="text-xs text-slate-400">{r.shortname ?? r.longname}</div>
                  </div>
                  <div className="text-xs text-slate-500">{r.exchange}</div>
                </button>
              ))}
            </div>
          )}
        </div>
        {searchQuote && (
          <div className="mt-3">
            <QuoteCard q={searchQuote} />
          </div>
        )}
      </section>

      {/* Top Gainers / Losers */}
      <section>
        <div className="flex items-center justify-between mb-3">
          <h2 className="section-title mb-0">Nifty 50 Stocks</h2>
          <div className="flex gap-1 bg-[#1f2937] rounded-lg p-1">
            {(["gainers", "losers", "all"] as const).map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-3 py-1 rounded-md text-xs font-semibold capitalize transition-colors ${activeTab === tab ? "bg-blue-600 text-white" : "text-slate-400 hover:text-white"}`}
              >
                {tab === "gainers" ? "Top Gainers" : tab === "losers" ? "Top Losers" : "All Stocks"}
              </button>
            ))}
          </div>
        </div>
        <div className="card overflow-hidden p-0">
          <table className="w-full text-sm">
            <thead className="bg-[#1f2937]">
              <tr>
                <th className="text-left px-4 py-3 text-slate-400 font-medium">Stock</th>
                <th className="text-right px-4 py-3 text-slate-400 font-medium">Price</th>
                <th className="text-right px-4 py-3 text-slate-400 font-medium">Change</th>
                <th className="text-right px-4 py-3 text-slate-400 font-medium">High</th>
                <th className="text-right px-4 py-3 text-slate-400 font-medium">Low</th>
                <th className="text-right px-4 py-3 text-slate-400 font-medium">Volume</th>
              </tr>
            </thead>
            <tbody>
              {(loading && displayList.length === 0 ? Array(5).fill(null) : displayList).map((q: Quote | null, i: number) =>
                q ? (
                  <tr key={q.symbol} className="border-t border-[#1f2937] hover:bg-[#1f2937]/40 cursor-pointer" onClick={() => loadQuote(q.symbol)}>
                    <td className="px-4 py-2.5 font-semibold text-white">{q.name ?? q.symbol.replace(".NS","")}</td>
                    <td className="px-4 py-2.5 text-right text-white">₹{q.price?.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td>
                    <td className="px-4 py-2.5 text-right"><PctBadge v={q.changePct} /></td>
                    <td className="px-4 py-2.5 text-right text-slate-400">₹{q.high?.toFixed(2)}</td>
                    <td className="px-4 py-2.5 text-right text-slate-400">₹{q.low?.toFixed(2)}</td>
                    <td className="px-4 py-2.5 text-right text-slate-400">{q.volume ? (q.volume / 100000).toFixed(1) + "L" : "—"}</td>
                  </tr>
                ) : (
                  <tr key={i} className="border-t border-[#1f2937]">
                    {Array(6).fill(null).map((_, j) => <td key={j} className="px-4 py-2.5"><div className="h-4 bg-[#1f2937] animate-pulse rounded" /></td>)}
                  </tr>
                )
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
