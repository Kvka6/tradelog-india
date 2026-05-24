"use client";
import { useState } from "react";
import { TrendingUp, CheckCircle, AlertCircle } from "lucide-react";

const fundCategories = [
  {
    category: "Index Funds (Best for Beginners)",
    risk: "Low",
    returns: "12–15%/year",
    horizon: "3+ years",
    color: "green",
    funds: [
      { name: "UTI Nifty 50 Index Fund",           expense: "0.20%", rating: 5, aum: "₹18,000 Cr" },
      { name: "HDFC Index Fund - Nifty 50",         expense: "0.20%", rating: 5, aum: "₹14,500 Cr" },
      { name: "SBI Nifty Index Fund",               expense: "0.20%", rating: 4, aum: "₹6,200 Cr"  },
      { name: "Nippon India Index Fund - Nifty 50", expense: "0.20%", rating: 4, aum: "₹7,800 Cr"  },
    ],
  },
  {
    category: "Large Cap Funds",
    risk: "Low-Medium",
    returns: "12–16%/year",
    horizon: "3+ years",
    color: "blue",
    funds: [
      { name: "Mirae Asset Large Cap Fund",      expense: "0.54%", rating: 5, aum: "₹35,000 Cr" },
      { name: "Axis Bluechip Fund",              expense: "0.55%", rating: 4, aum: "₹28,000 Cr" },
      { name: "ICICI Pru Bluechip Fund",         expense: "0.99%", rating: 4, aum: "₹45,000 Cr" },
    ],
  },
  {
    category: "Mid Cap Funds",
    risk: "Medium-High",
    returns: "15–22%/year",
    horizon: "5+ years",
    color: "yellow",
    funds: [
      { name: "Nippon India Growth Fund",        expense: "0.85%", rating: 5, aum: "₹22,000 Cr" },
      { name: "Kotak Emerging Equity Fund",      expense: "0.47%", rating: 5, aum: "₹38,000 Cr" },
      { name: "HDFC Mid-Cap Opportunities",      expense: "0.79%", rating: 4, aum: "₹55,000 Cr" },
    ],
  },
  {
    category: "ELSS (Tax Saving)",
    risk: "Medium",
    returns: "12–18%/year",
    horizon: "3 years (locked)",
    color: "purple",
    funds: [
      { name: "Axis Long Term Equity Fund",      expense: "0.55%", rating: 5, aum: "₹35,000 Cr" },
      { name: "Mirae Asset ELSS Tax Saver",      expense: "0.55%", rating: 5, aum: "₹18,000 Cr" },
      { name: "Canara Robeco ELSS Tax Saver",    expense: "0.60%", rating: 4, aum: "₹6,500 Cr"  },
    ],
  },
];

const mfRules = [
  "Start with Nifty 50 Index Fund — lowest cost, market returns guaranteed.",
  "Never invest lump sum. Use SIP (Systematic Investment Plan) every month.",
  "Don't stop SIP when market falls. That is when you buy more units at lower price.",
  "Expense ratio below 1% is good. Index funds are 0.1–0.2%.",
  "Minimum 3 year investment for equity funds. 5-7 years is ideal.",
  "Don't check NAV every day. It creates panic selling.",
  "Diversify across 2-3 fund categories. Not more.",
  "ELSS funds save tax under Section 80C (up to ₹1.5 lakh per year).",
];

const sipTable = [
  { monthly: 500,   years: 10, rate: 12, amount: "1.16 Lakh" },
  { monthly: 1000,  years: 10, rate: 12, amount: "2.32 Lakh" },
  { monthly: 2000,  years: 10, rate: 12, amount: "4.64 Lakh" },
  { monthly: 5000,  years: 15, rate: 12, amount: "25.2 Lakh" },
  { monthly: 10000, years: 20, rate: 12, amount: "99.9 Lakh" },
];

function stars(n: number) {
  return "★".repeat(n) + "☆".repeat(5 - n);
}

