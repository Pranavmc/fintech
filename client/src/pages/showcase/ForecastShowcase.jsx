import { motion } from "framer-motion";
import {
  ResponsiveContainer, Tooltip, AreaChart, Area, LineChart, Line, CartesianGrid, XAxis, YAxis,
} from "recharts";
import { GlassTooltip } from "./showcaseHelpers";

const forecastData = Array.from({length:18}, (_,i) => ({
  month: `M${i+1}`,
  actual: i < 12 ? Math.floor(Math.random()*25000+70000) : null,
  forecast: i >= 10 ? Math.floor(Math.random()*15000+78000) : null,
  upper: i >= 10 ? Math.floor(Math.random()*10000+92000) : null,
  lower: i >= 10 ? Math.floor(Math.random()*10000+64000) : null,
}));

const decompData = Array.from({length:24}, (_,i) => ({
  t: i+1, trend: 60000 + i * 1500, seasonal: Math.sin(i/3) * 8000, residual: (Math.random() - 0.5) * 6000,
}));

const metrics = [
  { label: "MAPE", value: "3.2%", desc: "Mean Abs % Error" },
  { label: "RMSE", value: "4,120", desc: "Root Mean Sq Error" },
  { label: "R²", value: "0.94", desc: "Coefficient of Determination" },
  { label: "AIC", value: "-2,847", desc: "Akaike Info Criterion" },
];

export const ForecastShowcase = ({ color }) => (
  <div>
    {/* ── Confidence Band Chart ── */}
    <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
      style={{ background: "rgba(255,255,255,0.04)", border: `1px solid ${color}20`, borderRadius: 28, padding: 32, backdropFilter: "blur(24px)", marginBottom: 24 }}>
      <p style={{ fontSize: 18, fontWeight: 900, color: "#f1f5f9", marginBottom: 4 }}>Spend Forecast with Confidence Bands</p>
      <p style={{ fontSize: 12, color: "rgba(148,163,184,0.55)", marginBottom: 20 }}>Solid = actual · Dashed = forecast · Shaded = 95% confidence interval</p>
      <div style={{ height: 320 }}>
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={forecastData}>
            <defs>
              <linearGradient id="confBand" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor={color} stopOpacity={0.15} /><stop offset="95%" stopColor={color} stopOpacity={0.02} /></linearGradient>
              <linearGradient id="actualFill" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#22c55e" stopOpacity={0.25} /><stop offset="95%" stopColor="#22c55e" stopOpacity={0.02} /></linearGradient>
            </defs>
            <CartesianGrid stroke="rgba(255,255,255,0.04)" vertical={false} />
            <XAxis dataKey="month" tick={{ fontSize: 10, fill: "#64748b" }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 9, fill: "#64748b" }} axisLine={false} tickLine={false} tickFormatter={v => `$${(v/1000).toFixed(0)}K`} />
            <Tooltip content={<GlassTooltip />} />
            <Area type="monotone" dataKey="upper" stroke="none" fill="url(#confBand)" name="Upper Band" />
            <Area type="monotone" dataKey="lower" stroke="none" fill="transparent" name="Lower Band" />
            <Area type="monotone" dataKey="actual" stroke="#22c55e" strokeWidth={2.5} fill="url(#actualFill)" dot={{ fill: "#22c55e", r: 3 }} name="Actual" connectNulls={false} />
            <Area type="monotone" dataKey="forecast" stroke={color} strokeWidth={2.5} strokeDasharray="8 4" fill="none" dot={{ fill: color, r: 3, strokeDasharray: "" }} name="Forecast" connectNulls={false} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
      <div style={{ display: "flex", gap: 24, justifyContent: "center", marginTop: 12 }}>
        <span style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 11, color: "#94a3b8" }}><span style={{ width: 14, height: 3, background: "#22c55e", borderRadius: 2 }} /> Actual</span>
        <span style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 11, color: "#94a3b8" }}><span style={{ width: 14, height: 3, background: color, borderRadius: 2, borderTop: "1px dashed #fff" }} /> Forecast</span>
        <span style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 11, color: "#94a3b8" }}><span style={{ width: 14, height: 8, background: `${color}20`, borderRadius: 2 }} /> 95% CI</span>
      </div>
    </motion.div>

    {/* ── Model Metrics ── */}
    <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12, marginBottom: 24 }}>
      {metrics.map((m, i) => (
        <motion.div key={m.label} initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}
          style={{ background: "rgba(255,255,255,0.04)", border: `1px solid ${color}18`, borderRadius: 20, padding: "20px 16px", textAlign: "center", backdropFilter: "blur(20px)" }}>
          <p style={{ fontSize: 24, fontWeight: 900, color, margin: "0 0 4px" }}>{m.value}</p>
          <p style={{ fontSize: 11, fontWeight: 800, color: "#f1f5f9", margin: "0 0 2px" }}>{m.label}</p>
          <p style={{ fontSize: 9, color: "#64748b", margin: 0 }}>{m.desc}</p>
        </motion.div>
      ))}
    </div>

    {/* ── Decomposition ── */}
    <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
      style={{ background: "rgba(255,255,255,0.04)", border: `1px solid ${color}20`, borderRadius: 28, padding: 28, backdropFilter: "blur(24px)" }}>
      <p style={{ fontSize: 15, fontWeight: 800, color: "#f1f5f9", marginBottom: 4 }}>Time-Series Decomposition</p>
      <p style={{ fontSize: 11, color: "rgba(148,163,184,0.55)", marginBottom: 16 }}>Trend + Seasonal + Residual components</p>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 16 }}>
        {[{ key: "trend", label: "Trend", clr: color }, { key: "seasonal", label: "Seasonal", clr: "#8b5cf6" }, { key: "residual", label: "Residual", clr: "#f97316" }].map(c => (
          <div key={c.key}>
            <p style={{ fontSize: 11, fontWeight: 700, color: c.clr, marginBottom: 8, textTransform: "uppercase", letterSpacing: "0.1em" }}>{c.label}</p>
            <div style={{ height: 100 }}>
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={decompData}>
                  <CartesianGrid stroke="rgba(255,255,255,0.03)" vertical={false} />
                  <XAxis dataKey="t" tick={false} axisLine={false} />
                  <YAxis tick={false} axisLine={false} />
                  <Line type="monotone" dataKey={c.key} stroke={c.clr} strokeWidth={2} dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  </div>
);
