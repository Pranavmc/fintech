import { useState } from "react";
import { motion } from "framer-motion";
import {
  AreaChart, Area, BarChart, Bar, RadarChart, Radar, PolarGrid,
  PolarAngleAxis, PolarRadiusAxis, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, ResponsiveContainer, Tooltip, Legend
} from "recharts";
import { useTheme } from "../state/ThemeContext";

const KPI_DATA = [
  { label: "Total Spend",       value: "$1.24M",    delta: "+4.2%",  up: true,  color: "#c9a84c" },
  { label: "Risk Score",        value: "62/100",    delta: "-3pts",  up: false, color: "#f43f5e" },
  { label: "Policy Violations", value: "7",         delta: "-2",     up: false, color: "#8b5cf6" },
  { label: "Anomalies Caught",  value: "5",         delta: "+1",     up: true,  color: "#10b981" },
  { label: "Budget Var.",       value: "+$9.4k",    delta: "+0.8%",  up: true,  color: "#f97316" },
  { label: "Compliance Score",  value: "94.1%",     delta: "+1.2%",  up: true,  color: "#06b6d4" },
];

const TREND_DATA = [
  { month: "Jul", spend: 88000, risk: 55, forecast: null },
  { month: "Aug", spend: 95000, risk: 62, forecast: null },
  { month: "Sep", spend: 87000, risk: 48, forecast: null },
  { month: "Oct", spend: 102000,risk: 70, forecast: null },
  { month: "Nov", spend: 110000,risk: 65, forecast: null },
  { month: "Dec", spend: 98000, risk: 58, forecast: null },
  { month: "Jan", spend: 105000,risk: 61, forecast: 108000 },
  { month: "Feb", spend: null,  risk: null, forecast: 112000 },
  { month: "Mar", spend: null,  risk: null, forecast: 115000 },
];

const PIE_DATA = [
  { name: "Travel",    value: 22, color: "#c9a84c" },
  { name: "Software",  value: 18, color: "#3b82f6" },
  { name: "Marketing", value: 30, color: "#10b981" },
  { name: "HR",        value: 20, color: "#8b5cf6" },
  { name: "Other",     value: 10, color: "#f97316" },
];

const RADAR_DATA = [
  { cat: "Credit",     score: 68 },
  { cat: "Market",     score: 45 },
  { cat: "Liquidity",  score: 82 },
  { cat: "Ops",        score: 37 },
  { cat: "Compliance", score: 91 },
  { cat: "Cyber",      score: 53 },
];

const DEPT_SPEND = [
  { dept: "Engineering", q1: 42000, q2: 48000, q3: 51000, q4: 55000 },
  { dept: "Sales",       q1: 28000, q2: 31000, q3: 34000, q4: 37000 },
  { dept: "Operations",  q1: 19000, q2: 22000, q3: 20000, q4: 24000 },
  { dept: "Marketing",   q1: 35000, q2: 38000, q3: 42000, q4: 45000 },
];

const GlassTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={{ background: "rgba(10,12,18,0.95)", border: "1px solid rgba(201,168,76,0.35)", borderRadius: "1rem", padding: "12px 16px", backdropFilter: "blur(20px)", boxShadow: "0 8px 32px rgba(0,0,0,0.5)", color: "#e2e8f0", fontSize: "12px" }}>
      {label && <p style={{ color: "#c9a84c", fontWeight: 700, marginBottom: 4 }}>{label}</p>}
      {payload.map((p, i) => (
        <p key={i} style={{ color: p.color || p.stroke || "#c9a84c", fontWeight: 600 }}>
          {p.name}: <strong>{typeof p.value === "number" && p.value > 1000 ? `$${p.value.toLocaleString()}` : p.value}</strong>
        </p>
      ))}
    </div>
  );
};

