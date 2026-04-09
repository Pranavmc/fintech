import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer,
  Tooltip, ReferenceLine, AreaChart, Area
} from "recharts";
import { useTheme } from "../state/ThemeContext";

const FX_PAIRS = [
  { pair: "USD/EUR", rate: 0.9182, change: +0.0021, pct: +0.23, color: "#c9a84c",  base: "USD", target: "EUR" },
  { pair: "USD/GBP", rate: 0.7893, change: -0.0015, pct: -0.19, color: "#3b82f6",  base: "USD", target: "GBP" },
  { pair: "USD/JPY", rate: 151.42, change: +0.85,   pct: +0.56, color: "#10b981",  base: "USD", target: "JPY" },
  { pair: "USD/INR", rate: 83.97,  change: -0.12,   pct: -0.14, color: "#8b5cf6",  base: "USD", target: "INR" },
  { pair: "USD/AUD", rate: 1.5432, change: +0.0042, pct: +0.27, color: "#06b6d4",  base: "USD", target: "AUD" },
  { pair: "USD/CAD", rate: 1.3841, change: -0.0033, pct: -0.24, color: "#f97316",  base: "USD", target: "CAD" },
  { pair: "BTC/USD", rate: 68420,  change: +1240,   pct: +1.84, color: "#f43f5e",  base: "BTC", target: "USD" },
  { pair: "ETH/USD", rate: 3512,   change: -88,     pct: -2.44, color: "#a855f7",  base: "ETH", target: "USD" },
];

const generateSparkline = (base, steps = 12) => {
  const data = [];
  let v = base;
  for (let i = 0; i < steps; i++) {
    v = v * (1 + (Math.random() - 0.5) * 0.015);
    data.push({ i, v: parseFloat(v.toFixed(4)) });
  }
  return data;
};

const sparklines = Object.fromEntries(FX_PAIRS.map(p => [p.pair, generateSparkline(p.rate)]));

const IMPACT_ITEMS = [
  { region: "Europe",        exposure: 420000, risk: "Medium",  currency: "EUR", impact: -3800  },
  { region: "Japan",         exposure: 180000, risk: "High",    currency: "JPY", impact: +5200  },
  { region: "India",         exposure: 290000, risk: "Low",     currency: "INR", impact: -1200  },
  { region: "Australia",     exposure: 95000,  risk: "Low",     currency: "AUD", impact: +840   },
  { region: "United Kingdom",exposure: 340000, risk: "Medium",  currency: "GBP", impact: -2700  },
];

const GlassTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) return null;
  const p = payload[0];
  return (
    <div style={{ background: "rgba(10,12,18,0.95)", border: "1px solid rgba(201,168,76,0.35)", borderRadius: "1rem", padding: "10px 14px", backdropFilter: "blur(20px)", boxShadow: "0 8px 32px rgba(0,0,0,0.5)", color: "#e2e8f0", fontSize: "12px" }}>
      <p style={{ color: "#c9a84c", fontWeight: 700 }}>{Number(p.value).toFixed(4)}</p>
    </div>
  );
};

