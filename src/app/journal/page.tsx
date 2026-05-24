"use client";
import { useState } from "react";
import { PlusCircle, Trash2, BookOpen } from "lucide-react";

type JournalEntry = {
  id: string;
  date: string;
  symbol: string;
  type: string;
  entry: string;
  exit: string;
  qty: number;
  pnl: number;
  emotion: string;
  setup: string;
  mistake: string;
  lesson: string;
  followedPlan: boolean;
};

const emotions = ["Confident", "Anxious", "Greedy", "Fearful", "Calm", "Frustrated", "FOMO", "Disciplined"];
const setups = ["Breakout", "Reversal", "Trend Follow", "Support Bounce", "News Play", "Opening Range", "F&O Options Buy", "Other"];

const initialEntries: JournalEntry[] = [
  {
    id: "1", date: "2026-05-20", symbol: "RELIANCE", type: "Intraday",
    entry: "2950", exit: "2985", qty: 10, pnl: 350,
    emotion: "Confident", setup: "Breakout",
    mistake: "None — waited for confirmation",
    lesson: "Volume confirmation before entry works well. Will repeat this setup.",
    followedPlan: true,
  },
  {
    id: "2", date: "2026-05-21", symbol: "NIFTY 24200 CE", type: "F&O",
    entry: "85", exit: "42", qty: 25, pnl: -1075,
    emotion: "FOMO", setup: "Trend Follow",
    mistake: "Entered too late, chased the trade. No stop loss set.",
    lesson: "Never chase a trade that has already moved 20%. Wait for pullback.",
    followedPlan: false,
  },
];

