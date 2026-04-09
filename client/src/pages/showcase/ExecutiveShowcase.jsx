import { motion } from "framer-motion";
import { useState } from "react";
import {
  ResponsiveContainer, Tooltip, AreaChart, Area, CartesianGrid, XAxis, YAxis,
  PieChart, Pie, Cell, RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis,
  BarChart, Bar,
} from "recharts";
import { GlassTooltip } from "./showcaseHelpers";

const KPIS = [
  { label: "Total Spend", value: "$2.4M", change: "+4.2%", positive: false, icon: "💰" },
  { label: "Net Savings", value: "$340K", change: "+18%", positive: true, icon: "📈" },
  { label: "Risk Score", value: "62/100", change: "-8pts", positive: true, icon: "🛡️" },
  { label: "Compliance", value: "97.4%", change: "+1.2%", positive: true, icon: "✅" },
  { label: "Active Users", value: "1,247", change: "+12%", positive: true, icon: "👥" },
  { label: "Anomalies", value: "5", change: "-3", positive: true, icon: "⚠️" },
];

const trendData = Array.from({length:12}, (_,i) => ({
  month: ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"][i],
  spend: Math.floor(Math.random()*40000+80000),
  risk: Math.floor(Math.random()*25+35),
  forecast: Math.floor(Math.random()*40000+85000),
}));

const pieData = [
  { name: "Engineering", value: 35, color: "#c9a84c" }, { name: "Marketing", value: 22, color: "#3b82f6" },
  { name: "Operations", value: 18, color: "#10b981" }, { name: "Sales", value: 15, color: "#8b5cf6" }, { name: "Other", value: 10, color: "#f43f5e" },
];

const radarData = [
  { domain: "Revenue", score: 88 }, { domain: "Profitability", score: 75 },
  { domain: "Growth", score: 82 }, { domain: "Efficiency", score: 70 },
  { domain: "Risk Mgmt", score: 90 }, { domain: "Compliance", score: 95 },
];

const stackData = Array.from({length:6}, (_,i) => ({
  dept: ["Eng","Mkt","Ops","Sales","HR","Fin"][i],
  q1: Math.floor(Math.random()*30000+20000), q2: Math.floor(Math.random()*30000+20000),
  q3: Math.floor(Math.random()*30000+20000), q4: Math.floor(Math.random()*30000+20000),
}));

