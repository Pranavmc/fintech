import { motion } from "framer-motion";
import { useState } from "react";
import { ResponsiveContainer, Tooltip, AreaChart, Area, CartesianGrid, XAxis, YAxis } from "recharts";
import { GlassTooltip } from "./showcaseHelpers";

const PAIRS = [
  { pair: "EUR/USD", rate: 0.9187, change: +0.12, data: Array.from({length:20}, (_,i) => ({ t: i, v: +(0.91 + Math.sin(i/3)*0.015 + Math.random()*0.005).toFixed(4) })) },
  { pair: "GBP/USD", rate: 1.2654, change: -0.08, data: Array.from({length:20}, (_,i) => ({ t: i, v: +(1.26 + Math.cos(i/4)*0.02 + Math.random()*0.008).toFixed(4) })) },
  { pair: "USD/JPY", rate: 151.24, change: +0.34, data: Array.from({length:20}, (_,i) => ({ t: i, v: +(150 + Math.sin(i/2)*2 + Math.random()).toFixed(2) })) },
  { pair: "USD/CHF", rate: 0.8842, change: -0.05, data: Array.from({length:20}, (_,i) => ({ t: i, v: +(0.88 + Math.cos(i/3)*0.01 + Math.random()*0.004).toFixed(4) })) },
  { pair: "AUD/USD", rate: 0.6534, change: +0.18, data: Array.from({length:20}, (_,i) => ({ t: i, v: +(0.65 + Math.sin(i/5)*0.012 + Math.random()*0.006).toFixed(4) })) },
  { pair: "USD/CAD", rate: 1.3612, change: -0.11, data: Array.from({length:20}, (_,i) => ({ t: i, v: +(1.36 + Math.cos(i/4)*0.015 + Math.random()*0.005).toFixed(4) })) },
];

const detailData = Array.from({length:60}, (_,i) => ({ t: `${i}h`, rate: +(0.915 + Math.sin(i/8)*0.02 + Math.random()*0.005).toFixed(4) }));

const exposure = [
  { region: "North America", exposure: "$4.2M", impact: "+$82K", pct: 1.95, risk: "low" },
  { region: "Europe",        exposure: "$2.8M", impact: "-$145K", pct: -5.18, risk: "high" },
  { region: "Asia Pacific",  exposure: "$1.9M", impact: "+$23K",  pct: 1.21, risk: "low" },
  { region: "Latin America", exposure: "$0.6M", impact: "-$31K",  pct: -5.17, risk: "medium" },
];