export const CurrencyIntelPage = () => {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const [selected, setSelected] = useState(FX_PAIRS[0]);
  const [amount, setAmount] = useState(1000);
  const [fromCurr, setFromCurr] = useState("USD");
  const [toCurr, setToCurr] = useState("EUR");
  const [tick, setTick] = useState(0);

  // Simulate live tick
  useEffect(() => {
    const t = setInterval(() => setTick(x => x + 1), 2000);
    return () => clearInterval(t);
  }, []);

  const mainPair = FX_PAIRS.find(p => p.pair === selected.pair) || FX_PAIRS[0];
  const sparkData = sparklines[selected.pair] || [];

  const CURRENCIES = [...new Set(FX_PAIRS.flatMap(p => [p.base, p.target]))].filter(c => !["BTC","ETH"].includes(c));
  const getRateFor = (from, to) => {
    const direct = FX_PAIRS.find(p => p.base === from && p.target === to);
    if (direct) return (amount * direct.rate).toFixed(2);
    const inverse = FX_PAIRS.find(p => p.base === to && p.target === from);
    if (inverse) return (amount / inverse.rate).toFixed(2);
    return "N/A";
  };

  return (
    <div className="space-y-8 pb-12">
      {/* Header */}
      <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
        <motion.div initial={{ opacity: 0, x: -24 }} animate={{ opacity: 1, x: 0 }}>
          <div className="mb-2 flex items-center gap-3">
            <p className="badge badge-blue">Live Markets</p>
            <span className="flex items-center gap-1.5 rounded-xl px-2.5 py-1" style={{ background: "rgba(16,185,129,0.12)", border: "1px solid rgba(16,185,129,0.25)" }}>
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" style={{ boxShadow: "0 0 6px rgba(52,211,153,0.9)", animation: "pulse 1.5s infinite" }} />
              <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-300">Live</span>
            </span>
          </div>
          <h2 className="text-4xl font-black tracking-tight" style={{
            background: "linear-gradient(135deg, #f1f5f9 20%, #06b6d4, #3b82f6)",
            WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text"
          }}>
            Currency Intelligence
          </h2>
          <p className="mt-1 text-slate-400">Real-time FX rates, exposure analysis, and currency conversion.</p>
        </motion.div>
      </div>

      {/* Live FX Ticker Strip */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.05 }}
        className="glass-card rounded-[2rem] p-5 overflow-hidden">
        <p className="mb-4 text-[10px] font-black uppercase tracking-[0.35em]" style={{ color: "rgba(201,168,76,0.70)" }}>Live FX Rates</p>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {FX_PAIRS.map((fx) => (
            <motion.button
              key={fx.pair}
              onClick={() => setSelected(fx)}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="rounded-2xl p-4 text-left transition-all"
              style={{
                background: selected.pair === fx.pair ? `${fx.color}18` : "rgba(255,255,255,0.03)",
                border: `1.5px solid ${selected.pair === fx.pair ? fx.color + "60" : "rgba(255,255,255,0.07)"}`,
                boxShadow: selected.pair === fx.pair ? `0 0 20px ${fx.color}25` : "none",
              }}
            >
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-black uppercase tracking-wider text-slate-400">{fx.pair}</span>
                <span className="text-[10px] font-bold" style={{ color: fx.pct >= 0 ? "#10b981" : "#ef4444" }}>
                  {fx.pct >= 0 ? "▲" : "▼"} {Math.abs(fx.pct)}%
                </span>
              </div>
              <p className="mt-1 text-lg font-black text-white">{fx.rate >= 1000 ? fx.rate.toLocaleString() : fx.rate}</p>
              <div className="mt-1 h-10">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={sparklines[fx.pair]}>
                    <Line type="monotone" dataKey="v" stroke={fx.color} strokeWidth={1.5} dot={false} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </motion.button>
          ))}
        </div>
      </motion.div>

      {/* Detail Chart + Converter Row */}
      <div className="grid gap-6 lg:grid-cols-[1.5fr_1fr]">
        {/* Detail Chart */}
        <motion.section initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}
          className="glass-card gradient-border rounded-[2rem] p-7">
          <div className="mb-6 flex items-start justify-between">
            <div>
              <h3 className="text-xl font-bold text-white">{selected.pair} — Trend</h3>
              <p className="text-sm text-slate-400">Rolling 12-period FX rate movement</p>
            </div>
            <div className="text-right">
              <p className="text-2xl font-black" style={{ color: selected.color }}>
                {selected.rate >= 1000 ? selected.rate.toLocaleString() : selected.rate}
              </p>
              <p className="text-[11px] font-bold" style={{ color: selected.pct >= 0 ? "#10b981" : "#ef4444" }}>
                {selected.pct >= 0 ? "+" : ""}{selected.pct}% today
              </p>
            </div>
          </div>
          <div className="h-[260px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={sparkData} margin={{ top: 5, right: 5, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="fxFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%"  stopColor={selected.color} stopOpacity={0.45} />
                    <stop offset="95%" stopColor={selected.color} stopOpacity={0.02} />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="rgba(255,255,255,0.04)" vertical={false} />
                <XAxis dataKey="i" axisLine={false} tickLine={false} tick={false} />
                <YAxis axisLine={false} tickLine={false}
                  domain={["auto", "auto"]}
                  tick={{ fontSize: 10, fill: "#94a3b8" }}
                  tickFormatter={v => v >= 1000 ? `${(v/1000).toFixed(1)}k` : v.toFixed(4)} />
                <Tooltip content={<GlassTooltip />} />
                <Area type="monotone" dataKey="v" stroke={selected.color} strokeWidth={2.5} fill="url(#fxFill)" dot={false} activeDot={{ r: 5, fill: "#fff", stroke: selected.color, strokeWidth: 2 }} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.section>

        {/* Converter */}
        <motion.section initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
          className="glass-card rounded-[2rem] p-7">
          <h3 className="mb-1 text-xl font-bold text-white">Currency Converter</h3>
          <p className="mb-6 text-sm text-slate-400">Live conversion between major currencies</p>
          <div className="space-y-4">
            <div>
              <label className="mb-1.5 block text-[10px] font-bold uppercase tracking-[0.25em] text-slate-500">Amount</label>
              <input type="number" value={amount} onChange={e => setAmount(Number(e.target.value))}
                className="w-full rounded-xl px-4 py-3 text-lg font-black" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="mb-1.5 block text-[10px] font-bold uppercase tracking-[0.25em] text-slate-500">From</label>
                <select value={fromCurr} onChange={e => setFromCurr(e.target.value)}
                  className="w-full rounded-xl px-3 py-3 text-sm font-bold">
                  {CURRENCIES.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
              <div>
                <label className="mb-1.5 block text-[10px] font-bold uppercase tracking-[0.25em] text-slate-500">To</label>
                <select value={toCurr} onChange={e => setToCurr(e.target.value)}
                  className="w-full rounded-xl px-3 py-3 text-sm font-bold">
                  {CURRENCIES.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
            </div>
            <div className="rounded-2xl p-5 text-center" style={{ background: "rgba(59,130,246,0.08)", border: "1px solid rgba(59,130,246,0.20)" }}>
              <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-slate-500 mb-1">{amount} {fromCurr} =</p>
              <p className="text-4xl font-black" style={{ color: "#3b82f6" }}>
                {getRateFor(fromCurr, toCurr)} <span className="text-xl">{toCurr}</span>
              </p>
            </div>
            <button onClick={() => { const tmp = fromCurr; setFromCurr(toCurr); setToCurr(tmp); }}
              className="btn-primary w-full rounded-xl py-3 text-sm font-bold tracking-widest uppercase">
              ⇄ Swap Currencies
            </button>
          </div>
        </motion.section>
      </div>

      {/* FX Exposure Impact Table */}
      <motion.section initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.35 }}
        className="glass-card rounded-[2rem] overflow-hidden">
        <div className="p-7">
          <h3 className="text-xl font-bold text-white">FX Exposure by Region</h3>
          <p className="text-sm text-slate-400">P&L impact from currency fluctuations across operational regions.</p>
        </div>
        <div className="overflow-x-auto px-7 pb-7">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-white/10">
                {["Region","Currency","Exposure","Daily Impact","Risk Level"].map(h => (
                  <th key={h} className="pb-3 pr-6 text-[10px] font-black uppercase tracking-[0.2em]"
                    style={{ color: "rgba(201,168,76,0.75)" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.04]">
              {IMPACT_ITEMS.map((row, i) => (
                <tr key={i} className="transition hover:bg-white/[0.02]">
                  <td className="py-4 pr-6 text-sm font-bold text-white">{row.region}</td>
                  <td className="py-4 pr-6"><span className="badge badge-blue">{row.currency}</span></td>
                  <td className="py-4 pr-6 text-sm text-slate-400">${row.exposure.toLocaleString()}</td>
                  <td className="py-4 pr-6">
                    <span className={`badge ${row.impact < 0 ? "badge-rose" : "badge-green"}`}>
                      {row.impact > 0 ? "+" : ""}${row.impact.toLocaleString()}
                    </span>
                  </td>
                  <td className="py-4">
                    <span className={`badge ${row.risk === "High" ? "badge-rose" : row.risk === "Medium" ? "badge-gold" : "badge-green"}`}>
                      {row.risk}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.section>
    </div>
  );
};
