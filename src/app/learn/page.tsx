"use client";
import { useState } from "react";
import { ChevronDown, ChevronRight, Award, CheckCircle } from "lucide-react";

const modules = [
  {
    id: "basics", title: "Module 1 — Stock Market Basics", icon: "📊", color: "blue",
    lessons: [
      { title: "What is the Stock Market?", content: `A stock market is a place where buyers and sellers trade shares of companies.

In India we have two main exchanges:
• NSE (National Stock Exchange) — Nifty 50 index, more volume
• BSE (Bombay Stock Exchange) — Sensex index, older exchange

When you buy a stock, you become a part-owner of that company.
If the company does well → stock price rises → you profit.
If the company does poorly → stock price falls → you lose.

Market timings: 9:15 AM to 3:30 PM, Monday to Friday (IST)
Pre-open session: 9:00 AM to 9:15 AM` },
      { title: "What is Nifty 50 and Sensex?", content: `NIFTY 50 (NSE):
• Index of top 50 companies on NSE by market cap
• Represents ~65% of total NSE market capitalisation
• When Nifty rises → overall market is bullish
• When Nifty falls → overall market is bearish

SENSEX (BSE):
• Index of top 30 companies on BSE
• Oldest stock market index in India (started 1986)
• Moves very similarly to Nifty

Why they matter:
→ Before buying any stock, check if Nifty is trending up or down
→ Never fight the trend — if Nifty is falling, avoid buying` },
      { title: "Types of Trades", content: `DELIVERY (Best for Beginners):
• Buy stocks and hold for days, months, or years
• No time pressure to sell same day
• Lower risk than intraday

INTRADAY:
• Buy and sell same day, before 3:20 PM
• Higher risk — price must move in your direction today
• Broker gives 5x leverage (use carefully)
• If you forget to sell, broker auto-squares off at 3:20 PM

F&O (Futures & Options):
• Contracts based on underlying stock/index price
• Expiry every Thursday
• High risk — learn Module 4 before trading` },
      { title: "Key Terms Every Trader Must Know", content: `BULL MARKET: Market going up. Good time to buy.
BEAR MARKET: Market going down. Be careful buying.
STOP LOSS: A price at which you exit to limit your loss.
TARGET: The price at which you book your profit.
RISK:REWARD: Always aim for at least 1:1.5 ratio.
CIRCUIT BREAKER: Stock pauses when it moves 5/10/20%.
UPPER CIRCUIT: Stock locked up — no sellers, cannot buy.
LOWER CIRCUIT: Stock locked down — no buyers, cannot sell.
VOLUME: Number of shares traded. High volume = strong move.
MARKET CAP: Total company value = Share Price x Total Shares.
FII: Foreign Institutional Investors — their flows move Nifty.
DII: Domestic Institutional Investors — counter-balance FIIs.` },
    ],
  },
  {
    id: "technical", title: "Module 2 — Technical Analysis", icon: "📈", color: "green",
    lessons: [
      { title: "Candlestick Charts Explained", content: `GREEN (Bullish) candle: Close > Open → price went UP
RED (Bearish) candle: Close < Open → price went DOWN

Parts of a candle:
• BODY: Rectangle between open and close
• UPPER WICK: Line above body → shows intraday high
• LOWER WICK: Line below body → shows intraday low

Key patterns:
HAMMER: Long lower wick, small body at top → BUY signal after downtrend
SHOOTING STAR: Long upper wick, small body → SELL signal after uptrend
DOJI: Very small body (open ≈ close) → Indecision, wait for direction
ENGULFING (Bullish): Green candle covers prev red candle → Strong BUY
ENGULFING (Bearish): Red candle covers prev green candle → Strong SELL
MORNING STAR: 3 candles (red + small + green) → End of downtrend, BUY

Rule: Never act on a single candle alone. Always wait for confirmation.` },
      { title: "Support and Resistance", content: `SUPPORT: A price level where stock keeps bouncing UP
• Previous lows act as support
• Round numbers (100, 500, 1000) are strong support
• The more times price bounces from a level → stronger support

RESISTANCE: A price level where stock keeps falling back DOWN
• Previous highs act as resistance
• When resistance breaks → it becomes new support

How to use:
✓ BUY near support (limited downside, good risk/reward)
✓ SELL/avoid buying near resistance (may reverse)
✓ When support breaks with volume → Exit quickly
✓ When resistance breaks with high volume → Strong BUY signal` },
      { title: "Moving Averages (20, 50, 200)", content: `Key moving averages:
• 20 EMA — Short-term trend
• 50 EMA — Medium-term trend
• 200 DMA — Long-term trend (MOST IMPORTANT)

Golden Rules:
✓ Price above 200 DMA → Long-term UPTREND → prefer BUY trades
✗ Price below 200 DMA → Long-term DOWNTREND → avoid buying
✓ 20 EMA crosses above 50 EMA → Bullish signal
✗ 20 EMA crosses below 50 EMA → Bearish signal

How to enter using MAs:
1. Check 200 DMA first — only buy if price is above it
2. Wait for pullback to 20 EMA
3. Enter when price bounces from 20 EMA with green candle
4. Stop Loss: Just below the EMA` },
      { title: "RSI — Relative Strength Index", content: `RSI measures MOMENTUM — is the stock overbought or oversold?
Range: 0 to 100

Key levels:
• RSI below 30 → OVERSOLD → potential bounce (BUY)
• RSI above 70 → OVERBOUGHT → potential reversal (avoid buying)
• RSI 40-60 → NEUTRAL → wait for clearer signal
• RSI 50 crossing up → Momentum shifting bullish

Best entry: RSI crossing above 40 after being below 35
Best exit: RSI crossing below 60 after being above 65

RSI Divergence:
• BULLISH: Price lower low BUT RSI higher low → Strong reversal signal
• BEARISH: Price higher high BUT RSI lower high → Potential top` },
      { title: "MACD Indicator", content: `MACD = 12 EMA minus 26 EMA. Signal = 9 EMA of MACD.

Trading signals:
✓ MACD crosses ABOVE Signal Line → BULLISH → BUY
✗ MACD crosses BELOW Signal Line → BEARISH → SELL
✓ MACD above 0 → Overall uptrend
✗ MACD below 0 → Overall downtrend

Histogram:
• Growing green bars → Strengthening bullish momentum
• Shrinking green bars → Bullish momentum weakening

Best use: Use MACD on daily chart for swing trades, 15-min for intraday` },
    ],
  },
  {
    id: "riskmanagement", title: "Module 3 — Risk Management", icon: "🛡️", color: "red",
    lessons: [
      { title: "The 1% Rule — Most Important Rule", content: `RULE: Never risk more than 1% of total capital on any single trade.

Example:
Capital: ₹1,00,000 → Max risk per trade: ₹1,000

How to calculate position size:
1. Entry price: ₹500
2. Stop loss: ₹490 → Risk = ₹10 per share
3. Max shares = ₹1,000 ÷ ₹10 = 100 shares

Why this matters:
• Even 10 consecutive losses = only 10% capital gone
• You can always come back from small losses
• Prevents emotional trading after big losses` },
      { title: "Stop Loss — Your Only Protection", content: `Types of stop loss:
1. FIXED: Based on price level — Buy ₹500, SL at ₹485
2. TECHNICAL: Based on chart levels — Below support
3. TRAILING: Moves up as price rises — Protects profits

Rules:
✓ Set stop loss BEFORE entering the trade — ALWAYS
✓ Never move stop loss further away from entry
✓ Always honor your stop loss — never "hope" it reverses
✓ Stop loss placement: Below last swing low (for long trades)

Common mistakes:
✗ Trading without stop loss
✗ Widening stop loss when it almost triggers
✗ Holding losses because "it will come back"` },
      { title: "Risk:Reward Ratio", content: `Minimum acceptable: 1:1.5 (risk ₹1, target ₹1.50)
Ideal: 1:2 or better

Example:
Entry ₹500, SL ₹490 (risk ₹10), Target ₹520 (reward ₹20) = 1:2 GOOD

Why R:R matters (50% win rate, 1:2 R:R, ₹100 risk):
• 5 wins × ₹200 = ₹1,000 profit
• 5 losses × ₹100 = ₹500 loss
• Net: +₹500 even winning only half the time!

With bad R:R (1:0.5):
• 5 wins × ₹50 = ₹250 profit
• 5 losses × ₹100 = ₹500 loss
• Net: -₹250 even with 50% win rate!` },
      { title: "Trading Psychology", content: `90% of trading success is psychology. 10% is skill.

FEAR: Missing a move and entering late (chasing)
Fix: If you missed the entry, wait for next setup.

GREED: Not booking profits at target
Fix: Book at least 50% profit at first target.

FOMO: Buying just because others are buying
Fix: No clear setup on your chart = don't enter.

REVENGE TRADING: Trading immediately after a loss
Fix: After 2 consecutive losses, stop for the day.

OVERTRADING: Taking too many trades out of boredom
Fix: Maximum 2-3 quality trades per day.

Before every trade ask:
□ Is there a clear setup on the chart?
□ Is my stop loss defined before I enter?
□ Is Risk:Reward at least 1:1.5?
□ Have I already had 2 losses today?` },
    ],
  },
  {
    id: "fno_module", title: "Module 4 — F&O Trading", icon: "⚡", color: "purple",
    lessons: [
      { title: "What Are Options? (Simplest Explanation)", content: `Think of options like a house booking:

You want to buy a house worth ₹50 lakh.
You pay ₹1 lakh TODAY as token advance to LOCK the price.
You have 3 months to decide whether to buy.

If house rises to ₹60 lakh: You buy at locked ₹50 lakh → ₹10 lakh profit!
If house falls to ₹45 lakh: You walk away, lose only ₹1 lakh token.

Token money = OPTION PREMIUM
Right to buy = CALL OPTION (CE)
Right to sell = PUT OPTION (PE)
Locked price = STRIKE PRICE
3 months = EXPIRY DATE (Every Thursday in India)` },
      { title: "Call vs Put Options", content: `CALL (CE) — Buy when price will GO UP
• Pay premium for RIGHT to buy at strike price
• Profit when: Price rises above (Strike + Premium)
• Max Loss: Only premium paid

Example: Nifty at 24,000
Buy 24,200 CE at ₹80 (1 lot = 25 units = ₹2,000 total cost)
Nifty goes to 24,400 → CE premium ₹200+ → ₹5,000 profit (2.5x)
Nifty falls → CE premium → ₹0 → ₹2,000 max loss

PUT (PE) — Buy when price will GO DOWN
• Pay premium for RIGHT to sell at strike price
• Profit when: Price falls below (Strike - Premium)
• Max Loss: Only premium paid

Example: Buy 23,800 PE at ₹75 (₹1,875 cost)
Nifty falls to 23,500 → PE premium ₹300+ → ₹5,625 profit (3x)
Nifty rises → PE → ₹0 → ₹1,875 max loss` },
      { title: "Theta Decay — Options Lose Value Daily", content: `THETA = Time decay = Options lose value every day as expiry approaches

Example: Buy Nifty CE with 10 days to expiry. Premium = ₹100
Even if Nifty doesn't move:
Day 1: ₹100 → Day 5: ₹65 → Day 9: ₹25 → Expiry: ₹0

Theta decay is FASTEST in last week before expiry.

Rules for options buyers:
✓ Buy options with at least 7-10 days to expiry
✗ NEVER buy weekly options on Wednesday/Thursday (theta destroys value)
✓ If Nifty hasn't moved in your direction in 2 days → EXIT
✓ Take profit quickly — don't hold unnecessarily` },
      { title: "India VIX and Options Timing", content: `VIX = Volatility Index = "Fear Index"
Higher VIX = More fear = Option premiums EXPENSIVE
Lower VIX = More calm = Option premiums CHEAP

VIX Guide:
• Below 12: BEST to BUY options (cheap premiums)
• 12-16: Normal, both buying and selling work
• 16-20: Expensive — need big move to profit from buying
• Above 20: AVOID buying options completely
• Above 25: Only sell options (advanced strategy)

Relationship:
• VIX rises → Market falls (fear)
• VIX falls → Market rises (calm)
• Sudden VIX spike → Exit all long positions immediately

Check VIX on the Markets page before every F&O trade!` },
    ],
  },
];

