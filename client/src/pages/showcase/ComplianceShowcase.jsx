import { motion } from "framer-motion";
import {
  ResponsiveContainer, Tooltip, AreaChart, Area, CartesianGrid, XAxis, YAxis,
  RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis,
} from "recharts";
import { GlassTooltip } from "./showcaseHelpers";

const scoreData = Array.from({length:12}, (_,i) => ({
  month: ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"][i],
  score: Math.floor(Math.random()*4+94), events: Math.floor(Math.random()*40+100),
}));

const regData = [
  { domain: "SOC-2", score: 97 }, { domain: "ISO 27001", score: 92 },
  { domain: "GDPR", score: 88 }, { domain: "PCI DSS", score: 95 },
  { domain: "HIPAA", score: 85 }, { domain: "SOX", score: 90 },
];

const ScoreGauge = ({ score, size = 160 }) => {
  const r = (size - 16) / 2;
  const circ = 2 * Math.PI * r * 0.75;
  const offset = circ * (1 - score / 100);
  const color = score >= 95 ? "#22c55e" : score >= 85 ? "#eab308" : "#ef4444";
  return (
    <div style={{ textAlign: "center" }}>
      <svg width={size} height={size * 0.85} viewBox={`0 0 ${size} ${size * 0.85}`}>
        <circle cx={size / 2} cy={size * 0.55} r={r} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth={10}
          strokeDasharray={`${2 * Math.PI * r * 0.75} ${2 * Math.PI * r * 0.25}`} strokeLinecap="round"
          transform={`rotate(135 ${size / 2} ${size * 0.55})`} />
        <motion.circle
          cx={size / 2} cy={size * 0.55} r={r} fill="none" stroke={color} strokeWidth={10}
          strokeDasharray={`${circ} ${2 * Math.PI * r * 0.25}`} strokeLinecap="round"
          transform={`rotate(135 ${size / 2} ${size * 0.55})`}
          initial={{ strokeDashoffset: circ }} animate={{ strokeDashoffset: offset }}
          transition={{ duration: 2, ease: "easeOut" }}
          style={{ filter: `drop-shadow(0 0 10px ${color})` }}
        />
        <text x={size / 2} y={size * 0.55} textAnchor="middle" dominantBaseline="central"
          style={{ fontSize: 32, fontWeight: 900, fill: color }}>{score}%</text>
        <text x={size / 2} y={size * 0.55 + 24} textAnchor="middle"
          style={{ fontSize: 10, fontWeight: 700, fill: "#64748b", textTransform: "uppercase", letterSpacing: "0.1em" }}>Compliance</text>
      </svg>
    </div>
  );
};

const events = [
  { time: "Today 14:22", type: "Audit", status: "completed", desc: "Q1 SOC-2 audit passed — 0 critical findings", color: "#22c55e" },
  { time: "Yesterday", type: "Alert", status: "resolved", desc: "GDPR data access anomaly flagged and resolved", color: "#eab308" },
  { time: "Mar 20", type: "Review", status: "completed", desc: "Annual ISO 27001 recertification — approved", color: "#22c55e" },
  { time: "Mar 18", type: "Flag", status: "investigating", desc: "PCI DSS scan detected 2 minor vulnerabilities", color: "#f97316" },
  { time: "Mar 15", type: "Update", status: "completed", desc: "SOX controls documentation updated for FY2026", color: "#3b82f6" },
];