export const ExecutiveReportPage = () => {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const [period, setPeriod] = useState("Q4 2025");

  return (
    <div className="space-y-8 pb-12">
      {/* Header */}
      <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
        <motion.div initial={{ opacity: 0, x: -24 }} animate={{ opacity: 1, x: 0 }}>
          <p className="badge badge-gold mb-2">Executive Summary</p>
          <h2 className="text-4xl font-black tracking-tight" style={{
            background: "linear-gradient(135deg, #f1f5f9 20%, #c9a84c, #8b5cf6)",
            WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text"
          }}>
            Executive Report
          </h2>
          <p className="mt-1 text-slate-400">Board-level overview of financial health, risk posture, and KPIs.</p>
        </motion.div>

        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
          className="flex items-center gap-3">
          <div className="flex gap-2">
            {["Q2 2025","Q3 2025","Q4 2025"].map(p => (
              <button key={p} onClick={() => setPeriod(p)}
                className="rounded-xl px-4 py-2 text-[11px] font-bold uppercase tracking-wider transition"
                style={{
                  background: period === p ? "rgba(201,168,76,0.20)" : "rgba(255,255,255,0.04)",
                  border: `1px solid ${period === p ? "rgba(201,168,76,0.50)" : "rgba(255,255,255,0.08)"}`,
                  color: period === p ? "#e8c97e" : "#64748b",
                }}>
                {p}
              </button>
            ))}
          </div>
          <button className="btn-primary rounded-xl px-5 py-2.5 text-xs font-bold uppercase tracking-wider">
            ↓ Export PDF
          </button>
        </motion.div>
      </div>

      {/* KPI Grid */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }}
        className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
        {KPI_DATA.map(({ label, value, delta, up, color }, i) => (
          <motion.div
            key={label}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 + i * 0.06 }}
            className="glass-card rounded-2xl p-5"
            style={{ borderTop: `2px solid ${color}50` }}
          >
            <p className="text-[9px] font-black uppercase tracking-[0.3em] text-slate-500">{label}</p>
            <p className="mt-2 text-2xl font-black" style={{ color }}>{value}</p>
            <p className="mt-1 text-[10px] font-bold" style={{ color: up ? "#10b981" : "#f43f5e" }}>
              {up ? "↑" : "↓"} {delta}
            </p>
          </motion.div>
        ))}
      </motion.div>

      {/* Main Trend */}
      <motion.section initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}
        className="glass-card gradient-border rounded-[2.5rem] p-8">
        <div className="mb-8 flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
          <div>
            <h3 className="text-xl font-bold text-white">Spend & Risk Trend</h3>
            <p className="text-sm text-slate-400">7-month historical + 3-month forward projection</p>
          </div>
          <div className="flex gap-5">
            <div className="flex items-center gap-2"><span className="h-3 w-3 rounded-full bg-amber-400" /><span className="text-[11px] text-slate-400">Spend</span></div>
            <div className="flex items-center gap-2"><span className="h-3 w-3 rounded-full" style={{ background: "#3b82f6" }} /><span className="text-[11px] text-slate-400">Forecast</span></div>
            <div className="flex items-center gap-2"><span className="h-3 w-3 rounded-full" style={{ background: "#f43f5e" }} /><span className="text-[11px] text-slate-400">Risk Score</span></div>
          </div>
        </div>
        <div className="h-[320px]">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={TREND_DATA} margin={{ top: 5, right: 10, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="spendG" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%"  stopColor="#c9a84c" stopOpacity={0.5} />
                  <stop offset="95%" stopColor="#c9a84c" stopOpacity={0.02} />
                </linearGradient>
                <linearGradient id="foreG" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%"  stopColor="#3b82f6" stopOpacity={0.5} />
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0.02} />
                </linearGradient>
              </defs>
              <CartesianGrid stroke="rgba(255,255,255,0.04)" vertical={false} />
              <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 11, fontWeight: 700, fill: isDark ? "#94a3b8" : "#475569" }} />
              <YAxis yAxisId="spend" axisLine={false} tickLine={false} tickFormatter={v => `$${(v/1000).toFixed(0)}k`} tick={{ fontSize: 10, fill: isDark ? "#94a3b8" : "#475569" }} />
              <YAxis yAxisId="risk" orientation="right" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: "#94a3b8" }} domain={[0, 100]} />
              <Tooltip content={<GlassTooltip />} />
              <Area yAxisId="spend" type="monotone" dataKey="spend" name="Spend" stroke="#c9a84c" strokeWidth={2.5} fill="url(#spendG)" connectNulls dot={false} activeDot={{ r: 5 }} />
              <Area yAxisId="spend" type="monotone" dataKey="forecast" name="Forecast" stroke="#3b82f6" strokeWidth={2} strokeDasharray="6 3" fill="url(#foreG)" connectNulls dot={false} />
              <Area yAxisId="risk" type="monotone" dataKey="risk" name="Risk Score" stroke="#f43f5e" strokeWidth={2} fill="none" connectNulls dot={false} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </motion.section>

      {/* 3-Column Charts */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Pie */}
        <motion.section initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
          className="glass-card rounded-[2rem] p-7">
          <h3 className="mb-1 text-xl font-bold text-white">Spend Mix</h3>
          <p className="mb-6 text-sm text-slate-400">Category allocation %</p>
          <div className="h-[260px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={PIE_DATA} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={60} outerRadius={95} paddingAngle={5} stroke="none">
                  {PIE_DATA.map((e, i) => <Cell key={i} fill={e.color} />)}
                </Pie>
                <Tooltip content={<GlassTooltip />} />
                <Legend iconType="circle" formatter={v => <span className="text-[10px] font-bold text-slate-400">{v}</span>} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </motion.section>

        {/* Radar */}
        <motion.section initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}
          className="glass-card rounded-[2rem] p-7">
          <h3 className="mb-1 text-xl font-bold text-white">Risk Profile</h3>
          <p className="mb-6 text-sm text-slate-400">Multi-dimensional risk radar</p>
          <div className="h-[260px]">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={RADAR_DATA}>
                <PolarGrid stroke="rgba(255,255,255,0.08)" />
                <PolarAngleAxis dataKey="cat" tick={{ fontSize: 10, fontWeight: 700, fill: "#94a3b8" }} />
                <PolarRadiusAxis domain={[0, 100]} tick={false} axisLine={false} />
                <Radar dataKey="score" stroke="#c9a84c" fill="#c9a84c" fillOpacity={0.25} strokeWidth={2} />
                <Tooltip content={<GlassTooltip />} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </motion.section>

        {/* Dept Stacked Bars */}
        <motion.section initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
          className="glass-card rounded-[2rem] p-7">
          <h3 className="mb-1 text-xl font-bold text-white">Dept Spend QoQ</h3>
          <p className="mb-6 text-sm text-slate-400">Quarterly breakdown by department</p>
          <div className="h-[260px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={DEPT_SPEND} layout="vertical" margin={{ left: 10, right: 10 }}>
                <XAxis type="number" hide />
                <YAxis type="category" dataKey="dept" axisLine={false} tickLine={false}
                  tick={{ fontSize: 10, fontWeight: 700, fill: isDark ? "#94a3b8" : "#475569" }} width={80} />
                <Tooltip content={<GlassTooltip />} cursor={{ fill: "rgba(255,255,255,0.04)" }} />
                <Bar dataKey="q1" name="Q1" stackId="a" fill="#c9a84c" radius={0} barSize={14} />
                <Bar dataKey="q2" name="Q2" stackId="a" fill="#3b82f6" radius={0} barSize={14} />
                <Bar dataKey="q3" name="Q3" stackId="a" fill="#10b981" radius={0} barSize={14} />
                <Bar dataKey="q4" name="Q4" stackId="a" fill="#8b5cf6" radius={[0,4,4,0]} barSize={14} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.section>
      </div>

      {/* Print Footer */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}
        className="glass-card gradient-border rounded-2xl px-7 py-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-[10px] font-black uppercase tracking-[0.35em]" style={{ color: "rgba(201,168,76,0.60)" }}>Confidential · Board Report</p>
            <p className="mt-1 text-sm text-slate-400">Period: <strong className="text-white">{period}</strong> · Generated: March 2026 · Secure FinTech Platform</p>
          </div>
          <div className="flex gap-3">
            <button className="btn-primary rounded-xl px-6 py-2.5 text-xs font-bold uppercase tracking-wider">↓ Export PDF</button>
            <button className="rounded-xl px-6 py-2.5 text-xs font-bold uppercase tracking-wider transition"
              style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.12)", color: "#94a3b8" }}>
              Share →
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