const glossary = [
  ["Bull Market", "Market going UP consistently. Good time to buy."],
  ["Bear Market", "Market going DOWN. Risky to buy."],
  ["Stop Loss", "Price at which you exit to limit loss. Set before entering."],
  ["Target", "Price at which you book your profit."],
  ["Lot Size", "Min quantity in F&O. Nifty = 25 units. BankNifty = 15 units."],
  ["Open Interest", "Number of open F&O contracts. High OI = strong level."],
  ["PCR", "Put-Call Ratio. Above 1.2 = bearish. Below 0.7 = bullish."],
  ["BTST", "Buy Today Sell Tomorrow — hold overnight, sell next morning."],
  ["Delivery", "Buy stocks and hold for days/months. Lower risk."],
  ["Upper Circuit", "Stock locked at +limit. No sellers — cannot buy."],
  ["Lower Circuit", "Stock locked at -limit. No buyers — cannot sell."],
  ["FII", "Foreign Institutional Investors. Their flows move Nifty."],
  ["DII", "Domestic Institutional Investors — MFs, insurance companies."],
  ["NAV", "Net Asset Value — price of 1 unit of mutual fund."],
  ["Expense Ratio", "Annual fee of mutual fund. Index funds = 0.1-0.2%."],
  ["Theta", "Daily time decay of options. Hurts option buyers."],
  ["Delta", "How much option price moves for ₹1 move. ATM ≈ 0.5"],
  ["IV", "Implied Volatility. High IV = expensive premiums."],
  ["ATM", "At The Money — strike price closest to market price."],
  ["ITM", "In The Money — profitable option if exercised now."],
  ["OTM", "Out of The Money — not profitable if exercised now."],
  ["India VIX", "Fear index. Below 15 = buy options. Above 20 = avoid buying."],
  ["MACD", "Trend momentum indicator. Crossover gives buy/sell signals."],
  ["RSI", "Momentum indicator. Below 30 = oversold. Above 70 = overbought."],
  ["EMA", "Exponential Moving Average. Faster than SMA. Used for trends."],
  ["200 DMA", "200-day Moving Average. Above it = bullish long-term."],
];

