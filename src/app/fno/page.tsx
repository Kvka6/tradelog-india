"use client";
import { useState } from "react";
import { Info, AlertCircle, TrendingUp, TrendingDown } from "lucide-react";

const optionTypes = [
  {
    type: "CALL Option (CE)",
    color: "green",
    when: "You BELIEVE the price will GO UP",
    profit: "If price rises above strike price before expiry",
    loss: "Maximum loss = premium paid (if price falls)",
    example: "Nifty at 24,000. Buy 24,200 CE at ₹80 premium. If Nifty goes to 24,400 → premium becomes ₹200+ (2.5x profit)",
  },
  {
    type: "PUT Option (PE)",
    color: "red",
    when: "You BELIEVE the price will GO DOWN",
    profit: "If price falls below strike price before expiry",
    loss: "Maximum loss = premium paid (if price rises)",
    example: "Nifty at 24,000. Buy 23,800 PE at ₹75 premium. If Nifty falls to 23,600 → premium becomes ₹200+ (2.7x profit)",
  },
];

const greeks = [
  { letter: "Δ Delta",   meaning: "How much option price changes when stock moves ₹1", range: "0 to 1 (Call) / 0 to -1 (Put)", tip: "ATM options have ~0.5 delta. Higher delta = more responsive." },
  { letter: "Θ Theta",   meaning: "Time decay — option loses value every day", range: "Always negative for buyers", tip: "Options lose 1/3rd value in last week before expiry. Avoid buying on Wednesday/Thursday." },
  { letter: "Γ Gamma",   meaning: "Rate of change of delta", range: "Highest for ATM options", tip: "High gamma near expiry = rapid gains OR rapid losses. Be careful." },
  { letter: "Vega",      meaning: "Impact of volatility (VIX) on option price", range: "Positive for buyers", tip: "Buy options when VIX is low (below 15). Sell when VIX is high (above 20)." },
];

const strategies = [
  {
    name: "Long Call",
    level: "Beginner",
    view: "Bullish (price will rise)",
    risk: "Limited (only premium paid)",
    reward: "Unlimited",
    when: "Strong uptrend, positive news expected, VIX below 15",
  },
  {
    name: "Long Put",
    level: "Beginner",
    view: "Bearish (price will fall)",
    risk: "Limited (only premium paid)",
    reward: "High (until stock hits zero)",
    when: "Strong downtrend, negative news, global markets falling",
  },
  {
    name: "Bull Call Spread",
    level: "Intermediate",
    view: "Moderately Bullish",
    risk: "Limited",
    reward: "Limited but better cost",
    when: "You are bullish but want to reduce premium cost",
  },
  {
    name: "Bear Put Spread",
    level: "Intermediate",
    view: "Moderately Bearish",
    risk: "Limited",
    reward: "Limited but better cost",
    when: "You are bearish but want to reduce premium cost",
  },
];

const expiry = [
  { type: "Weekly Expiry", day: "Every Thursday", note: "High theta decay, good for sellers, risky for buyers" },
  { type: "Monthly Expiry", day: "Last Thursday of month", note: "More time value, better for directional bets" },
];

const vixGuide = [
  { range: "Below 12", label: "Very Low", action: "Best time to BUY options — cheap premiums", color: "green" },
  { range: "12 – 16",  label: "Normal",   action: "Good for both buying and selling options", color: "green" },
  { range: "16 – 20",  label: "Elevated", action: "Be cautious buying options — premiums are expensive", color: "yellow" },
  { range: "Above 20", label: "High",     action: "Avoid buying options. Consider selling strategies only", color: "red" },
];

