import { NextResponse } from "next/server";

// NSE India unofficial API for options chain
// All requests made server-side to avoid CORS issues
export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const symbol = searchParams.get("symbol") ?? "NIFTY";
  const type = searchParams.get("type") ?? "optionchain";

  const headers = {
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
    "Accept": "application/json",
    "Accept-Language": "en-US,en;q=0.9",
    "Referer": "https://www.nseindia.com/",
    "Origin": "https://www.nseindia.com",
  };

  try {
    if (type === "optionchain") {
      const isIndex = ["NIFTY","BANKNIFTY","FINNIFTY","MIDCPNIFTY"].includes(symbol.toUpperCase());
      const endpoint = isIndex
        ? `https://www.nseindia.com/api/option-chain-indices?symbol=${symbol.toUpperCase()}`
        : `https://www.nseindia.com/api/option-chain-equities?symbol=${symbol.toUpperCase()}`;

      // First get session cookies
      const sessionRes = await fetch("https://www.nseindia.com", { headers });
      const cookies = sessionRes.headers.get("set-cookie") ?? "";

      const res = await fetch(endpoint, {
        headers: { ...headers, Cookie: cookies },
      });

      if (!res.ok) throw new Error(`NSE API error: ${res.status}`);
      const data = await res.json();

      // Extract top strikes around ATM
      const records = data?.records?.data ?? [];
      const underlyingValue = data?.records?.underlyingValue ?? 0;

      // Get strikes nearest to current price
      const strikes = [...new Set(records.map((r: any) => r.strikePrice))].sort((a: any, b: any) => a - b);
      const atmIndex = strikes.findIndex((s: any) => s >= underlyingValue);
      const nearStrikes = strikes.slice(Math.max(0, atmIndex - 5), atmIndex + 6);

      const chain = nearStrikes.map((strike) => {
        const row = records.filter((r: any) => r.strikePrice === strike);
        const ce = row.find((r: any) => r.CE)?.CE;
        const pe = row.find((r: any) => r.PE)?.PE;
        return {
          strike,
          ce: ce ? { ltp: ce.lastPrice, oi: ce.openInterest, chgOI: ce.changeinOpenInterest, vol: ce.totalTradedVolume, iv: ce.impliedVolatility } : null,
          pe: pe ? { ltp: pe.lastPrice, oi: pe.openInterest, chgOI: pe.changeinOpenInterest, vol: pe.totalTradedVolume, iv: pe.impliedVolatility } : null,
        };
      });

      return NextResponse.json({ underlyingValue, chain, expiry: data?.records?.expiryDates?.[0] ?? "" });
    }

    if (type === "fii") {
      const res = await fetch("https://www.nseindia.com/api/fiidiiTradeReact", { headers });
      if (!res.ok) throw new Error("FII fetch failed");
      const data = await res.json();
      return NextResponse.json(data);
    }

    return NextResponse.json({ error: "Unknown type" }, { status: 400 });
  } catch (err) {
    console.error("NSE API error:", err);
    return NextResponse.json({ error: "NSE data unavailable", details: String(err) }, { status: 500 });
  }
}