function LessonAccordion({ lesson }: { lesson: { title: string; content: string } }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border border-[#1f2937] rounded-lg overflow-hidden">
      <button className="w-full flex items-center justify-between px-4 py-3 text-left hover:bg-[#1f2937]/50 transition-colors" onClick={() => setOpen(!open)}>
        <span className="text-sm font-semibold text-white">{lesson.title}</span>
        {open ? <ChevronDown size={16} className="text-slate-400 shrink-0" /> : <ChevronRight size={16} className="text-slate-400 shrink-0" />}
      </button>
      {open && (
        <div className="px-4 pb-4 bg-[#0d1117]">
          <pre className="text-sm text-slate-300 whitespace-pre-wrap font-sans leading-relaxed">{lesson.content}</pre>
        </div>
      )}
    </div>
  );
}

export default function LearnPage() {
  const [activeModule, setActiveModule] = useState("basics");
  const [glossarySearch, setGlossarySearch] = useState("");
  const current = modules.find(m => m.id === activeModule)!;
  const filteredGlossary = glossary.filter(([term]) => term.toLowerCase().includes(glossarySearch.toLowerCase()));

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Learn Trading</h1>
        <p className="text-slate-400 text-sm mt-1">Complete trading education — everything is here, no external sites needed</p>
      </div>

      <div className="grid grid-cols-4 gap-3">
        {modules.map(m => (
          <button key={m.id} onClick={() => setActiveModule(m.id)}
            className={"rounded-xl p-3 text-left transition-all border " + (activeModule === m.id ? "bg-blue-600 border-blue-500 text-white" : "bg-[#111827] border-[#1f2937] text-slate-400 hover:border-blue-700 hover:text-white")}>
            <div className="text-xl mb-1">{m.icon}</div>
            <div className="text-xs font-semibold leading-tight">{m.title.split("—")[1]?.trim() ?? m.title}</div>
          </button>
        ))}
      </div>

      <section>
        <h2 className="section-title">{current.title}</h2>
        <div className="space-y-2">{current.lessons.map((lesson, i) => <LessonAccordion key={i} lesson={lesson} />)}</div>
      </section>

      <section>
        <h2 className="section-title">Your 90-Day Trading Roadmap</h2>
        <div className="card space-y-4">
          {[
            { period: "Days 1-7",   title: "Foundation",        tasks: ["Read Module 1 (Basics)", "Open Zerodha / Groww account", "Watch Nifty chart daily without trading", "Install Kite / Groww app"] },
            { period: "Days 8-21",  title: "Technical Analysis", tasks: ["Study Module 2 (Technical Analysis)", "Practice drawing support/resistance on charts", "Identify 5 candlestick patterns daily", "Start paper trading in Paper Trade section"] },
            { period: "Days 22-30", title: "Risk Management",    tasks: ["Study Module 3 (Risk Management)", "Apply 1% rule to all paper trades", "Log every trade in Journal section", "Calculate your paper trade win rate"] },
            { period: "Month 2",    title: "First Real Trades",  tasks: ["Start intraday with ₹5,000 max", "Only 1-2 trades per day", "Stop Loss on every single trade", "Continue journaling all trades"] },
            { period: "Month 3",    title: "F&O Introduction",   tasks: ["Study Module 4 (F&O)", "Paper trade options (use paper trade section)", "Check India VIX before any options trade", "Only buy options — never sell as beginner"] },
          ].map((phase, i) => (
            <div key={i} className="flex items-start gap-4">
              <div className="bg-blue-600/20 border border-blue-600/50 rounded-lg px-3 py-2 text-blue-400 text-xs font-bold shrink-0 min-w-[80px] text-center">{phase.period}</div>
              <div className="flex-1">
                <div className="text-sm font-bold text-white mb-1">{phase.title}</div>
                <div className="grid grid-cols-2 gap-1">
                  {phase.tasks.map((t, j) => (
                    <div key={j} className="flex items-start gap-1.5 text-xs text-slate-400">
                      <CheckCircle size={11} className="text-green-500 mt-0.5 shrink-0" />{t}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="section-title">Trading Glossary</h2>
        <input className="input-field mb-3" placeholder="Search term... e.g. theta, stop loss, vix" value={glossarySearch} onChange={e => setGlossarySearch(e.target.value)} />
        <div className="card overflow-hidden p-0">
          <table className="w-full text-sm">
            <thead className="bg-[#1f2937]">
              <tr>
                <th className="text-left px-4 py-3 text-slate-400 font-medium w-40">Term</th>
                <th className="text-left px-4 py-3 text-slate-400 font-medium">Meaning</th>
              </tr>
            </thead>
            <tbody>
              {filteredGlossary.map(([term, meaning], i) => (
                <tr key={i} className="border-t border-[#1f2937] hover:bg-[#1f2937]/30">
                  <td className="px-4 py-2.5 text-blue-400 font-semibold">{term}</td>
                  <td className="px-4 py-2.5 text-slate-300">{meaning}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section>
        <h2 className="section-title">Industry Certifications (Optional)</h2>
        <div className="grid grid-cols-2 gap-3">
          {[
            { name: "NISM Series VIII", desc: "Equity Derivatives", req: "Required to give F&O advice professionally" },
            { name: "NISM Series V-A",  desc: "Mutual Fund Distributor", req: "Required to distribute mutual funds" },
            { name: "NCFM Modules",     desc: "Various market modules", req: "NSE Academy — industry certification" },
            { name: "NISM Series XII",  desc: "Securities Markets Foundation", req: "Good starting point for beginners" },
          ].map((cert) => (
            <div key={cert.name} className="card card-blue">
              <div className="flex items-start gap-2">
                <Award size={16} className="text-blue-400 mt-0.5 shrink-0" />
                <div>
                  <div className="text-sm font-semibold text-white">{cert.name} — {cert.desc}</div>
                  <div className="text-xs text-slate-400 mt-1">{cert.req}</div>
                  <div className="text-xs text-slate-600 mt-1">Search on nism.ac.in to register</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
