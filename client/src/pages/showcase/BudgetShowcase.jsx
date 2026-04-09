import { motion } from "framer-motion";
import {
  ResponsiveContainer, Tooltip, BarChart, Bar, XAxis, YAxis, CartesianGrid, Cell,
} from "recharts";
import { GlassTooltip } from "./showcaseHelpers";

const deptData = [
  { dept: "Engineering", budget: 120000, actual: 98000 }, { dept: "Marketing", budget: 85000, actual: 92000 },
  { dept: "Sales", budget: 95000, actual: 87000 }, { dept: "Operations", budget: 110000, actual: 105000 },
  { dept: "HR", budget: 65000, actual: 58000 }, { dept: "Finance", budget: 45000, actual: 42000 },
];

const goals = [
  { name: "Cloud Migration Savings", target: 50000, current: 38500, color: "#10b981" },
  { name: "Travel Cost Reduction", target: 30000, current: 28200, color: "#3b82f6" },
  { name: "Subscription Audit", target: 15000, current: 15000, color: "#c9a84c" },
  { name: "Vendor Consolidation", target: 40000, current: 22000, color: "#8b5cf6" },
];

const gauges = [
  { dept: "Engineering", pct: 82, color: "#10b981" }, { dept: "Marketing", pct: 108, color: "#ef4444" },
  { dept: "Sales", pct: 92, color: "#3b82f6" }, { dept: "Operations", pct: 95, color: "#eab308" },
];

const RadialGauge = ({ pct, color, label, size = 100 }) => {
  const r = (size - 12) / 2;
  const circ = 2 * Math.PI * r;
  const offset = circ * (1 - Math.min(pct, 120) / 120);
  return (
    <div style={{ textAlign: "center" }}>
      <svg width={size} height={size} style={{ transform: "rotate(-90deg)" }}>
        <circle cx={size/2} cy={size/2} r={r} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth={8} />
        <motion.circle
          cx={size/2} cy={size/2} r={r} fill="none" stroke={color} strokeWidth={8}
          strokeLinecap="round" strokeDasharray={circ}
          initial={{ strokeDashoffset: circ }} animate={{ strokeDashoffset: offset }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          style={{ filter: `drop-shadow(0 0 6px ${color})` }}
        />
      </svg>
      <p style={{ fontSize: 18, fontWeight: 900, color, margin: "-60px 0 2px", position: "relative" }}>{pct}%</p>
      <p style={{ fontSize: 10, fontWeight: 700, color: "#94a3b8", margin: 0 }}>{label}</p>
    </div>
  );
};

export const BudgetShowcase = ({ color }) => (
  <div>
    {/* ── Budget vs Actuals ── */}
    <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
      style={{ background: "rgba(255,255,255,0.04)", border: `1px solid ${color}20`, borderRadius: 28, padding: 32, backdropFilter: "blur(24px)", marginBottom: 24 }}>
      <p style={{ fontSize: 18, fontWeight: 900, color: "#f1f5f9", marginBottom: 4 }}>Budget vs Actual Spend</p>
      <p style={{ fontSize: 12, color: "rgba(148,163,184,0.55)", marginBottom: 20 }}>Grouped comparison across all departments</p>
      <div style={{ height: 300 }}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={deptData} barGap={4}>
            <CartesianGrid stroke="rgba(255,255,255,0.05)" vertical={false} />
            <XAxis dataKey="dept" tick={{ fontSize: 10, fill: "#64748b" }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 9, fill: "#64748b" }} axisLine={false} tickLine={false} tickFormatter={v => `$${(v/1000).toFixed(0)}K`} />
            <Tooltip content={<GlassTooltip />} />
            <Bar dataKey="budget" fill={`${color}50`} radius={[8,8,0,0]} name="Budget" />
            <Bar dataKey="actual" radius={[8,8,0,0]} name="Actual">
              {deptData.map((d, i) => <Cell key={i} fill={d.actual > d.budget ? "#ef4444" : color} />)}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </motion.div>

    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))", gap: 24 }}>
      {/* ── Radial Gauges ── */}
      <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
        style={{ background: "rgba(255,255,255,0.04)", border: `1px solid ${color}20`, borderRadius: 28, padding: 28, backdropFilter: "blur(24px)" }}>
        <p style={{ fontSize: 15, fontWeight: 800, color: "#f1f5f9", marginBottom: 20 }}>Utilization Gauges</p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 24, justifyItems: "center" }}>
          {gauges.map(g => <RadialGauge key={g.dept} pct={g.pct} color={g.color} label={g.dept} />)}
        </div>
      </motion.div>

      {/* ── Goals Progress ── */}
      <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}
        style={{ background: "rgba(255,255,255,0.04)", border: `1px solid ${color}20`, borderRadius: 28, padding: 28, backdropFilter: "blur(24px)" }}>
        <p style={{ fontSize: 15, fontWeight: 800, color: "#f1f5f9", marginBottom: 20 }}>Savings Goals</p>
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          {goals.map(g => {
            const pct = Math.round((g.current / g.target) * 100);
            return (
              <div key={g.name}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                  <span style={{ fontSize: 12, fontWeight: 700, color: "#e2e8f0" }}>{g.name}</span>
                  <span style={{ fontSize: 12, fontWeight: 800, color: g.color }}>{pct}%</span>
                </div>
                <div style={{ height: 10, borderRadius: 99, background: "rgba(255,255,255,0.06)", overflow: "hidden" }}>
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${Math.min(pct, 100)}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.2, ease: "easeOut" }}
                    style={{ height: "100%", borderRadius: 99, background: `linear-gradient(90deg, ${g.color}, ${g.color}cc)`, boxShadow: `0 0 12px ${g.color}40` }}
                  />
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", marginTop: 3 }}>
                  <span style={{ fontSize: 9, color: "#64748b" }}>${(g.current / 1000).toFixed(1)}K saved</span>
                  <span style={{ fontSize: 9, color: "#64748b" }}>Target: ${(g.target / 1000).toFixed(0)}K</span>
                </div>
              </div>
            );
          })}
        </div>
      </motion.div>
    </div>
  </div>
);