export const CurrencyShowcase = ({ color }) => {
  const [selectedPair, setSelectedPair] = useState(0);
  const [fromVal, setFromVal] = useState("1000");
  return (
    <div>
      {/* ── Scrolling Ticker ── */}
      <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
        style={{ background: "rgba(255,255,255,0.03)", border: `1px solid ${color}15`, borderRadius: 20, padding: "12px 0", marginBottom: 24, overflow: "hidden" }}>
        <motion.div animate={{ x: ["0%", "-50%"] }} transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          style={{ display: "flex", gap: 32, whiteSpace: "nowrap", width: "200%" }}>
          {[...PAIRS, ...PAIRS].map((p, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 10, padding: "4px 16px" }}>
              <span style={{ fontSize: 12, fontWeight: 800, color: "#f1f5f9" }}>{p.pair}</span>
              <span style={{ fontSize: 13, fontWeight: 700, color: "#e2e8f0" }}>{p.rate}</span>
              <span style={{ fontSize: 11, fontWeight: 700, color: p.change >= 0 ? "#22c55e" : "#ef4444" }}>{p.change >= 0 ? "▲" : "▼"} {Math.abs(p.change)}%</span>
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* ── Sparkline Cards ── */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 12, marginBottom: 24 }}>
        {PAIRS.map((p, i) => (
          <motion.div key={p.pair} whileHover={{ y: -4, scale: 1.02 }} onClick={() => setSelectedPair(i)}
            style={{ background: selectedPair === i ? `${color}15` : "rgba(255,255,255,0.04)", border: `1px solid ${selectedPair === i ? `${color}40` : "rgba(255,255,255,0.08)"}`, borderRadius: 18, padding: "14px 16px", cursor: "pointer", transition: "all 200ms" }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
              <span style={{ fontSize: 11, fontWeight: 800, color: "#f1f5f9" }}>{p.pair}</span>
              <span style={{ fontSize: 10, fontWeight: 700, color: p.change >= 0 ? "#22c55e" : "#ef4444" }}>{p.change >= 0 ? "+" : ""}{p.change}%</span>
            </div>
            <div style={{ height: 36 }}>
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={p.data}>
                  <Area type="monotone" dataKey="v" stroke={p.change >= 0 ? "#22c55e" : "#ef4444"} strokeWidth={1.5} fill="transparent" dot={false} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
            <p style={{ fontSize: 15, fontWeight: 900, color: "#f1f5f9", margin: "6px 0 0" }}>{p.rate}</p>
          </motion.div>
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))", gap: 24 }}>
        {/* ── Detail Chart ── */}
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          style={{ background: "rgba(255,255,255,0.04)", border: `1px solid ${color}20`, borderRadius: 28, padding: 28, backdropFilter: "blur(24px)" }}>
          <p style={{ fontSize: 15, fontWeight: 800, color: "#f1f5f9", marginBottom: 16 }}>{PAIRS[selectedPair].pair} — 60h Trend</p>
          <div style={{ height: 240 }}>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={detailData}>
                <defs>
                  <linearGradient id="fxFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor={color} stopOpacity={0.30} />
                    <stop offset="95%" stopColor={color} stopOpacity={0.02} />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="rgba(255,255,255,0.04)" vertical={false} />
                <XAxis dataKey="t" tick={{ fontSize: 9, fill: "#64748b" }} axisLine={false} tickLine={false} interval={9} />
                <YAxis tick={{ fontSize: 9, fill: "#64748b" }} axisLine={false} tickLine={false} domain={["dataMin - 0.005", "dataMax + 0.005"]} />
                <Tooltip content={<GlassTooltip />} />
                <Area type="monotone" dataKey="rate" stroke={color} strokeWidth={2.5} fill="url(#fxFill)" dot={false} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* ── Converter + Exposure ── */}
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          {/* Converter */}
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            style={{ background: "rgba(255,255,255,0.04)", border: `1px solid ${color}20`, borderRadius: 28, padding: 24, backdropFilter: "blur(24px)" }}>
            <p style={{ fontSize: 15, fontWeight: 800, color: "#f1f5f9", marginBottom: 12 }}>Quick Convert</p>
            <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
              <div style={{ flex: 1 }}>
                <label style={{ fontSize: 9, fontWeight: 700, color: "#64748b", textTransform: "uppercase", letterSpacing: "0.1em" }}>USD</label>
                <input value={fromVal} onChange={e => setFromVal(e.target.value)} style={{ width: "100%", background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.10)", borderRadius: 12, padding: "10px 14px", color: "#f1f5f9", fontSize: 18, fontWeight: 800, outline: "none" }} />
              </div>
              <span style={{ fontSize: 24, color, fontWeight: 900, marginTop: 14 }}>→</span>
              <div style={{ flex: 1 }}>
                <label style={{ fontSize: 9, fontWeight: 700, color: "#64748b", textTransform: "uppercase", letterSpacing: "0.1em" }}>EUR</label>
                <div style={{ background: `${color}10`, border: `1px solid ${color}25`, borderRadius: 12, padding: "10px 14px", fontSize: 18, fontWeight: 800, color }}>
                  €{(parseFloat(fromVal || 0) * 0.9187).toFixed(2)}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Exposure */}
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}
            style={{ background: "rgba(255,255,255,0.04)", border: `1px solid ${color}20`, borderRadius: 28, padding: 24, backdropFilter: "blur(24px)", flex: 1 }}>
            <p style={{ fontSize: 15, fontWeight: 800, color: "#f1f5f9", marginBottom: 12 }}>Regional Exposure</p>
            {exposure.map(e => (
              <div key={e.region} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "8px 0", borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
                <span style={{ fontSize: 12, fontWeight: 700, color: "#e2e8f0" }}>{e.region}</span>
                <span style={{ fontSize: 11, color: "#94a3b8" }}>{e.exposure}</span>
                <span style={{ fontSize: 11, fontWeight: 700, color: e.pct >= 0 ? "#22c55e" : "#ef4444" }}>{e.impact} ({e.pct > 0 ? "+" : ""}{e.pct}%)</span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </div>
  );
};