export default function MutualFundsPage() {
  const [sipAmount, setSipAmount] = useState("");
  const [sipYears, setSipYears] = useState("");
  const [sipRate, setSipRate] = useState("12");

  const amt = parseFloat(sipAmount);
  const yrs = parseFloat(sipYears);
  const rate = parseFloat(sipRate) / 100 / 12;
  const months = yrs * 12;

  const futureValue = amt && yrs && rate
    ? Math.round(amt * ((Math.pow(1 + rate, months) - 1) / rate) * (1 + rate))
    : null;

  const totalInvested = amt && yrs ? Math.round(amt * months) : null;
  const gains = futureValue && totalInvested ? futureValue - totalInvested : null;

  return (
    <div className="p-6 space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-white">Mutual Funds Guide</h1>
        <p className="text-slate-400 text-sm mt-1">The safest and most beginner-friendly way to grow wealth in India</p>
      </div>

      {/* What is MF */}
      <section>
        <h2 className="section-title">What is a Mutual Fund?</h2>
        <div className="card space-y-3">
          <p className="text-sm text-slate-300">
            A mutual fund collects money from thousands of investors and invests it in stocks, bonds, or both.
            A professional fund manager decides where to invest. You get proportional returns.
          </p>
          <div className="grid grid-cols-3 gap-3 mt-3">
            {[
              { icon: "💰", title: "You Invest", desc: "₹500/month SIP" },
              { icon: "🏦", title: "Fund Manager", desc: "Invests in 50-100 stocks" },
              { icon: "📈", title: "You Earn", desc: "12-18% avg annual returns" },
            ].map((s, i) => (
              <div key={i} className="bg-[#1f2937] rounded-lg p-3 text-center">
                <div className="text-2xl mb-1">{s.icon}</div>
                <div className="text-xs font-bold text-white">{s.title}</div>
                <div className="text-xs text-slate-400">{s.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SIP Calculator */}
      <section>
        <h2 className="section-title">SIP Calculator — See Your Future Wealth</h2>
        <div className="card card-green space-y-4">
          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="text-xs text-slate-400 mb-1 block">Monthly SIP (₹)</label>
              <input className="input-field" placeholder="e.g. 1000" value={sipAmount} onChange={e => setSipAmount(e.target.value)} />
            </div>
            <div>
              <label className="text-xs text-slate-400 mb-1 block">Duration (Years)</label>
              <input className="input-field" placeholder="e.g. 10" value={sipYears} onChange={e => setSipYears(e.target.value)} />
            </div>
            <div>
              <label className="text-xs text-slate-400 mb-1 block">Expected Return (%/year)</label>
              <input className="input-field" value={sipRate} onChange={e => setSipRate(e.target.value)} />
            </div>
          </div>
          {futureValue && (
            <div className="grid grid-cols-3 gap-3">
              <div className="bg-[#1f2937] rounded-lg p-3 text-center">
                <div className="text-xs text-slate-500">Total Invested</div>
                <div className="text-lg font-bold text-white">₹{totalInvested?.toLocaleString("en-IN")}</div>
              </div>
              <div className="bg-[#1f2937] rounded-lg p-3 text-center">
                <div className="text-xs text-slate-500">Total Gains</div>
                <div className="text-lg font-bold text-green-400">₹{gains?.toLocaleString("en-IN")}</div>
              </div>
              <div className="bg-[#1f2937] rounded-lg p-3 text-center">
                <div className="text-xs text-slate-500">Future Value</div>
                <div className="text-xl font-bold text-blue-400">₹{futureValue?.toLocaleString("en-IN")}</div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* SIP Power Table */}
      <section>
        <h2 className="section-title">Power of SIP — Examples</h2>
        <div className="card overflow-hidden p-0">
          <table className="w-full text-sm">
            <thead className="bg-[#1f2937]">
              <tr>
                <th className="text-left px-4 py-3 text-slate-400 font-medium">Monthly SIP</th>
                <th className="text-left px-4 py-3 text-slate-400 font-medium">Years</th>
                <th className="text-left px-4 py-3 text-slate-400 font-medium">Rate</th>
                <th className="text-left px-4 py-3 text-slate-400 font-medium">Future Value</th>
              </tr>
            </thead>
            <tbody>
              {sipTable.map((row, i) => (
                <tr key={i} className="border-t border-[#1f2937] hover:bg-[#1f2937]/50">
                  <td className="px-4 py-3 text-white font-semibold">₹{row.monthly.toLocaleString("en-IN")}</td>
                  <td className="px-4 py-3 text-slate-300">{row.years} yrs</td>
                  <td className="px-4 py-3 text-slate-300">{row.rate}%</td>
                  <td className="px-4 py-3 text-green-400 font-bold">₹{row.amount}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Fund Categories */}
      <section>
        <h2 className="section-title">Recommended Funds by Category</h2>
        <div className="space-y-4">
          {fundCategories.map((cat) => (
            <div key={cat.category} className={`card card-${cat.color}`}>
              <div className="flex items-center justify-between mb-3">
                <div>
                  <div className="text-sm font-bold text-white">{cat.category}</div>
                  <div className="flex gap-3 mt-1">
                    <span className="text-xs text-slate-400">Risk: <span className={`font-semibold ${cat.risk.includes("Low") ? "text-green-400" : cat.risk.includes("High") ? "text-red-400" : "text-yellow-400"}`}>{cat.risk}</span></span>
                    <span className="text-xs text-slate-400">Returns: <span className="text-green-400 font-semibold">{cat.returns}</span></span>
                    <span className="text-xs text-slate-400">Horizon: <span className="text-blue-400 font-semibold">{cat.horizon}</span></span>
                  </div>
                </div>
              </div>
              <div className="space-y-2">
                {cat.funds.map((fund) => (
                  <div key={fund.name} className="bg-[#1f2937] rounded-lg px-3 py-2 flex items-center justify-between">
                    <div>
                      <div className="text-xs font-semibold text-white">{fund.name}</div>
                      <div className="text-xs text-slate-500">AUM: {fund.aum} · Expense: {fund.expense}</div>
                    </div>
                    <div className="text-yellow-400 text-xs">{stars(fund.rating)}</div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
        <p className="text-xs text-slate-500 mt-2">* Ratings are indicative. Always check valueresearchonline.com for latest ratings. Past returns are not guaranteed.</p>
      </section>

      {/* MF Rules */}
      <section>
        <h2 className="section-title">Golden Rules of Mutual Fund Investing</h2>
        <div className="card space-y-3">
          {mfRules.map((rule, i) => (
            <div key={i} className="flex items-start gap-3">
              <CheckCircle size={16} className="text-green-400 mt-0.5 shrink-0" />
              <p className="text-sm text-slate-300">{rule}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Tax */}
      <section>
        <h2 className="section-title">Tax on Mutual Funds (India)</h2>
        <div className="card overflow-hidden p-0">
          <table className="w-full text-sm">
            <thead className="bg-[#1f2937]">
              <tr>
                <th className="text-left px-4 py-3 text-slate-400 font-medium">Fund Type</th>
                <th className="text-left px-4 py-3 text-slate-400 font-medium">Holding Period</th>
                <th className="text-left px-4 py-3 text-slate-400 font-medium">Tax Rate</th>
              </tr>
            </thead>
            <tbody>
              {[
                { type: "Equity Fund", period: "Less than 1 year", tax: "15% (STCG)" },
                { type: "Equity Fund", period: "More than 1 year", tax: "10% on gains above ₹1 Lakh (LTCG)" },
                { type: "Debt Fund",   period: "Any period",       tax: "As per income tax slab" },
                { type: "ELSS Fund",   period: "3 years (lock-in)", tax: "10% LTCG + Section 80C deduction" },
              ].map((row, i) => (
                <tr key={i} className="border-t border-[#1f2937]">
                  <td className="px-4 py-3 text-white">{row.type}</td>
                  <td className="px-4 py-3 text-slate-300">{row.period}</td>
                  <td className="px-4 py-3 text-yellow-400 font-semibold">{row.tax}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <div className="flex items-start gap-3 bg-blue-900/20 border border-blue-700/40 rounded-xl px-4 py-3">
        <AlertCircle size={18} className="text-blue-400 mt-0.5 shrink-0" />
        <p className="text-sm text-blue-200">
          Start SIP at Groww, Zerodha Coin, or Paytm Money. All are free and SEBI-regulated platforms.
          Minimum SIP is ₹100/month on most platforms. Start today — time in market beats timing the market.
        </p>
      </div>
    </div>
  );
}
