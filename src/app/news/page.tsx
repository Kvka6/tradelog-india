"use client";
import { useEffect, useState } from "react";
import { RefreshCw, ExternalLink, Clock, Newspaper } from "lucide-react";

type NewsItem = { title: string; link: string; summary: string; pubDate: string; source: string; category: string };

const SOURCE_COLORS: Record<string, string> = {
  "Economic Times": "blue",
  "MoneyControl": "green",
  "Business Standard": "yellow",
  "LiveMint": "purple",
  "NDTV Profit": "red",
};

function timeAgo(dateStr: string) {
  if (!dateStr) return "";
  const diff = Date.now() - new Date(dateStr).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  return `${Math.floor(hrs / 24)}d ago`;
}

export default function NewsPage() {
  const [news, setNews] = useState<NewsItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("All");
  const [lastUpdated, setLastUpdated] = useState("");

  async function fetchNews() {
    setLoading(true);
    try {
      const res = await fetch("/api/news");
      const data = await res.json();
      setNews(data);
      setLastUpdated(new Date().toLocaleTimeString("en-IN", { timeZone: "Asia/Kolkata" }));
    } catch { /* silent */ }
    setLoading(false);
  }

  useEffect(() => {
    fetchNews();
    const interval = setInterval(fetchNews, 300000); // refresh every 5 min
    return () => clearInterval(interval);
  }, []);

  const sources = ["All", ...Array.from(new Set(news.map(n => n.source)))];
  const filtered = filter === "All" ? news : news.filter(n => n.source === filter);

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-2">
            <Newspaper size={22} /> Market News (Live)
          </h1>
          <p className="text-slate-400 text-sm mt-1">
            {loading ? "Fetching latest news..." : `${news.length} articles · Updated ${lastUpdated} IST · Auto-refreshes every 5 min`}
          </p>
        </div>
        <button onClick={fetchNews} className="btn-primary flex items-center gap-2" disabled={loading}>
          <RefreshCw size={14} className={loading ? "animate-spin" : ""} /> Refresh
        </button>
      </div>

      {/* Source Filter */}
      <div className="flex flex-wrap gap-2">
        {sources.map(src => (
          <button
            key={src}
            onClick={() => setFilter(src)}
            className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-colors ${
              filter === src
                ? "bg-blue-600 text-white"
                : "bg-[#1f2937] text-slate-400 hover:text-white"
            }`}
          >
            {src}
            {src !== "All" && <span className="ml-1 text-slate-500">({news.filter(n => n.source === src).length})</span>}
          </button>
        ))}
      </div>

      {/* News Grid */}
      {loading && news.length === 0 ? (
        <div className="space-y-3">
          {Array(8).fill(null).map((_, i) => (
            <div key={i} className="card animate-pulse">
              <div className="h-4 bg-[#374151] rounded w-3/4 mb-2" />
              <div className="h-3 bg-[#374151] rounded w-full mb-1" />
              <div className="h-3 bg-[#374151] rounded w-2/3" />
            </div>
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div className="card text-center py-12">
          <p className="text-slate-400">No news available. Check internet connection and try refreshing.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((item, i) => {
            const color = SOURCE_COLORS[item.source] ?? "blue";
            return (
              <a
                key={i}
                href={item.link}
                target="_blank"
                rel="noreferrer"
                className="card hover:border-blue-700 transition-colors cursor-pointer group block"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1.5 flex-wrap">
                      <span className={`text-xs font-bold px-2 py-0.5 rounded-full bg-${color}-900/50 text-${color}-400 border border-${color}-800`}>
                        {item.source}
                      </span>
                      <span className="tag-yellow text-xs">{item.category}</span>
                      <span className="flex items-center gap-1 text-xs text-slate-500">
                        <Clock size={10} /> {timeAgo(item.pubDate)}
                      </span>
                    </div>
                    <h3 className="text-sm font-semibold text-white group-hover:text-blue-400 transition-colors leading-snug">
                      {item.title}
                    </h3>
                    {item.summary && (
                      <p className="text-xs text-slate-400 mt-1 line-clamp-2">{item.summary}</p>
                    )}
                  </div>
                  <ExternalLink size={14} className="text-slate-600 group-hover:text-blue-400 shrink-0 mt-1" />
                </div>
              </a>
            );
          })}
        </div>
      )}
    </div>
  );
}