export const ExecutiveShowcase = ({ color }) => {
  const [period, setPeriod] = useState("Monthly");
  return (
    <div>
      {/* ── KPI Grid ── */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: 12, marginBottom: 24 }}>
        {KPIS.map((kpi, i) => (
          <motion.div key={kpi.label} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.06 }}
            style={{ background: "rgba(255,255,255,0.04)", border: `1px solid ${color}15`, borderRadius: 20, padding: "20px 18px", backdropFilter: "blur(24px)", textAlign: "center" }}>
            <div style={{ fontSize: 24, marginBottom: 8 }}>{kpi.icon}</div>
            <p style={{ fontSize: 9, fontWeight: 700, color: "#64748b", textTransform: "uppercase", letterSpacing: "0.12em", margin: "0 0 4px" }}>{kpi.label}</p>
            <p style={{ fontSize: 22, fontWeight: 900, color: "#f1f5f9", margin: "0 0 4px" }}>{kpi.value}</p>
            <span style={{ fontSize: 11, fontWeight: 700, color: kpi.positive ? "#22c55e" : "#ef4444" }}>{kpi.change}</span>
          </motion.div>
        ))}
      </div>

      {/* ── Multi-Layer Trend ── */}
      <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
        style={{ background: "rgba(255,255,255,0.04)", border: `1px solid ${color}20`, borderRadius: 28, padding: 32, backdropFilter: "blur(24px)", marginBottom: 24 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
          <div>
            <p style={{ fontSize: 18, fontWeight: 900, color: "#f1f5f9", margin: 0 }}>Financial Trajectory</p>
            <p style={{ fontSize: 12, color: "rgba(148,163,184,0.55)", margin: "4px 0 0" }}>Spend, risk index, and forecast overlay</p>
          </div>
          <div style={{ display: "flex", gap: 4 }}>
            {["Weekly","Monthly","Quarterly"].map(p => (
              <button key={p} onClick={() => setPeriod(p)} style={{ background: period === p ? `${color}20` : "transparent", border: `1px solid ${period === p ? `${color}40` : "rgba(255,255,255,0.08)"}`, borderRadius: 10, padding: "6px 14px", fontSize: 10, fontWeight: 700, color: period === p ? color : "#64748b", cursor: "pointer" }}>{p}</button>
            ))}
          </div>
        </div>
        <div style={{ height: 280 }}>
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={trendData}>
              <defs>
                <linearGradient id="execSpend" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor={color} stopOpacity={0.30} /><stop offset="95%" stopColor={color} stopOpacity={0.02} /></linearGradient>
                <linearGradient id="execForecast" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#3b82f6" stopOpacity={0.20} /><stop offset="95%" stopColor="#3b82f6" stopOpacity={0.02} /></linearGradient>
              </defs>
              <CartesianGrid stroke="rgba(255,255,255,0.04)" vertical={false} />
              <XAxis dataKey="month" tick={{ fontSize: 10, fill: "#64748b" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 9, fill: "#64748b" }} axisLine={false} tickLine={false} />
              <Tooltip content={<GlassTooltip />} />
              <Area type="monotone" dataKey="spend" stroke={color} strokeWidth={2.5} fill="url(#execSpend)" name="Spend" />
              <Area type="monotone" dataKey="forecast" stroke="#3b82f6" strokeWidth={2} fill="url(#execForecast)" strokeDasharray="6 3" name="Forecast" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </motion.div>

      {/* ── Bottom: Pie + Radar + Stacked Bar ── */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 20 }}>
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          style={{ background: "rgba(255,255,255,0.04)", border: `1px solid ${color}20`, borderRadius: 24, padding: 24, backdropFilter: "blur(24px)" }}>
          <p style={{ fontSize: 14, fontWeight: 800, color: "#f1f5f9", marginBottom: 12 }}>Spend Distribution</p>
          <div style={{ height: 200 }}>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart><Pie data={pieData} dataKey="value" nameKey="name" outerRadius={80} innerRadius={40} paddingAngle={4} stroke="none">
                {pieData.map((e,i) => <Cell key={i} fill={e.color} />)}
              </Pie><Tooltip content={<GlassTooltip />} /></PieChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}
          style={{ background: "rgba(255,255,255,0.04)", border: `1px solid ${color}20`, borderRadius: 24, padding: 24, backdropFilter: "blur(24px)" }}>
          <p style={{ fontSize: 14, fontWeight: 800, color: "#f1f5f9", marginBottom: 12 }}>Performance Radar</p>
          <div style={{ height: 200 }}>
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={radarData}>
                <PolarGrid stroke="rgba(255,255,255,0.08)" />
                <PolarAngleAxis dataKey="domain" tick={{ fontSize: 9, fill: "#94a3b8" }} />
                <PolarRadiusAxis tick={false} axisLine={false} domain={[0, 100]} />
                <Radar dataKey="score" stroke={color} fill={color} fillOpacity={0.20} strokeWidth={2} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }}
          style={{ background: "rgba(255,255,255,0.04)", border: `1px solid ${color}20`, borderRadius: 24, padding: 24, backdropFilter: "blur(24px)" }}>
          <p style={{ fontSize: 14, fontWeight: 800, color: "#f1f5f9", marginBottom: 12 }}>Quarterly Stacked</p>
          <div style={{ height: 200 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={stackData}>
                <CartesianGrid stroke="rgba(255,255,255,0.05)" vertical={false} />
                <XAxis dataKey="dept" tick={{ fontSize: 9, fill: "#64748b" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 9, fill: "#64748b" }} axisLine={false} tickLine={false} />
                <Tooltip content={<GlassTooltip />} />
                <Bar dataKey="q1" stackId="a" fill={`${color}cc`} radius={[0,0,0,0]} />
                <Bar dataKey="q2" stackId="a" fill="#3b82f6" />
                <Bar dataKey="q3" stackId="a" fill="#8b5cf6" />
                <Bar dataKey="q4" stackId="a" fill="#10b981" radius={[6,6,0,0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      </div>
    </div>
  );
};
