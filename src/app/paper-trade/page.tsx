"use client";
import { useState } from "react";
import { PlusCircle, Trash2, TrendingUp, TrendingDown, Target, AlertCircle } from "lucide-react";

type Trade = {
  id: string;
  date: string;
  symbol: string;
  type: "intraday" | "fno" | "swing";
  action: "BUY" | "SELL";
  qty: number;
  buyPrice: number;
  sellPrice: number;
  notes: string;
};

const initialTrades: Trade[] = [
  { id: "1", date: "2026-05-20", symbol: "RELIANCE", type: "intraday", action: "BUY", qty: 10, buyPrice: 2950, sellPrice: 2985, notes: "Good volume breakout at 10:30 AM" },
  { id: "2", date: "2026-05-21", symbol: "NIFTY 24200 CE", type: "fno", action: "BUY", qty: 25, buyPrice: 85, sellPrice: 42, notes: "Bought at wrong time, market turned" },
  { id: "3", date: "2026-05-22", symbol: "TCS", type: "intraday", action: "BUY", qty: 5, buyPrice: 3820, sellPrice: 3875, notes: "Q4 results were good, gapped up" },
];

export default function PaperTradePage() {
  const [trades, setTrades] = useState<Trade[]>(initialTrades);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({
    date: new Date().toISOString().split("T")[0],
    symbol: "",
    type: "intraday" as Trade["type"],
    action: "BUY" as Trade["action"],
    qty: "",
    buyPrice: "",
    sellPrice: "",
    notes: "",
  });

  function addTrade() {
    if (!form.symbol || !form.qty || !form.buyPrice || !form.sellPrice) return;
    const newTrade: Trade = {
      id: Date.now().toString(),
      date: form.date,
      symbol: form.symbol.toUpperCase(),
      type: form.type,
      action: form.action,
      qty: parseInt(form.qty),
      buyPrice: parseFloat(form.buyPrice),
      sellPrice: parseFloat(form.sellPrice),
      notes: form.notes,
    };
    setTrades([newTrade, ...trades]);
    setForm({ date: new Date().toISOString().split("T")[0], symbol: "", type: "intraday", action: "BUY", qty: "", buyPrice: "", sellPrice: "", notes: "" });
    setShowForm(false);
  }

  function removeTrade(id: string) {
    setTrades(trades.filter(t => t.id !== id));
  }

  const pnlList = trades.map(t => ({
    ...t,
    pnl: (t.sellPrice - t.buyPrice) * t.qty,
    pnlPct: ((t.sellPrice - t.buyPrice) / t.buyPrice * 100),
  }));

  const totalPnL = pnlList.reduce((sum, t) => sum + t.pnl, 0);
  const wins = pnlList.filter(t => t.pnl > 0).length;
  const losses = pnlList.filter(t => t.pnl < 0).length;
  const winRate = trades.length ? ((wins / trades.length) * 100).toFixed(0) : "0";
  const avgWin = wins ? (pnlList.filter(t => t.pnl > 0).reduce((s, t) => s + t.pnl, 0) / wins).toFixed(0) : "0";
  const avgLoss = losses ? Math.abs(pnlList.filter(t => t.pnl < 0).reduce((s, t) => s + t.pnl, 0) / losses).toFixed(0) : "0";

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Paper Trading</h1>
          <p className="text-slate-400 text-sm mt-1">Practice trades with zero real money. Build confidence before going live.</p>
        </div>
        <button className="btn-primary flex items-center gap-2" onClick={() => setShowForm(!showForm)}>
          <PlusCircle size={16} /> Add Trade
        </button>
      </div>

      <div className="flex items-start gap-3 bg-green-900/20 border border-green-700/40 rounded-xl px-4 py-3">
        <Target size={18} className="text-green-400 mt-0.5 shrink-0" />
        <p className="text-sm text-green-200">
          Paper trade for at least 30 days before using real money. If you cannot be profitable with fake money, real money will be worse.
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-3">
        <div className={`card ${totalPnL >= 0 ? "card-green" : "card-red"}`}>
          <div className="text-xs text-slate-500">Total P&L</div>
          <div className={`text-xl font-bold mt-1 ${totalPnL >= 0 ? "text-profit" : "text-loss"}`}>
            {totalPnL >= 0 ? "+" : ""}₹{totalPnL.toLocaleString("en-IN")}
          </div>
        </div>
        <div className="card card-blue">
          <div className="text-xs text-slate-500">Win Rate</div>
          <div className={`text-xl font-bold mt-1 ${parseInt(winRate) >= 50 ? "text-profit" : "text-loss"}`}>{winRate}%</div>
          <div className="text-xs text-slate-500">{wins}W / {losses}L</div>
        </div>
        <div className="card card-green">
          <div className="text-xs text-slate-500">Avg Win</div>
          <div className="text-xl font-bold mt-1 text-profit">₹{parseInt(avgWin).toLocaleString("en-IN")}</div>
        </div>
        <div className="card card-red">
          <div className="text-xs text-slate-500">Avg Loss</div>
          <div className="text-xl font-bold mt-1 text-loss">₹{parseInt(avgLoss).toLocaleString("en-IN")}</div>
        </div>
      </div>

      {/* Add Trade Form */}
      {showForm && (
        <div className="card card-blue space-y-4">
          <h3 className="text-sm font-bold text-white">Add Paper Trade</h3>
          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="text-xs text-slate-400 mb-1 block">Date</label>
              <input type="date" className="input-field" value={form.date} onChange={e => setForm({ ...form, date: e.target.value })} />
            </div>
            <div>
              <label className="text-xs text-slate-400 mb-1 block">Symbol</label>
              <input className="input-field" placeholder="e.g. RELIANCE" value={form.symbol} onChange={e => setForm({ ...form, symbol: e.target.value })} />
            </div>
            <div>
              <label className="text-xs text-slate-400 mb-1 block">Trade Type</label>
              <select className="input-field" value={form.type} onChange={e => setForm({ ...form, type: e.target.value as Trade["type"] })}>
                <option value="intraday">Intraday</option>
                <option value="fno">F&O Options</option>
                <option value="swing">Swing Trade</option>
              </select>
            </div>
            <div>
              <label className="text-xs text-slate-400 mb-1 block">Quantity</label>
              <input className="input-field" placeholder="e.g. 10" value={form.qty} onChange={e => setForm({ ...form, qty: e.target.value })} />
            </div>
            <div>
              <label className="text-xs text-slate-400 mb-1 block">Buy Price (₹)</label>
              <input className="input-field" placeholder="e.g. 500" value={form.buyPrice} onChange={e => setForm({ ...form, buyPrice: e.target.value })} />
            </div>
            <div>
              <label className="text-xs text-slate-400 mb-1 block">Sell Price (₹)</label>
              <input className="input-field" placeholder="e.g. 520" value={form.sellPrice} onChange={e => setForm({ ...form, sellPrice: e.target.value })} />
            </div>
            <div className="col-span-3">
              <label className="text-xs text-slate-400 mb-1 block">Notes (Why did you take this trade?)</label>
              <input className="input-field" placeholder="e.g. RSI was 35, volume breakout, above 200 DMA..." value={form.notes} onChange={e => setForm({ ...form, notes: e.target.value })} />
            </div>
          </div>
          <div className="flex gap-2">
            <button className="btn-success" onClick={addTrade}>Save Trade</button>
            <button className="btn-danger" onClick={() => setShowForm(false)}>Cancel</button>
          </div>
        </div>
      )}

      {/* Trade Table */}
      <section>
        <h2 className="section-title">Trade History</h2>
        <div className="card overflow-hidden p-0">
          <table className="w-full text-sm">
            <thead className="bg-[#1f2937]">
              <tr>
                <th className="text-left px-4 py-3 text-slate-400 font-medium">Date</th>
                <th className="text-left px-4 py-3 text-slate-400 font-medium">Symbol</th>
                <th className="text-left px-4 py-3 text-slate-400 font-medium">Type</th>
                <th className="text-left px-4 py-3 text-slate-400 font-medium">Qty</th>
                <th className="text-left px-4 py-3 text-slate-400 font-medium">Buy</th>
                <th className="text-left px-4 py-3 text-slate-400 font-medium">Sell</th>
                <th className="text-left px-4 py-3 text-slate-400 font-medium">P&L</th>
                <th className="text-left px-4 py-3 text-slate-400 font-medium">Notes</th>
                <th className="px-4 py-3" />
              </tr>
            </thead>
            <tbody>
              {pnlList.map((t) => (
                <tr key={t.id} className="border-t border-[#1f2937] hover:bg-[#1f2937]/30">
                  <td className="px-4 py-3 text-slate-400 text-xs">{t.date}</td>
                  <td className="px-4 py-3 text-white font-semibold">{t.symbol}</td>
                  <td className="px-4 py-3">
                    <span className={`text-xs px-2 py-0.5 rounded-full ${t.type === "fno" ? "bg-purple-900 text-purple-300" : t.type === "swing" ? "bg-blue-900 text-blue-300" : "bg-green-900 text-green-300"}`}>
                      {t.type}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-slate-300">{t.qty}</td>
                  <td className="px-4 py-3 text-slate-300">₹{t.buyPrice}</td>
                  <td className="px-4 py-3 text-slate-300">₹{t.sellPrice}</td>
                  <td className={`px-4 py-3 font-bold ${t.pnl >= 0 ? "text-profit" : "text-loss"}`}>
                    <div className="flex items-center gap-1">
                      {t.pnl >= 0 ? <TrendingUp size={12}/> : <TrendingDown size={12}/>}
                      {t.pnl >= 0 ? "+" : ""}₹{Math.abs(t.pnl).toLocaleString("en-IN")}
                    </div>
                    <div className="text-xs font-normal">{t.pnlPct >= 0 ? "+" : ""}{t.pnlPct.toFixed(2)}%</div>
                  </td>
                  <td className="px-4 py-3 text-xs text-slate-500 max-w-[200px] truncate">{t.notes}</td>
                  <td className="px-4 py-3">
                    <button onClick={() => removeTrade(t.id)} className="text-red-500 hover:text-red-400">
                      <Trash2 size={14} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Analysis */}
      {trades.length > 2 && (
        <section>
          <h2 className="section-title">Your Trading Analysis</h2>
          <div className="card space-y-3">
            <div className="flex items-start gap-2">
              <AlertCircle size={16} className={`mt-0.5 ${parseInt(winRate) >= 50 ? "text-green-400" : "text-red-400"}`} />
              <p className="text-sm text-slate-300">
                Win rate: <strong className={parseInt(winRate) >= 50 ? "text-green-400" : "text-red-400"}>{winRate}%</strong>
                {parseInt(winRate) >= 50 ? " — Good! Keep maintaining discipline." : " — Needs improvement. Review your losing trades carefully."}
              </p>
            </div>
            <div className="flex items-start gap-2">
              <AlertCircle size={16} className={`mt-0.5 ${parseFloat(avgWin) > parseFloat(avgLoss) ? "text-green-400" : "text-red-400"}`} />
              <p className="text-sm text-slate-300">
                Avg Win ₹{parseInt(avgWin).toLocaleString("en-IN")} vs Avg Loss ₹{parseInt(avgLoss).toLocaleString("en-IN")} —{" "}
                {parseFloat(avgWin) > parseFloat(avgLoss)
                  ? "Good Risk:Reward ratio. Your winners are bigger than losers."
                  : "Poor Risk:Reward. Your losses are bigger than wins. Tighten stop loss."}
              </p>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