export const ComplianceShowcase = ({ color }) => (
  <div>
    {/* Top: Gauge + Radar side by side */}
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))", gap: 24, marginBottom: 24 }}>
      <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
        style={{ background: "rgba(255,255,255,0.04)", border: `1px solid ${color}20`, borderRadius: 28, padding: 32, backdropFilter: "blur(24px)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
        <p style={{ fontSize: 18, fontWeight: 900, color: "#f1f5f9", marginBottom: 8 }}>Overall Compliance Score</p>
        <p style={{ fontSize: 12, color: "rgba(148,163,184,0.55)", marginBottom: 16 }}>Real-time aggregate across all frameworks</p>
        <ScoreGauge score={97} />
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}
        style={{ background: "rgba(255,255,255,0.04)", border: `1px solid ${color}20`, borderRadius: 28, padding: 28, backdropFilter: "blur(24px)" }}>
        <p style={{ fontSize: 15, fontWeight: 800, color: "#f1f5f9", marginBottom: 4 }}>Regulatory Framework Coverage</p>
        <p style={{ fontSize: 11, color: "rgba(148,163,184,0.55)", marginBottom: 12 }}>Score per compliance standard</p>
        <div style={{ height: 260 }}>
          <ResponsiveContainer width="100%" height="100%">
            <RadarChart data={regData}>
              <PolarGrid stroke="rgba(255,255,255,0.08)" />
              <PolarAngleAxis dataKey="domain" tick={{ fontSize: 10, fill: "#94a3b8" }} />
              <PolarRadiusAxis tick={false} axisLine={false} domain={[0, 100]} />
              <Tooltip content={<GlassTooltip />} />
              <Radar dataKey="score" stroke={color} fill={color} fillOpacity={0.20} strokeWidth={2.5} />
            </RadarChart>
          </ResponsiveContainer>
        </div>
      </motion.div>
    </div>

    {/* Score trend + Event timeline */}
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))", gap: 24 }}>
      <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
        style={{ background: "rgba(255,255,255,0.04)", border: `1px solid ${color}20`, borderRadius: 28, padding: 28, backdropFilter: "blur(24px)" }}>
        <p style={{ fontSize: 15, fontWeight: 800, color: "#f1f5f9", marginBottom: 16 }}>Compliance Score Trend</p>
        <div style={{ height: 240 }}>
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={scoreData}>
              <defs>
                <linearGradient id="compFill" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor={color} stopOpacity={0.30} /><stop offset="95%" stopColor={color} stopOpacity={0.02} /></linearGradient>
              </defs>
              <CartesianGrid stroke="rgba(255,255,255,0.04)" vertical={false} />
              <XAxis dataKey="month" tick={{ fontSize: 9, fill: "#64748b" }} axisLine={false} tickLine={false} />
              <YAxis domain={[90, 100]} tick={{ fontSize: 9, fill: "#64748b" }} axisLine={false} tickLine={false} />
              <Tooltip content={<GlassTooltip />} />
              <Area type="monotone" dataKey="score" stroke={color} strokeWidth={2.5} fill="url(#compFill)" dot={{ fill: color, r: 3 }} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}
        style={{ background: "rgba(255,255,255,0.04)", border: `1px solid ${color}20`, borderRadius: 28, padding: 28, backdropFilter: "blur(24px)" }}>
        <p style={{ fontSize: 15, fontWeight: 800, color: "#f1f5f9", marginBottom: 16 }}>Audit Event Timeline</p>
        <div style={{ display: "flex", flexDirection: "column", gap: 0, position: "relative", paddingLeft: 24 }}>
          <div style={{ position: "absolute", left: 7, top: 8, bottom: 8, width: 2, background: `linear-gradient(to bottom, ${color}40, transparent)` }} />
          {events.map((ev, i) => (
            <motion.div key={i} initial={{ opacity: 0, x: -10 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}
              style={{ padding: "10px 0", position: "relative" }}>
              <div style={{ position: "absolute", left: -20, top: 14, width: 12, height: 12, borderRadius: "50%", background: ev.color, boxShadow: `0 0 8px ${ev.color}60`, border: "2px solid rgba(6,8,15,0.80)" }} />
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 3 }}>
                <span style={{ fontSize: 12, fontWeight: 700, color: "#f1f5f9" }}>{ev.type}</span>
                <span style={{ fontSize: 10, color: "#64748b" }}>{ev.time}</span>
              </div>
              <p style={{ fontSize: 11, color: "#94a3b8", margin: 0, lineHeight: 1.5 }}>{ev.desc}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  </div>
);
