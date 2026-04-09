import { motion } from "framer-motion";
import {
  ResponsiveContainer, Tooltip, RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis,
  ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Cell,
} from "recharts";
import { GlassTooltip } from "./showcaseHelpers";

const MATRIX = [
  [2,3,5,8,12],[3,5,8,12,18],[5,8,12,18,25],[8,12,18,25,35],[12,18,25,35,50],
];
const LABELS_X = ["Rare","Unlikely","Possible","Likely","Almost Certain"];
const LABELS_Y = ["Negligible","Minor","Moderate","Major","Catastrophic"];
const cellColor = (v) => v >= 25 ? "#ef4444" : v >= 12 ? "#f97316" : v >= 5 ? "#eab308" : "#22c55e";

const radarData = [
  { domain: "Market", current: 72, benchmark: 60 }, { domain: "Credit", current: 85, benchmark: 70 },
  { domain: "Operational", current: 60, benchmark: 55 }, { domain: "Liquidity", current: 45, benchmark: 50 },
  { domain: "Compliance", current: 90, benchmark: 75 }, { domain: "Technology", current: 68, benchmark: 62 },
];

const bubbleData = Array.from({ length: 20 }, (_, i) => ({
  likelihood: Math.random() * 100,
  impact: Math.random() * 100,
  exposure: Math.random() * 800 + 200,
  name: `Risk-${i + 1}`,
}));

export const RiskShowcase = ({ color }) => (
  <div>
    {/* ── Interactive Heatmap Grid ── */}
    <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
      style={{ background: "rgba(255,255,255,0.04)", border: `1px solid ${color}20`, borderRadius: 28, padding: 32, backdropFilter: "blur(24px)", marginBottom: 24 }}>
      <p style={{ fontSize: 18, fontWeight: 900, color: "#f1f5f9", marginBottom: 4 }}>Impact × Likelihood Matrix</p>
      <p style={{ fontSize: 12, color: "rgba(148,163,184,0.60)", marginBottom: 24 }}>Interactive 5×5 risk assessment grid — darker = higher exposure</p>
      <div style={{ display: "flex", gap: 16 }}>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-around", paddingRight: 8 }}>
          {LABELS_Y.slice().reverse().map(l => <span key={l} style={{ fontSize: 9, fontWeight: 700, color: "#64748b", textAlign: "right", whiteSpace: "nowrap" }}>{l}</span>)}
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 4 }}>
            {MATRIX.slice().reverse().map((row, ri) =>
              row.map((val, ci) => (
                <motion.div
                  key={`${ri}-${ci}`}
                  whileHover={{ scale: 1.15, zIndex: 10 }}
                  style={{
                    aspectRatio: "1", borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center",
                    background: cellColor(val), opacity: 0.25 + (val / 50) * 0.75,
                    fontSize: 13, fontWeight: 900, color: "#fff", cursor: "pointer",
                    boxShadow: `0 4px 16px ${cellColor(val)}40`,
                    transition: "all 150ms ease",
                  }}
                >
                  {val}
                </motion.div>
              ))
            )}
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", marginTop: 8 }}>
            {LABELS_X.map(l => <span key={l} style={{ fontSize: 9, fontWeight: 700, color: "#64748b" }}>{l}</span>)}
          </div>
        </div>
      </div>
    </motion.div>

    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))", gap: 24 }}>
      {/* ── Radar ── */}
      <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
        style={{ background: "rgba(255,255,255,0.04)", border: `1px solid ${color}20`, borderRadius: 28, padding: 28, backdropFilter: "blur(24px)" }}>
        <p style={{ fontSize: 15, fontWeight: 800, color: "#f1f5f9", marginBottom: 4 }}>Risk Domain Radar</p>
        <p style={{ fontSize: 11, color: "rgba(148,163,184,0.60)", marginBottom: 16 }}>Current posture vs industry benchmark</p>
        <div style={{ height: 280 }}>
          <ResponsiveContainer width="100%" height="100%">
            <RadarChart data={radarData}>
              <PolarGrid stroke="rgba(255,255,255,0.08)" />
              <PolarAngleAxis dataKey="domain" tick={{ fontSize: 10, fill: "#94a3b8" }} />
              <PolarRadiusAxis tick={false} axisLine={false} domain={[0, 100]} />
              <Tooltip content={<GlassTooltip />} />
              <Radar dataKey="current" stroke={color} fill={color} fillOpacity={0.25} strokeWidth={2.5} />
              <Radar dataKey="benchmark" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.08} strokeWidth={1.5} strokeDasharray="4 3" />
            </RadarChart>
          </ResponsiveContainer>
        </div>
        <div style={{ display: "flex", gap: 20, justifyContent: "center", marginTop: 8 }}>
          <span style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 11, color: "#94a3b8" }}><span style={{ width: 10, height: 3, background: color, borderRadius: 2 }} /> Current</span>
          <span style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 11, color: "#94a3b8" }}><span style={{ width: 10, height: 3, background: "#3b82f6", borderRadius: 2 }} /> Benchmark</span>
        </div>
      </motion.div>

      {/* ── Bubble Scatter ── */}
      <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}
        style={{ background: "rgba(255,255,255,0.04)", border: `1px solid ${color}20`, borderRadius: 28, padding: 28, backdropFilter: "blur(24px)" }}>
        <p style={{ fontSize: 15, fontWeight: 800, color: "#f1f5f9", marginBottom: 4 }}>Exposure Bubble Map</p>
        <p style={{ fontSize: 11, color: "rgba(148,163,184,0.60)", marginBottom: 16 }}>Bubble size = financial exposure magnitude</p>
        <div style={{ height: 280 }}>
          <ResponsiveContainer width="100%" height="100%">
            <ScatterChart>
              <CartesianGrid stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="likelihood" name="Likelihood" tick={{ fontSize: 9, fill: "#64748b" }} axisLine={false} />
              <YAxis dataKey="impact" name="Impact" tick={{ fontSize: 9, fill: "#64748b" }} axisLine={false} />
              <Tooltip content={<GlassTooltip />} />
              <Scatter data={bubbleData}>
                {bubbleData.map((d, i) => (
                  <Cell key={i} fill={d.impact > 60 ? "#ef4444" : d.impact > 30 ? "#f97316" : "#22c55e"} fillOpacity={0.7} r={Math.sqrt(d.exposure) / 3} />
                ))}
              </Scatter>
            </ScatterChart>
          </ResponsiveContainer>
        </div>
      </motion.div>
    </div>
  </div>
);
