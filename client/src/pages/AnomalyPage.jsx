import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ScatterChart, Scatter, XAxis, YAxis, ZAxis, CartesianGrid,
  ResponsiveContainer, Tooltip, Cell, LineChart, Line,
  ReferenceLine, Area, AreaChart
} from "recharts";
import { useTheme } from "../state/ThemeContext";

const generateTimeline = () => {
  const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
  return months.map((m, i) => ({
    month: m,
    spend: Math.floor(8000 + Math.random() * 4000),
    anomaly: i === 3 || i === 7 || i === 10
      ? Math.floor(18000 + Math.random() * 5000)
      : null,
    baseline: 10000,
  }));
};

const anomalyEvents = [
  { id: 1, date: "Apr 15", amount: 22450, category: "Travel", confidence: 97, severity: "Critical", user: "J. Hoffman", reason: "3× monthly average in single transaction" },
  { id: 2, date: "Aug 03", amount: 18320, category: "Software", confidence: 89, severity: "High", user: "A. Patel", reason: "Unusual vendor, off-hours purchase" },
  { id: 3, date: "Nov 22", amount: 19100, category: "Consulting", confidence: 93, severity: "High", user: "M. Rao", reason: "Split payment pattern detected" },
  { id: 4, date: "Feb 08", amount: 4200,  category: "Meals",     confidence: 72, severity: "Medium", user: "R. Smith", reason: "Exceeds per-diem allowance" },
  { id: 5, date: "Jun 17", amount: 3800,  category: "Office",    confidence: 65, severity: "Low",    user: "T. Chen",  reason: "Category mismatch detected" },
];

const scatterPoints = [
  ...Array.from({ length: 40 }, (_, i) => ({
    x: 10 + Math.random() * 30, y: 5000 + Math.random() * 8000,
    type: "normal", color: "#3b82f6"
  })),
  { x: 82, y: 22450, type: "anomaly", color: "#ef4444", label: "Apr Event" },
  { x: 75, y: 18320, type: "anomaly", color: "#f97316", label: "Aug Event" },
  { x: 79, y: 19100, type: "anomaly", color: "#f43f5e", label: "Nov Event" },
  { x: 52, y: 4200,  type: "medium",  color: "#fbbf24", label: "Feb Flag" },
  { x: 44, y: 3800,  type: "medium",  color: "#fbbf24", label: "Jun Flag" },
];

const SEVERITY_CONFIG = {
  Critical: { color: "#ef4444", badge: "badge-rose" },
  High:     { color: "#f97316", badge: "badge-rose" },
  Medium:   { color: "#fbbf24", badge: "badge-gold" },
  Low:      { color: "#10b981", badge: "badge-green" },
};

const GlassTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={{
      background: "rgba(10,12,18,0.95)", border: "1px solid rgba(201,168,76,0.35)",
      borderRadius: "1rem", padding: "12px 16px", backdropFilter: "blur(20px)",
      boxShadow: "0 8px 32px rgba(0,0,0,0.5)", color: "#e2e8f0", fontSize: "12px"
    }}>
      {payload.map((p, i) => (
        <p key={i} style={{ color: p.color || "#c9a84c", fontWeight: 600 }}>
          {p.name}: <strong>${Number(p.value).toLocaleString()}</strong>
        </p>
      ))}
    </div>
  );
};