export default function FNOPage() {
  const [callPrice, setCallPrice] = useState("");
  const [premium, setPremium] = useState("");
  const [lots, setLots] = useState("1");
  const [lotSize] = useState("25"); // Nifty lot size

  const cp = parseFloat(callPrice);
  const prem = parseFloat(premium);
  const l = parseInt(lots);
  const ls = parseInt(lotSize);
  const totalCost = prem && l && ls ? (prem * l * ls).toFixed(0) : null;
  const breakeven = cp && prem ? (cp + prem).toFixed(2) : null;

  return (
    <div className="p-6 space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-white">F&O Trading Guide</h1>
        <p className="text-slate-400 text-sm mt-1">Futures & Options — complete guide from zero to understanding real trades</p>
      </div>

      <div className="flex items-start gap-3 bg-red-900/20 border border-red-700/40 rounded-xl px-4 py-3">
        <AlertCircle size={18} className="text-red-400 mt-0.5 shrink-0" />
        <p className="text-sm text-red-200">
          <strong>Warning:</strong> 9 out of 10 F&O traders lose money according to SEBI study (2023).
          Learn thoroughly, practice with paper trading, and only trade with money you can afford to lose.
        </p>
      </div>

      {/* Basic Concepts */}
      <section>
        <h2 className="section-title">What is F&O? (Explained Simply)</h2>
        <div className="card space-y-4">
          <div className="bg-[#1f2937] rounded-lg p-4">
            <div className="text-sm font-bold text-blue-400 mb-2">Futures (F)</div>
            <p className="text-sm text-slate-300">
              An agreement to buy/sell a stock or index at a FIXED PRICE on a FUTURE DATE.
              Both buyer and seller are obligated to fulfill the contract.
              Profit and loss are unlimited. Requires margin money.
            </p>
            <div className="text-xs text-slate-500 mt-2">Example: You agree to buy 1 lot of Nifty at 24,000 for July expiry.
            If Nifty goes to 24,500 — profit of ₹12,500. If Nifty goes to 23,500 — loss of ₹12,500.</div>
          </div>
          <div className="bg-[#1f2937] rounded-lg p-4">
            <div className="text-sm font-bold text-purple-400 mb-2">Options (O)</div>
            <p className="text-sm text-slate-300">
              A RIGHT (not obligation) to buy/sell at a fixed price before expiry.
              Buyer pays a premium. Maximum loss = premium paid.
              Options expire every Thursday in India.
            </p>
          </div>
        </div>
      </section>

      {/* Call vs Put */}
      <section>
        <h2 className="section-title">Call (CE) vs Put (PE) Options</h2>
        <div className="grid grid-cols-1 gap-4">
          {optionTypes.map((opt) => (
            <div key={opt.type} className={`card card-${opt.color}`}>
              <div className={`text-base font-bold mb-3 ${opt.color === "green" ? "text-green-400" : "text-red-400"}`}>
                {opt.type}
              </div>
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div><span className="text-slate-500">When to use: </span><span className="text-white">{opt.when}</span></div>
                <div><span className="text-slate-500">Profit when: </span><span className="text-green-400">{opt.profit}</span></div>
                <div><span className="text-slate-500">Max Loss: </span><span className="text-red-400">{opt.loss}</span></div>
              </div>
              <div className="mt-3 bg-[#1f2937] rounded-lg p-3 text-xs text-slate-300">
                <strong className="text-yellow-400">Example: </strong>{opt.example}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Options Premium Calculator */}
      <section>
        <h2 className="section-title">Options Cost Calculator</h2>
        <div className="card card-blue space-y-4">
          <p className="text-sm text-slate-400">Calculate how much you will pay to buy an option contract.</p>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-xs text-slate-400 mb-1 block">Strike Price (₹)</label>
              <input className="input-field" placeholder="e.g. 24200" value={callPrice} onChange={e => setCallPrice(e.target.value)} />
            </div>
            <div>
              <label className="text-xs text-slate-400 mb-1 block">Premium per unit (₹)</label>
              <input className="input-field" placeholder="e.g. 80" value={premium} onChange={e => setPremium(e.target.value)} />
            </div>
            <div>
              <label className="text-xs text-slate-400 mb-1 block">Number of Lots</label>
              <input className="input-field" placeholder="1" value={lots} onChange={e => setLots(e.target.value)} />
            </div>
            <div>
              <label className="text-xs text-slate-400 mb-1 block">Lot Size (Nifty = 25)</label>
              <input className="input-field" value={lotSize} disabled className="input-field opacity-50" />
            </div>
          </div>
          {totalCost && (
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-[#1f2937] rounded-lg p-3">
                <div className="text-xs text-slate-500">Total Premium to Pay</div>
                <div className="text-xl font-bold text-blue-400">₹{parseInt(totalCost).toLocaleString("en-IN")}</div>
                <div className="text-xs text-slate-500">This is your MAXIMUM LOSS</div>
              </div>
              <div className="bg-[#1f2937] rounded-lg p-3">
                <div className="text-xs text-slate-500">Breakeven Price (for Call)</div>
                <div className="text-xl font-bold text-green-400">₹{breakeven}</div>
                <div className="text-xs text-slate-500">Price must cross this to profit</div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* India VIX Guide */}
      <section>
        <h2 className="section-title">India VIX — The Fear Index</h2>
        <div className="card space-y-3">
          <p className="text-sm text-slate-400 mb-2">VIX measures market fear. It directly affects option premiums.</p>
          {vixGuide.map((v, i) => (
            <div key={i} className={`flex items-center justify-between bg-[#1f2937] rounded-lg px-4 py-3 border-l-2 ${v.color === "green" ? "border-green-500" : v.color === "yellow" ? "border-yellow-500" : "border-red-500"}`}>
              <div>
                <div className="text-sm font-bold text-white">VIX {v.range} — {v.label}</div>
                <div className="text-xs text-slate-400">{v.action}</div>
              </div>
              {v.color === "green" ? <TrendingUp size={18} className="text-green-400" /> : <TrendingDown size={18} className="text-red-400" />}
            </div>
          ))}
        </div>
      </section>

      {/* Option Greeks */}
      <section>
        <h2 className="section-title">Option Greeks (What They Mean)</h2>
        <div className="grid grid-cols-2 gap-3">
          {greeks.map((g) => (
            <div key={g.letter} className="card card-blue">
              <div className="text-base font-bold text-blue-400 mb-1">{g.letter}</div>
              <div className="text-sm text-white mb-1">{g.meaning}</div>
              <div className="text-xs text-slate-400 mb-2">Range: {g.range}</div>
              <div className="bg-[#1f2937] rounded px-2 py-1 text-xs text-yellow-300">Tip: {g.tip}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Strategies */}
      <section>
        <h2 className="section-title">Options Strategies</h2>
        <div className="space-y-3">
          {strategies.map((s) => (
            <div key={s.name} className="card">
              <div className="flex items-center justify-between mb-2">
                <div className="text-sm font-bold text-white">{s.name}</div>
                <span className={`text-xs px-2 py-0.5 rounded-full ${s.level === "Beginner" ? "bg-green-900 text-green-300" : "bg-yellow-900 text-yellow-300"}`}>
                  {s.level}
                </span>
              </div>
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div><span className="text-slate-500">View: </span><span className="text-white">{s.view}</span></div>
                <div><span className="text-slate-500">When: </span><span className="text-blue-300">{s.when}</span></div>
                <div><span className="text-slate-500">Risk: </span><span className="text-red-400">{s.risk}</span></div>
                <div><span className="text-slate-500">Reward: </span><span className="text-green-400">{s.reward}</span></div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Expiry Guide */}
      <section>
        <h2 className="section-title">Expiry Guide</h2>
        <div className="grid grid-cols-2 gap-4">
          {expiry.map((e) => (
            <div key={e.type} className="card card-yellow">
              <div className="text-sm font-bold text-yellow-400">{e.type}</div>
              <div className="text-base font-semibold text-white mt-1">{e.day}</div>
              <div className="text-xs text-slate-400 mt-1">{e.note}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Live Options Chain */}
      <section>
        <h2 className="section-title">Live Options Chain (TradingView)</h2>
        <div className="card p-0 overflow-hidden rounded-xl">
          <iframe
            src="https://s.tradingview.com/widgetembed/?frameElementId=tv_fno&symbol=NSE%3ANIFTY&interval=D&theme=dark&style=1&timezone=Asia%2FKolkata&locale=in"
            style={{ width: "100%", height: "400px", border: "none" }}
            title="Nifty Chart"
          />
        </div>
      </section>
    </div>
  );
}
