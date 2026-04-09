import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Tooltip,
  Cell, RadialBarChart, RadialBar, PieChart, Pie, Legend
} from "recharts";
import { useTheme } from "../state/ThemeContext";

const budgetData = [
  { category: "Travel",      budget: 15000, actual: 12800, color: "#c9a84c" },
  { category: "Software",    budget: 8000,  actual: 9200,  color: "#f43f5e" },
  { category: "Marketing",   budget: 20000, actual: 17500, color: "#3b82f6" },
  { category: "HR & Payroll",budget: 45000, actual: 44100, color: "#10b981" },
  { category: "Operations",  budget: 12000, actual: 10200, color: "#8b5cf6" },
  { category: "Consulting",  budget: 18000, actual: 21000, color: "#f97316" },
];

const radialData = [
  { name: "Marketing",   value: 87,  fill: "#3b82f6" },
  { name: "Travel",      value: 85,  fill: "#c9a84c" },
  { name: "Operations",  value: 85,  fill: "#8b5cf6" },
  { name: "HR",          value: 98,  fill: "#10b981" },
  { name: "Software",    value: 115, fill: "#f43f5e" },
  { name: "Consulting",  value: 117, fill: "#f97316" },
];

const goals = [
  { id: 1, label: "Reduce Travel Spend by 10%",    progress: 72, target: 100, color: "#c9a84c", due: "Jun 2026" },
  { id: 2, label: "Cap Software at $8k/mo",         progress: 115, target: 100, color: "#f43f5e", due: "Mar 2026" },
  { id: 3, label: "Zero-base Marketing Budget",     progress: 44, target: 100, color: "#3b82f6", due: "Dec 2026" },
  { id: 4, label: "Consulting Cost Ceiling $18k",   progress: 90, target: 100, color: "#8b5cf6", due: "Sep 2026" },
];

const GlassTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={{
      background: "rgba(10,12,18,0.95)", border: "1px solid rgba(201,168,76,0.35)",
      borderRadius: "1rem", padding: "12px 16px", backdropFilter: "blur(20px)",
      boxShadow: "0 8px 32px rgba(0,0,0,0.5)", color: "#e2e8f0", fontSize: "12px"
    }}>
      {label && <p style={{ color: "#c9a84c", fontWeight: 700, marginBottom: 4 }}>{label}</p>}
      {payload.map((p, i) => (
        <p key={i} style={{ color: p.fill || p.color || "#c9a84c", fontWeight: 600 }}>
          {p.name}: <strong>${Number(p.value).toLocaleString()}</strong>
        </p>
      ))}
    </div>
  );
};

const totBudget = budgetData.reduce((s, r) => s + r.budget, 0);
const totActual = budgetData.reduce((s, r) => s + r.actual, 0);
const variance = totActual - totBudget;

