import { motion } from "framer-motion";
import { useState } from "react";
import {
  ResponsiveContainer, Tooltip, AreaChart, Area, CartesianGrid, XAxis, YAxis,
  ScatterChart, Scatter, Cell,
} from "recharts";
import { GlassTooltip } from "./showcaseHelpers";

const spendData = Array.from({ length: 30 }, (_, i) => {
  const isAnomaly = i === 7 || i === 14 || i === 22;
  return { day: i + 1, spend: Math.floor(Math.random() * 4000 + 8000) + (isAnomaly ? 14000 : 0), isAnomaly };
});

const scatterData = Array.from({ length: 50 }, () => ({
  amount: Math.random() * 15000 + 500,
  frequency: Math.random() * 30 + 1,
  outlier: Math.random() > 0.82,
}));

const EVENTS = [
  { id: 1, severity: "critical", title: "Duplicate Invoice Detected", dept: "Marketing", amount: "$14,200", time: "2h ago", desc: "Invoice #INV-4829 matches #INV-4815 with 94% similarity." },
  { id: 2, severity: "high", title: "Unusual Vendor Payment", dept: "Operations", amount: "$8,750", time: "5h ago", desc: "First-time vendor received payment 3x above category average." },
  { id: 3, severity: "medium", title: "Off-Hours Transaction", dept: "Engineering", amount: "$3,400", time: "8h ago", desc: "Software purchase made at 2:47 AM, outside normal business hours." },
  { id: 4, severity: "low", title: "Category Mismatch", dept: "Sales", amount: "$1,200", time: "12h ago", desc: "Travel expense categorized under office supplies." },
  { id: 5, severity: "critical", title: "Spend Spike Alert", dept: "HR", amount: "$22,000", time: "1d ago", desc: "Department spend 340% above 30-day rolling average." },
];
const sev = { critical: "#ef4444", high: "#f97316", medium: "#eab308", low: "#22c55e" };

export const AnomalyShowcase = ({ color }) => {
  const [expandedId, setExpandedId] = useState(null);
  return (
    <div>
      {/* ── Timeline with anomaly spikes ── */}
      <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
        style={{ background: "rgba(255,255,255,0.04)", border: `1px solid ${color}20`, borderRadius: 28, padding: 32, backdropFilter: "blur(24px)", marginBottom: 24 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 20 }}>
          <div style={{ width: 10, height: 10, borderRadius: "50%", background: color, boxShadow: `0 0 12px ${color}`, animation: "pulse 2s ease infinite" }} />
          <p style={{ fontSize: 18, fontWeight: 900, color: "#f1f5f9", margin: 0 }}>Live Anomaly Timeline</p>
        </div>
        <p style={{ fontSize: 12, color: "rgba(148,163,184,0.55)", marginBottom: 20 }}>Red spikes indicate detected anomalies in real-time transaction flow</p>
        <div style={{ height: 300 }}>
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={spendData}>
              <defs>
                <linearGradient id="anomalyFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={color} stopOpacity={0.35} />
                  <stop offset="95%" stopColor={color} stopOpacity={0.02} />
                </linearGradient>
              </defs>
              <CartesianGrid stroke="rgba(255,255,255,0.04)" vertical={false} />
              <XAxis dataKey="day" tick={{ fontSize: 9, fill: "#64748b" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 9, fill: "#64748b" }} axisLine={false} tickLine={false} />
              <Tooltip content={<GlassTooltip />} />
              <Area type="monotone" dataKey="spend" stroke={color} strokeWidth={2.5} fill="url(#anomalyFill)"
                dot={(props) => {
                  const d = spendData[props.index];
                  if (!d?.isAnomaly) return null;
                  return <circle cx={props.cx} cy={props.cy} r={7} fill="#ef4444" stroke="#fff" strokeWidth={2} style={{ filter: "drop-shadow(0 0 8px #ef4444)" }} />;
                }} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </motion.div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))", gap: 24 }}>
        {/* ── Scatter outliers ── */}
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          style={{ background: "rgba(255,255,255,0.04)", border: `1px solid ${color}20`, borderRadius: 28, padding: 28, backdropFilter: "blur(24px)" }}>
          <p style={{ fontSize: 15, fontWeight: 800, color: "#f1f5f9", marginBottom: 4 }}>Outlier Detection Scatter</p>
          <p style={{ fontSize: 11, color: "rgba(148,163,184,0.55)", marginBottom: 16 }}>Amount vs Frequency — red dots = flagged outliers</p>
          <div style={{ height: 260 }}>
            <ResponsiveContainer width="100%" height="100%">
              <ScatterChart>
                <CartesianGrid stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="frequency" name="Frequency" tick={{ fontSize: 9, fill: "#64748b" }} axisLine={false} />
                <YAxis dataKey="amount" name="Amount" tick={{ fontSize: 9, fill: "#64748b" }} axisLine={false} />
                <Tooltip content={<GlassTooltip />} />
                <Scatter data={scatterData}>
                  {scatterData.map((d, i) => <Cell key={i} fill={d.outlier ? "#ef4444" : `${color}90`} r={d.outlier ? 8 : 5} />)}
                </Scatter>
              </ScatterChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* ── Event cards ── */}
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}
          style={{ background: "rgba(255,255,255,0.04)", border: `1px solid ${color}20`, borderRadius: 28, padding: 28, backdropFilter: "blur(24px)" }}>
          <p style={{ fontSize: 15, fontWeight: 800, color: "#f1f5f9", marginBottom: 16 }}>Flagged Events</p>
          <div style={{ display: "flex", flexDirection: "column", gap: 8, maxHeight: 300, overflowY: "auto" }}>
            {EVENTS.map(ev => (
              <motion.div key={ev.id} whileHover={{ scale: 1.01 }}
                onClick={() => setExpandedId(expandedId === ev.id ? null : ev.id)}
                style={{ background: `${sev[ev.severity]}08`, border: `1px solid ${sev[ev.severity]}25`, borderLeft: `3px solid ${sev[ev.severity]}`, borderRadius: 14, padding: "12px 16px", cursor: "pointer", transition: "all 200ms" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <span style={{ width: 8, height: 8, borderRadius: "50%", background: sev[ev.severity], boxShadow: `0 0 8px ${sev[ev.severity]}` }} />
                    <span style={{ fontSize: 13, fontWeight: 700, color: "#f1f5f9" }}>{ev.title}</span>
                  </div>
                  <span style={{ fontSize: 12, fontWeight: 800, color: sev[ev.severity] }}>{ev.amount}</span>
                </div>
                <div style={{ display: "flex", gap: 12, marginTop: 4 }}>
                  <span style={{ fontSize: 10, color: "#64748b" }}>{ev.dept}</span>
                  <span style={{ fontSize: 10, color: "#64748b" }}>{ev.time}</span>
                </div>
                {expandedId === ev.id && (
                  <motion.p initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }}
                    style={{ fontSize: 11, color: "#94a3b8", marginTop: 8, lineHeight: 1.6 }}>{ev.desc}</motion.p>
                )}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
      <style>{`@keyframes pulse { 0%,100% { opacity:1; } 50% { opacity:0.4; } }`}</style>
    </div>
  );
};