export const AnomalyPage = () => {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const [timelineData] = useState(generateTimeline);
  const [selected, setSelected] = useState(null);
  const [filter, setFilter] = useState("All");

  const filtered = filter === "All"
    ? anomalyEvents
    : anomalyEvents.filter(e => e.severity === filter);

  return (
    <div className="space-y-8 pb-12">
      {/* Header */}
      <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
        <motion.div initial={{ opacity: 0, x: -24 }} animate={{ opacity: 1, x: 0 }}>
          <p className="badge badge-violet mb-2">AI Detection Engine</p>
          <h2 className="text-4xl font-black tracking-tight" style={{
            background: "linear-gradient(135deg, #f1f5f9 20%, #8b5cf6, #f43f5e)",
            WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text"
          }}>
            Anomaly Detector
          </h2>
          <p className="mt-1 text-slate-400">ML-powered detection of irregular spending patterns & fraud signals.</p>
        </motion.div>

        {/* Stats Row */}
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
          className="flex gap-3">
          {[
            { label: "Anomalies", value: "5", color: "#f43f5e" },
            { label: "Flagged $",  value: "$67.9k", color: "#f97316" },
            { label: "Accuracy",   value: "94.2%",  color: "#10b981" },
          ].map(({ label, value, color }) => (
            <div key={label} className="glass-card rounded-2xl px-5 py-4 text-center">
              <p className="text-lg font-black" style={{ color }}>{value}</p>
              <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-slate-500">{label}</p>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Timeline Anomaly Chart */}
      <motion.section initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
        className="glass-card gradient-border rounded-[2.5rem] p-8">
        <h3 className="mb-1 text-xl font-bold text-white">Spend Timeline with Anomaly Flags</h3>
        <p className="mb-8 text-sm text-slate-400">Baseline baseline vs. actual spend — red spikes indicate detected anomalies.</p>
        <div className="h-[360px]">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={timelineData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="spendGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%"  stopColor="#3b82f6" stopOpacity={0.5} />
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0.02} />
                </linearGradient>
                <linearGradient id="anomGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%"  stopColor="#ef4444" stopOpacity={0.7} />
                  <stop offset="95%" stopColor="#ef4444" stopOpacity={0.05} />
                </linearGradient>
              </defs>
              <CartesianGrid stroke="rgba(255,255,255,0.04)" vertical={false} />
              <XAxis dataKey="month" axisLine={false} tickLine={false}
                tick={{ fontSize: 11, fontWeight: 700, fill: isDark ? "#94a3b8" : "#475569" }} />
              <YAxis axisLine={false} tickLine={false}
                tickFormatter={v => `$${(v/1000).toFixed(0)}k`}
                tick={{ fontSize: 11, fontWeight: 700, fill: isDark ? "#94a3b8" : "#475569" }} />
              <Tooltip content={<GlassTooltip />} />
              <ReferenceLine y={10000} stroke="rgba(201,168,76,0.40)" strokeDasharray="6 3" label={{ value: "Baseline", fill: "rgba(201,168,76,0.60)", fontSize: 10, fontWeight: 700 }} />
              <Area type="monotone" dataKey="spend" name="Normal Spend" stroke="#3b82f6" strokeWidth={2.5} fill="url(#spendGrad)" dot={false} activeDot={{ r: 5, fill: "#3b82f6" }} />
              <Area type="monotone" dataKey="anomaly" name="Anomaly" stroke="#ef4444" strokeWidth={3} fill="url(#anomGrad)" dot={{ r: 7, fill: "#ef4444", stroke: "#fff", strokeWidth: 2 }} activeDot={{ r: 9 }} connectNulls={false} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </motion.section>

      {/* Scatter + Events */}
      <div className="grid gap-6 lg:grid-cols-[1fr_1.4fr]">
        {/* Scatter */}
        <motion.section initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
          className="glass-card rounded-[2rem] p-7">
          <h3 className="mb-1 text-xl font-bold text-white">Outlier Scatter Plot</h3>
          <p className="mb-6 text-sm text-slate-400">Risk score vs. transaction amount</p>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <ScatterChart margin={{ top: 10, right: 20, bottom: 10, left: 0 }}>
                <CartesianGrid stroke="rgba(255,255,255,0.04)" />
                <XAxis type="number" dataKey="x" name="Risk Score" domain={[0, 100]}
                  tick={{ fontSize: 10, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
                <YAxis type="number" dataKey="y" name="Amount ($)"
                  tickFormatter={v => `$${(v/1000).toFixed(0)}k`}
                  tick={{ fontSize: 10, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
                <ZAxis range={[40, 160]} />
                <Tooltip content={<GlassTooltip />} cursor={{ strokeDasharray: "4 4", stroke: "rgba(255,255,255,0.10)" }} />
                <Scatter data={scatterPoints}>
                  {scatterPoints.map((p, i) => <Cell key={i} fill={p.color} fillOpacity={p.type === "normal" ? 0.55 : 0.9} />)}
                </Scatter>
              </ScatterChart>
            </ResponsiveContainer>
          </div>
        </motion.section>

        {/* Event List */}
        <motion.section initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}
          className="glass-card rounded-[2rem] p-7">
          <div className="mb-5 flex items-center justify-between">
            <h3 className="text-xl font-bold text-white">Flagged Events</h3>
            <div className="flex gap-2">
              {["All","Critical","High","Medium","Low"].map(f => (
                <button key={f} onClick={() => setFilter(f)}
                  className="rounded-xl px-3 py-1 text-[10px] font-bold uppercase tracking-wider transition"
                  style={{
                    background: filter === f ? "rgba(139,92,246,0.25)" : "rgba(255,255,255,0.04)",
                    border: `1px solid ${filter === f ? "rgba(139,92,246,0.50)" : "rgba(255,255,255,0.08)"}`,
                    color: filter === f ? "#c4b5fd" : "#64748b"
                  }}>
                  {f}
                </button>
              ))}
            </div>
          </div>
          <div className="space-y-3 overflow-y-auto" style={{ maxHeight: 340 }}>
            <AnimatePresence>
              {filtered.map((ev) => {
                const { color, badge } = SEVERITY_CONFIG[ev.severity];
                return (
                  <motion.div
                    key={ev.id}
                    layout
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    onClick={() => setSelected(selected?.id === ev.id ? null : ev)}
                    className="cursor-pointer rounded-2xl p-4 transition-all"
                    style={{
                      background: selected?.id === ev.id ? `${color}12` : "rgba(255,255,255,0.03)",
                      border: `1px solid ${selected?.id === ev.id ? color + "50" : "rgba(255,255,255,0.07)"}`,
                    }}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-sm font-black text-white">${ev.amount.toLocaleString()} — {ev.category}</p>
                        <p className="mt-0.5 text-[11px] text-slate-500">{ev.date} · {ev.user}</p>
                      </div>
                      <div className="flex flex-col items-end gap-1">
                        <span className={`badge ${badge}`}>{ev.severity}</span>
                        <span className="text-[10px] font-bold" style={{ color: "#10b981" }}>{ev.confidence}% conf.</span>
                      </div>
                    </div>
                    <AnimatePresence>
                      {selected?.id === ev.id && (
                        <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }}
                          className="mt-3 rounded-xl px-3 py-2"
                          style={{ background: "rgba(255,255,255,0.04)", borderTop: "1px solid rgba(255,255,255,0.06)" }}>
                          <p className="text-[11px] text-slate-400"><strong style={{ color }}>Reason:</strong> {ev.reason}</p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        </motion.section>
      </div>
    </div>
  );
};