export default function JournalPage() {
  const [entries, setEntries] = useState<JournalEntry[]>(initialEntries);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({
    date: new Date().toISOString().split("T")[0],
    symbol: "", type: "Intraday", entry: "", exit: "", qty: "", pnl: "",
    emotion: "Calm", setup: "Breakout", mistake: "", lesson: "", followedPlan: true,
  });

  function addEntry() {
    if (!form.symbol || !form.entry || !form.exit) return;
    const e: JournalEntry = {
      id: Date.now().toString(),
      date: form.date, symbol: form.symbol.toUpperCase(), type: form.type,
      entry: form.entry, exit: form.exit, qty: parseInt(form.qty) || 1,
      pnl: parseFloat(form.pnl) || 0,
      emotion: form.emotion, setup: form.setup,
      mistake: form.mistake, lesson: form.lesson,
      followedPlan: form.followedPlan,
    };
    setEntries([e, ...entries]);
    setForm({ date: new Date().toISOString().split("T")[0], symbol: "", type: "Intraday", entry: "", exit: "", qty: "", pnl: "", emotion: "Calm", setup: "Breakout", mistake: "", lesson: "", followedPlan: true });
    setShowForm(false);
  }

  const totalPnL = entries.reduce((s, e) => s + e.pnl, 0);
  const planned = entries.filter(e => e.followedPlan).length;
  const emotions_freq: Record<string, number> = {};
  entries.forEach(e => { emotions_freq[e.emotion] = (emotions_freq[e.emotion] || 0) + 1; });
  const topEmotion = Object.entries(emotions_freq).sort((a, b) => b[1] - a[1])[0]?.[0];

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Trade Journal</h1>
          <p className="text-slate-400 text-sm mt-1">Record every trade with your thought process. This is your most important trading tool.</p>
        </div>
        <button className="btn-primary flex items-center gap-2" onClick={() => setShowForm(!showForm)}>
          <PlusCircle size={16} /> Log Trade
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-3">
        <div className={`card ${totalPnL >= 0 ? "card-green" : "card-red"}`}>
          <div className="text-xs text-slate-500">Total P&L</div>
          <div className={`text-xl font-bold mt-1 ${totalPnL >= 0 ? "text-profit" : "text-loss"}`}>
            {totalPnL >= 0 ? "+" : ""}₹{Math.abs(totalPnL).toLocaleString("en-IN")}
          </div>
        </div>
        <div className="card card-blue">
          <div className="text-xs text-slate-500">Total Trades</div>
          <div className="text-xl font-bold mt-1 text-white">{entries.length}</div>
        </div>
        <div className="card card-green">
          <div className="text-xs text-slate-500">Followed Plan</div>
          <div className="text-xl font-bold mt-1 text-green-400">{planned}/{entries.length}</div>
          <div className="text-xs text-slate-500">{entries.length ? Math.round(planned/entries.length*100) : 0}% discipline</div>
        </div>
        <div className="card card-yellow">
          <div className="text-xs text-slate-500">Top Emotion</div>
          <div className="text-base font-bold mt-1 text-yellow-400">{topEmotion || "—"}</div>
          <div className="text-xs text-slate-500">Most frequent</div>
        </div>
      </div>

      {/* Add Form */}
      {showForm && (
        <div className="card card-blue space-y-4">
          <h3 className="text-sm font-bold text-white">Log New Trade</h3>
          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="text-xs text-slate-400 mb-1 block">Date</label>
              <input type="date" className="input-field" value={form.date} onChange={e => setForm({ ...form, date: e.target.value })} />
            </div>
            <div>
              <label className="text-xs text-slate-400 mb-1 block">Symbol</label>
              <input className="input-field" placeholder="e.g. NIFTY CE" value={form.symbol} onChange={e => setForm({ ...form, symbol: e.target.value })} />
            </div>
            <div>
              <label className="text-xs text-slate-400 mb-1 block">Type</label>
              <select className="input-field" value={form.type} onChange={e => setForm({ ...form, type: e.target.value })}>
                <option>Intraday</option>
                <option>F&O</option>
                <option>Swing</option>
                <option>Mutual Fund</option>
              </select>
            </div>
            <div>
              <label className="text-xs text-slate-400 mb-1 block">Entry Price (₹)</label>
              <input className="input-field" placeholder="500" value={form.entry} onChange={e => setForm({ ...form, entry: e.target.value })} />
            </div>
            <div>
              <label className="text-xs text-slate-400 mb-1 block">Exit Price (₹)</label>
              <input className="input-field" placeholder="520" value={form.exit} onChange={e => setForm({ ...form, exit: e.target.value })} />
            </div>
            <div>
              <label className="text-xs text-slate-400 mb-1 block">P&L (₹)</label>
              <input className="input-field" placeholder="+200 or -150" value={form.pnl} onChange={e => setForm({ ...form, pnl: e.target.value })} />
            </div>
            <div>
              <label className="text-xs text-slate-400 mb-1 block">Emotion during trade</label>
              <select className="input-field" value={form.emotion} onChange={e => setForm({ ...form, emotion: e.target.value })}>
                {emotions.map(em => <option key={em}>{em}</option>)}
              </select>
            </div>
            <div>
              <label className="text-xs text-slate-400 mb-1 block">Setup / Pattern</label>
              <select className="input-field" value={form.setup} onChange={e => setForm({ ...form, setup: e.target.value })}>
                {setups.map(s => <option key={s}>{s}</option>)}
              </select>
            </div>
            <div className="flex items-center gap-2 pt-5">
              <input type="checkbox" id="plan" checked={form.followedPlan} onChange={e => setForm({ ...form, followedPlan: e.target.checked })} className="w-4 h-4" />
              <label htmlFor="plan" className="text-sm text-slate-300">Followed trading plan?</label>
            </div>
            <div className="col-span-3">
              <label className="text-xs text-slate-400 mb-1 block">Mistake made (be honest)</label>
              <input className="input-field" placeholder="e.g. Entered without stop loss / chased the trade" value={form.mistake} onChange={e => setForm({ ...form, mistake: e.target.value })} />
            </div>
            <div className="col-span-3">
              <label className="text-xs text-slate-400 mb-1 block">Lesson learned</label>
              <input className="input-field" placeholder="e.g. Never trade without stop loss defined before entry" value={form.lesson} onChange={e => setForm({ ...form, lesson: e.target.value })} />
            </div>
          </div>
          <div className="flex gap-2">
            <button className="btn-success" onClick={addEntry}>Save Entry</button>
            <button className="btn-danger" onClick={() => setShowForm(false)}>Cancel</button>
          </div>
        </div>
      )}

      {/* Entries */}
      <section>
        <h2 className="section-title">Journal Entries</h2>
        <div className="space-y-3">
          {entries.map((e) => (
            <div key={e.id} className={`card ${e.pnl >= 0 ? "card-green" : "card-red"}`}>
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <BookOpen size={16} className={e.pnl >= 0 ? "text-green-400" : "text-red-400"} />
                  <div>
                    <div className="text-sm font-bold text-white">{e.symbol} <span className="text-xs font-normal text-slate-500">— {e.type}</span></div>
                    <div className="text-xs text-slate-500">{e.date}</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="text-right">
                    <div className={`text-base font-bold ${e.pnl >= 0 ? "text-profit" : "text-loss"}`}>
                      {e.pnl >= 0 ? "+" : ""}₹{Math.abs(e.pnl).toLocaleString("en-IN")}
                    </div>
                    <div className="text-xs text-slate-500">{e.entry} → {e.exit}</div>
                  </div>
                  <button onClick={() => setEntries(entries.filter(x => x.id !== e.id))} className="text-red-500 hover:text-red-400 ml-2">
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
              <div className="mt-3 grid grid-cols-3 gap-2 text-xs">
                <div className="bg-[#1f2937] rounded px-2 py-1.5">
                  <span className="text-slate-500">Emotion: </span>
                  <span className="text-yellow-300">{e.emotion}</span>
                </div>
                <div className="bg-[#1f2937] rounded px-2 py-1.5">
                  <span className="text-slate-500">Setup: </span>
                  <span className="text-blue-300">{e.setup}</span>
                </div>
                <div className="bg-[#1f2937] rounded px-2 py-1.5">
                  <span className="text-slate-500">Followed plan: </span>
                  <span className={e.followedPlan ? "text-green-400" : "text-red-400"}>{e.followedPlan ? "Yes" : "No"}</span>
                </div>
              </div>
              {e.mistake && (
                <div className="mt-2 bg-red-900/20 rounded px-2 py-1.5 text-xs">
                  <span className="text-red-400 font-semibold">Mistake: </span>
                  <span className="text-slate-300">{e.mistake}</span>
                </div>
              )}
              {e.lesson && (
                <div className="mt-1 bg-green-900/20 rounded px-2 py-1.5 text-xs">
                  <span className="text-green-400 font-semibold">Lesson: </span>
                  <span className="text-slate-300">{e.lesson}</span>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