export const BudgetPlannerPage = () => {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const [newGoal, setNewGoal] = useState("");
  const [goals_, setGoals] = useState(goals);
  const [addMode, setAddMode] = useState(false);

  const overBudget = budgetData.filter(r => r.actual > r.budget);
  const underBudget = budgetData.filter(r => r.actual <= r.budget);

  return (
    <div className="space-y-8 pb-12">
      {/* Header */}
      <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
        <motion.div initial={{ opacity: 0, x: -24 }} animate={{ opacity: 1, x: 0 }}>
          <p className="badge badge-green mb-2">Financial Planning</p>
          <h2 className="text-4xl font-black tracking-tight" style={{
            background: "linear-gradient(135deg, #f1f5f9 20%, #10b981, #3b82f6)",
            WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text"
          }}>
            Budget Planner
          </h2>
          <p className="mt-1 text-slate-400">Track budget allocations, actuals, and savings goals in real-time.</p>
        </motion.div>

        {/* KPI Strip */}
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
          className="flex gap-3 flex-wrap">
          {[
            { label: "Total Budget", value: `$${(totBudget/1000).toFixed(0)}k`, color: "#c9a84c" },
            { label: "Total Actual", value: `$${(totActual/1000).toFixed(0)}k`, color: "#3b82f6" },
            { label: "Variance",     value: `${variance > 0 ? "+" : ""}$${(variance/1000).toFixed(1)}k`, color: variance > 0 ? "#ef4444" : "#10b981" },
          ].map(({ label, value, color }) => (
            <div key={label} className="glass-card gradient-border rounded-2xl px-5 py-4 text-center">
              <p className="text-xl font-black" style={{ color }}>{value}</p>
              <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-slate-500">{label}</p>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Budget vs Actuals Chart */}
      <motion.section initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
        className="glass-card gradient-border rounded-[2.5rem] p-8">
        <h3 className="mb-1 text-xl font-bold text-white">Budget vs. Actuals</h3>
        <p className="mb-8 text-sm text-slate-400">Monthly category-level comparison. Red bars exceed budget allocation.</p>
        <div className="h-[360px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={budgetData} margin={{ top: 10, right: 16, left: 0, bottom: 0 }} barCategoryGap="24%">
              <CartesianGrid stroke="rgba(255,255,255,0.04)" vertical={false} />
              <XAxis dataKey="category" axisLine={false} tickLine={false}
                tick={{ fontSize: 10, fontWeight: 700, fill: isDark ? "#94a3b8" : "#475569" }} />
              <YAxis axisLine={false} tickLine={false}
                tickFormatter={v => `$${(v/1000).toFixed(0)}k`}
                tick={{ fontSize: 10, fontWeight: 700, fill: isDark ? "#94a3b8" : "#475569" }} />
              <Tooltip content={<GlassTooltip />} cursor={{ fill: "rgba(255,255,255,0.04)" }} />
              <Bar dataKey="budget" name="Budget" radius={[6,6,0,0]} barSize={18}>
                {budgetData.map((e, i) => <Cell key={i} fill={e.color} fillOpacity={0.35} />)}
              </Bar>
              <Bar dataKey="actual" name="Actual" radius={[6,6,0,0]} barSize={18}>
                {budgetData.map((e, i) => (
                  <Cell key={i} fill={e.actual > e.budget ? "#ef4444" : e.color} fillOpacity={0.90} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="mt-2 flex gap-6 justify-center">
          <div className="flex items-center gap-2"><span className="h-3 w-5 rounded" style={{ background: "rgba(201,168,76,0.35)" }} /><span className="text-[11px] font-semibold text-slate-400">Budget</span></div>
          <div className="flex items-center gap-2"><span className="h-3 w-5 rounded" style={{ background: "#10b981" }} /><span className="text-[11px] font-semibold text-slate-400">Actual (Under)</span></div>
          <div className="flex items-center gap-2"><span className="h-3 w-5 rounded" style={{ background: "#ef4444" }} /><span className="text-[11px] font-semibold text-slate-400">Actual (Over)</span></div>
        </div>
      </motion.section>

      {/* Radial + Goals Row */}
      <div className="grid gap-6 lg:grid-cols-[1fr_1.3fr]">
        {/* Radial Utilization */}
        <motion.section initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
          className="glass-card rounded-[2rem] p-7">
          <h3 className="mb-1 text-xl font-bold text-white">Budget Utilization %</h3>
          <p className="mb-6 text-sm text-slate-400">Radial gauge per category — over 100% = exceeded</p>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <RadialBarChart cx="50%" cy="50%" innerRadius="25%" outerRadius="95%"
                data={radialData} startAngle={180} endAngle={-180}>
                <RadialBar minAngle={6} background={{ fill: "rgba(255,255,255,0.05)" }}
                  clockWise dataKey="value" cornerRadius={6} label={false} />
                <Tooltip content={({ active, payload }) => {
                  if (!active || !payload?.length) return null;
                  const d = payload[0];
                  return (
                    <div style={{ background: "rgba(10,12,18,0.92)", border: "1px solid rgba(201,168,76,0.30)", borderRadius: "12px", padding: "10px 14px", fontSize: "12px", color: "#e2e8f0" }}>
                      <p style={{ color: d.payload?.fill, fontWeight: 700 }}>{d.payload?.name}</p>
                      <p>{d.value}% utilized</p>
                    </div>
                  );
                }} />
                <Legend iconType="circle" formatter={v => <span className="text-[10px] font-bold text-slate-400">{v}</span>} />
              </RadialBarChart>
            </ResponsiveContainer>
          </div>
        </motion.section>

        {/* Goals */}
        <motion.section initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}
          className="glass-card rounded-[2rem] p-7">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <h3 className="text-xl font-bold text-white">Financial Goals</h3>
              <p className="text-sm text-slate-400">Track savings targets & spending limits</p>
            </div>
            <button onClick={() => setAddMode(!addMode)}
              className="btn-primary rounded-xl px-4 py-2 text-xs font-bold uppercase tracking-wider">
              {addMode ? "Cancel" : "+ Goal"}
            </button>
          </div>

          <AnimatePresence>
            {addMode && (
              <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }}>
                <div className="mb-4 flex gap-3">
                  <input
                    value={newGoal}
                    onChange={e => setNewGoal(e.target.value)}
                    placeholder="Enter goal description…"
                    className="flex-1 rounded-xl px-4 py-2.5 text-sm"
                  />
                  <button onClick={() => {
                    if (!newGoal.trim()) return;
                    setGoals(g => [...g, { id: Date.now(), label: newGoal, progress: 0, target: 100, color: "#8b5cf6", due: "TBD" }]);
                    setNewGoal(""); setAddMode(false);
                  }} className="btn-primary rounded-xl px-5 py-2.5 text-sm font-bold">Add</button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="space-y-4">
            {goals_.map((g) => {
              const pct = Math.min(g.progress, 100);
              const exceeded = g.progress > 100;
              return (
                <div key={g.id} className="rounded-2xl p-4" style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.07)" }}>
                  <div className="mb-2 flex items-center justify-between">
                    <p className="text-sm font-bold text-white">{g.label}</p>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] text-slate-500">Due {g.due}</span>
                      <span className={`badge ${exceeded ? "badge-rose" : "badge-green"}`}>
                        {g.progress}%
                      </span>
                    </div>
                  </div>
                  <div className="h-2 w-full rounded-full" style={{ background: "rgba(255,255,255,0.07)" }}>
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${pct}%` }}
                      transition={{ duration: 1, ease: "easeOut", delay: 0.3 }}
                      className="h-full rounded-full"
                      style={{ background: exceeded ? "#ef4444" : g.color, boxShadow: `0 0 12px ${g.color}50` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </motion.section>
      </div>

      {/* Summary Table */}
      <motion.section initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}
        className="glass-card rounded-[2rem] overflow-hidden">
        <div className="p-7">
          <h3 className="text-xl font-bold text-white">Budget Breakdown Table</h3>
          <div className="mt-2 flex gap-4">
            <span className="badge badge-rose">Over Budget: {overBudget.length}</span>
            <span className="badge badge-green">Under Budget: {underBudget.length}</span>
          </div>
        </div>
        <div className="overflow-x-auto px-7 pb-7">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-white/10">
                {["Category","Budget","Actual","Variance","Utilization"].map(h => (
                  <th key={h} className="pb-3 pr-6 text-[10px] font-black uppercase tracking-[0.2em]"
                    style={{ color: "rgba(201,168,76,0.75)" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.04]">
              {budgetData.map((row, i) => {
                const v = row.actual - row.budget;
                const pct = Math.round((row.actual / row.budget) * 100);
                return (
                  <tr key={i} className="transition hover:bg-white/[0.02]">
                    <td className="py-4 pr-6">
                      <div className="flex items-center gap-2">
                        <span className="h-2 w-2 rounded-full" style={{ background: row.color }} />
                        <span className="text-sm font-bold text-white">{row.category}</span>
                      </div>
                    </td>
                    <td className="py-4 pr-6 text-sm text-slate-400">${row.budget.toLocaleString()}</td>
                    <td className="py-4 pr-6 text-sm font-black text-white">${row.actual.toLocaleString()}</td>
                    <td className="py-4 pr-6">
                      <span className={`badge ${v > 0 ? "badge-rose" : "badge-green"}`}>
                        {v > 0 ? "+" : ""}${v.toLocaleString()}
                      </span>
                    </td>
                    <td className="py-4">
                      <div className="flex items-center gap-3">
                        <div className="h-1.5 w-20 rounded-full" style={{ background: "rgba(255,255,255,0.06)" }}>
                          <div className="h-full rounded-full" style={{ width: `${Math.min(pct, 100)}%`, background: pct > 100 ? "#ef4444" : row.color }} />
                        </div>
                        <span className="text-sm font-black" style={{ color: pct > 100 ? "#ef4444" : row.color }}>{pct}%</span>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </motion.section>
    </div>
  );
};
