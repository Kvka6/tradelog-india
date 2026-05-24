"use client";
import { useState } from "react";
import { TrendingUp, TrendingDown, Info, CheckCircle, XCircle } from "lucide-react";

const indicators = [
  {
    name: "RSI (Relative Strength Index)",
    desc: "Measures momentum — is a stock overbought or oversold?",
    rules: [
      { condition: "RSI below 30", meaning: "Oversold — Potential BUY opportunity", signal: "buy" },
      { condition: "RSI above 70", meaning: "Overbought — Potential SELL / avoid buying", signal: "sell" },
      { condition: "RSI 40–60",    meaning: "Neutral — Wait for clearer signal", signal: "neutral" },
    ],
  },
  {
    name: "MACD (Moving Average Convergence Divergence)",
    desc: "Shows trend direction and momentum changes.",
    rules: [
      { condition: "MACD line crosses above Signal line", meaning: "Bullish crossover — Consider BUY", signal: "buy" },
      { condition: "MACD line crosses below Signal line", meaning: "Bearish crossover — Consider SELL/exit", signal: "sell" },
      { condition: "MACD above zero",                     meaning: "Overall bullish trend",              signal: "buy" },
    ],
  },
  {
    name: "Moving Averages (20 EMA, 50 EMA, 200 DMA)",
    desc: "Smoothed price lines that show trend direction.",
    rules: [
      { condition: "Price above 200 DMA",    meaning: "Long-term uptrend — prefer BUY trades",     signal: "buy" },
      { condition: "Price below 200 DMA",    meaning: "Long-term downtrend — prefer SELL trades",  signal: "sell" },
      { condition: "20 EMA crosses above 50 EMA", meaning: "Short-term bullish — BUY signal",       signal: "buy" },
    ],
  },
  {
    name: "Volume",
    desc: "Number of shares traded. Confirms strength of a move.",
    rules: [
      { condition: "Price UP + High Volume",  meaning: "Strong bullish move — trust the breakout",       signal: "buy" },
      { condition: "Price UP + Low Volume",   meaning: "Weak move — could be fake breakout, be cautious", signal: "neutral" },
      { condition: "Price DOWN + High Volume", meaning: "Strong selling — avoid buying",                  signal: "sell" },
    ],
  },
];

const candlePatterns = [
  { name: "Hammer",          type: "Bullish", desc: "Small body at top, long lower wick. Signals reversal from downtrend to uptrend.", signal: "buy" },
  { name: "Doji",            type: "Neutral", desc: "Open and close nearly same. Market indecision — wait for next candle direction.", signal: "neutral" },
  { name: "Engulfing (Bull)", type: "Bullish", desc: "Green candle completely covers previous red candle. Strong buy signal.", signal: "buy" },
  { name: "Engulfing (Bear)", type: "Bearish", desc: "Red candle completely covers previous green candle. Strong sell signal.", signal: "sell" },
  { name: "Shooting Star",   type: "Bearish", desc: "Small body at bottom, long upper wick. Reversal from uptrend to downtrend.", signal: "sell" },
  { name: "Morning Star",    type: "Bullish", desc: "3-candle pattern: red + small + green. Signals end of downtrend.", signal: "buy" },
];

const intradayRules = [
  "Never trade in first 15 minutes (9:15–9:30 AM). Market is very volatile.",
  "Always set Stop Loss BEFORE entering a trade. Non-negotiable.",
  "Never risk more than 1% of your total capital on one trade.",
  "Trade with the trend. If Nifty is falling, avoid buying individual stocks.",
  "Book profit at 1.5x to 2x your stop loss distance (Risk:Reward ratio).",
  "Stop trading after 2 consecutive losses in a day. Emotions get clouded.",
  "Never average down in intraday. If trade is wrong, exit.",
  "Check overall market direction (Nifty) before any trade.",
];

const stockScreenCriteria = [
  { label: "Volume > 10 Lakh shares/day",     why: "Ensures liquidity — easy to buy and sell" },
  { label: "Price between ₹100 – ₹5,000",     why: "Manageable lot sizes for small capital" },
  { label: "In Nifty 200 or Nifty 500 index", why: "Less chance of manipulation" },
  { label: "RSI between 35–65",               why: "Not at extreme levels, room to move" },
  { label: "Above 20 EMA on daily chart",     why: "Short-term uptrend intact" },
  { label: "No earnings in next 2 days",      why: "Earnings cause unpredictable swings" },
];

