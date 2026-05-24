import { NextResponse } from "next/server";
import yahooFinance from "yahoo-finance2";

const INDICES = [
  { symbol: "^NSEI",    name: "NIFTY 50",       type: "india" },
  { symbol: "^BSESN",   name: "SENSEX",          type: "india" },
  { symbol: "^NSEBANK", name: "BANK NIFTY",      type: "india" },
  { symbol: "NIFTYMIDCAP100.NS", name: "NIFTY MIDCAP", type: "india" },
  { symbol: "^CNXIT",   name: "NIFTY IT",        type: "india" },
  { symbol: "^INDIAVIX", name: "INDIA VIX",      type: "india" },
];

const GLOBAL = [
  { symbol: "^GSPC",   name: "S&P 500",       type: "global" },
  { symbol: "^DJI",    name: "Dow Jones",     type: "global" },
  { symbol: "^IXIC",   name: "NASDAQ",        type: "global" },
  { symbol: "^HSI",    name: "Hang Seng",     type: "global" },
  { symbol: "GC=F",    name: "Gold (USD)",    type: "commodity" },
  { symbol: "CL=F",    name: "Crude Oil",     type: "commodity" },
  { symbol: "USDINR=X", name: "USD/INR",      type: "forex" },
  { symbol: "BTC-USD", name: "Bitcoin",       type: "crypto" },
  { symbol: "ETH-USD", name: "Ethereum",      type: "crypto" },
];

const TOP_STOCKS = [
  "RELIANCE.NS","TCS.NS","HDFCBANK.NS","INFY.NS","ICICIBANK.NS",
  "HINDUNILVR.NS","ITC.NS","SBIN.NS","BAJFINANCE.NS","BHARTIARTL.NS",
  "KOTAKBANK.NS","LT.NS","AXISBANK.NS","ASIANPAINT.NS","MARUTI.NS",
  "TITAN.NS","WIPRO.NS","NESTLEIND.NS","ULTRACEMCO.NS","POWERGRID.NS",
];

async function fetchQuote(symbol: string) {
  try {
    const q: any = await yahooFinance.quote(symbol, {}, { validateResult: false });
    return {
      symbol,
      price: q.regularMarketPrice ?? 0,
      change: q.regularMarketChange ?? 0,
      changePct: q.regularMarketChangePercent ?? 0,
      open: q.regularMarketOpen ?? 0,
      high: q.regularMarketDayHigh ?? 0,
      low: q.regularMarketDayLow ?? 0,
      volume: q.regularMarketVolume ?? 0,
      prevClose: q.regularMarketPreviousClose ?? 0,
      marketCap: q.marketCap ?? 0,
    };
  } catch {
    return null;
  }
}

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const type = searchParams.get("type") ?? "indices";

  try {
    if (type === "indices") {
      const results = await Promise.all(
        INDICES.map(async (idx) => ({ ...idx, ...(await fetchQuote(idx.symbol)) }))
      );
      return NextResponse.json(results.filter(Boolean));
    }

    if (type === "global") {
      const results = await Promise.all(
        GLOBAL.map(async (g) => ({ ...g, ...(await fetchQuote(g.symbol)) }))
      );
      return NextResponse.json(results.filter(Boolean));
    }

    if (type === "stocks") {
      const results = await Promise.all(
        TOP_STOCKS.map(async (sym) => {
          const q = await fetchQuote(sym);
          return q ? { ...q, symbol: sym, name: sym.replace(".NS", "") } : null;
        })
      );
      const valid = results.filter(Boolean);
      const gainers = [...valid].sort((a: any, b: any) => b.changePct - a.changePct).slice(0, 5);
      const losers = [...valid].sort((a: any, b: any) => a.changePct - b.changePct).slice(0, 5);
      return NextResponse.json({ gainers, losers, all: valid });
    }

    if (type === "search") {
      const q = searchParams.get("q") ?? "";
      const results: any = await yahooFinance.search(q);
      const indian = results.quotes?.filter((r: any) =>
        r.exchange === "NSI" || r.exchange === "BSE" || r.symbol?.endsWith(".NS") || r.symbol?.endsWith(".BO")
      ).slice(0, 8);
      return NextResponse.json(indian ?? []);
    }

    if (type === "quote") {
      const symbol = searchParams.get("symbol") ?? "";
      const data = await fetchQuote(symbol);
      return NextResponse.json(data);
    }

    return NextResponse.json({ error: "Unknown type" }, { status: 400 });
  } catch (err) {
    console.error("Market data error:", err);
    return NextResponse.json({ error: "Failed to fetch market data" }, { status: 500 });
  }
}