function SignalBadge({ signal }: { signal: string }) {
  if (signal === "buy")     return <span className="tag-green">BUY Signal</span>;
  if (signal === "sell")    return <span className="tag-red">SELL Signal</span>;
  return <span className="tag-yellow">NEUTRAL</span>;
}

export default function IntradayPage() {
  const [calcBuy, setCalcBuy] = useState("");
  const [calcSL, setCalcSL] = useState("");
  const [calcTarget, setCalcTarget] = useState("");
  const [calcCapital, setCalcCapital] = useState("");

  const buy = parseFloat(calcBuy);
  const sl = parseFloat(calcSL);
  const target = parseFloat(calcTarget);
  const capital = parseFloat(calcCapital);

  const risk = buy && sl ? (buy - sl).toFixed(2) : null;
  const reward = buy && target ? (target - buy).toFixed(2) : null;
  const rrRatio = risk && reward ? (parseFloat(reward) / parseFloat(risk)).toFixed(2) : null;
  const maxQty = capital && risk ? Math.floor((capital * 0.01) / parseFloat(risk)) : null;
  const maxLoss = maxQty && risk ? (maxQty * parseFloat(risk)).toFixed(0) : null;

  return (
    <div className="p-6 space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-white">Intraday Trading Guide</h1>
        <p className="text-slate-400 text-sm mt-1">Learn how to trade stocks within the same day — buy in morning, sell before 3:20 PM</p>
      </div>

      {/* Live Chart via TradingView */}
      <section>
        <h2 className="section-title">Live Chart (TradingView)</h2>
        <div className="card p-0 overflow-hidden rounded-xl">
          <iframe
            src="https://s.tradingview.com/widgetembed/?frameElementId=tradingview&symbol=NSE%3ANIFTY&interval=5&hidesidetoolbar=0&symboledit=1&saveimage=1&toolbarbg=1f2937&theme=dark&style=1&timezone=Asia%2FKolkata&withdateranges=1&showpopupbutton=1&studies=RSI%40tv-basicstudies%1FMACD%40tv-basicstudies%1FMA%40tv-basicstudies&locale=in"
            style={{ width: "100%", height: "450px", border: "none" }}
            title="TradingView Chart"
          />
        </div>
        <p className="text-xs text-slate-500 mt-1">Free live chart by TradingView. You can change the symbol to any NSE stock.</p>
      </section>

      {/* Position Size Calculator */}
      <section>
        <h2 className="section-title">Position Size Calculator (Most Important Tool)</h2>
        <div className="card card-blue space-y-4">
          <p className="text-sm text-slate-300">Enter your trade details to find out: How many shares to buy, your maximum loss, and if the trade is worth it.</p>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-xs text-slate-400 mb-1 block">Your Total Capital (₹)</label>
              <input className="input-field" placeholder="e.g. 50000" value={calcCapital} onChange={e => setCalcCapital(e.target.value)} />
            </div>
            <div>
              <label className="text-xs text-slate-400 mb-1 block">Buy Price (₹)</label>
              <input className="input-field" placeholder="e.g. 500" value={calcBuy} onChange={e => setCalcBuy(e.target.value)} />
            </div>
            <div>
              <label className="text-xs text-slate-400 mb-1 block">Stop Loss Price (₹)</label>
              <input className="input-field" placeholder="e.g. 485" value={calcSL} onChange={e => setCalcSL(e.target.value)} />
            </div>
            <div>
              <label className="text-xs text-slate-400 mb-1 block">Target Price (₹)</label>
              <input className="input-field" placeholder="e.g. 530" value={calcTarget} onChange={e => setCalcTarget(e.target.value)} />
            </div>
          </div>
          {risk && (
            <div className="grid grid-cols-2 gap-3 mt-2">
              <div className="bg-[#1f2937] rounded-lg p-3">
                <div className="text-xs text-slate-500">Risk per share</div>
                <div className="text-lg font-bold text-red-400">₹{risk}</div>
              </div>
              <div className="bg-[#1f2937] rounded-lg p-3">
                <div className="text-xs text-slate-500">Reward per share</div>
                <div className="text-lg font-bold text-green-400">₹{reward ?? "—"}</div>
              </div>
              <div className="bg-[#1f2937] rounded-lg p-3">
                <div className="text-xs text-slate-500">Risk:Reward Ratio</div>
                <div className={`text-lg font-bold ${parseFloat(rrRatio ?? "0") >= 1.5 ? "text-green-400" : "text-red-400"}`}>
                  1 : {rrRatio ?? "—"}
                  {parseFloat(rrRatio ?? "0") >= 1.5
                    ? <span className="text-xs ml-2 tag-green">GOOD TRADE</span>
                    : <span className="text-xs ml-2 tag-red">AVOID</span>}
                </div>
              </div>
              <div className="bg-[#1f2937] rounded-lg p-3">
                <div className="text-xs text-slate-500">Max Shares to Buy (1% rule)</div>
                <div className="text-lg font-bold text-blue-400">{maxQty ?? "—"} shares</div>
                <div className="text-xs text-slate-500">Max loss: ₹{maxLoss ?? "—"}</div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Intraday Rules */}
      <section>
        <h2 className="section-title">Golden Rules of Intraday Trading</h2>
        <div className="card space-y-3">
          {intradayRules.map((rule, i) => (
            <div key={i} className="flex items-start gap-3">
              <CheckCircle size={16} className="text-green-400 mt-0.5 shrink-0" />
              <p className="text-sm text-slate-300">{rule}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Stock Screening */}
      <section>
        <h2 className="section-title">How to Pick a Stock for Intraday</h2>
        <div className="card space-y-3">
          <p className="text-sm text-slate-400 mb-2">Use these criteria on screener.in or Zerodha Kite to filter good stocks:</p>
          {stockScreenCriteria.map((c, i) => (
            <div key={i} className="flex items-start gap-3 bg-[#1f2937] rounded-lg p-3">
              <span className="text-green-400 font-bold text-sm shrink-0">✓</span>
              <div>
                <div className="text-sm font-semibold text-white">{c.label}</div>
                <div className="text-xs text-slate-400">{c.why}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Technical Indicators */}
      <section>
        <h2 className="section-title">Technical Indicators Explained</h2>
        <div className="space-y-4">
          {indicators.map((ind) => (
            <div key={ind.name} className="card">
              <div className="flex items-start gap-2 mb-3">
                <Info size={16} className="text-blue-400 mt-0.5 shrink-0" />
                <div>
                  <div className="text-sm font-bold text-white">{ind.name}</div>
                  <div className="text-xs text-slate-400">{ind.desc}</div>
                </div>
              </div>
              <div className="space-y-2">
                {ind.rules.map((rule, j) => (
                  <div key={j} className="flex items-center justify-between bg-[#1f2937] rounded-lg px-3 py-2">
                    <div>
                      <div className="text-xs font-semibold text-slate-300">{rule.condition}</div>
                      <div className="text-xs text-slate-500">{rule.meaning}</div>
                    </div>
                    <SignalBadge signal={rule.signal} />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Candlestick Patterns */}
      <section>
        <h2 className="section-title">Candlestick Patterns</h2>
        <div className="grid grid-cols-2 gap-3">
          {candlePatterns.map((p) => (
            <div key={p.name} className={`card ${p.signal === "buy" ? "card-green" : p.signal === "sell" ? "card-red" : "card-yellow"}`}>
              <div className="flex items-center justify-between mb-1">
                <div className="text-sm font-bold text-white">{p.name}</div>
                <SignalBadge signal={p.signal} />
              </div>
              <div className="text-xs text-slate-400">{p.desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Warning */}
      <div className="flex items-start gap-3 bg-red-900/20 border border-red-700/40 rounded-xl px-4 py-3">
        <XCircle size={18} className="text-red-400 mt-0.5 shrink-0" />
        <p className="text-sm text-red-200">
          <strong>Important:</strong> Intraday trading has high risk. Practice with Paper Trading first (see sidebar).
          Only use money you can afford to lose completely. These are educational signals, not financial advice.
        </p>
      </div>
    </div>
  );
}
