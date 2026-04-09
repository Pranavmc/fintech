import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis,
  ResponsiveContainer, Tooltip, ScatterChart, Scatter, XAxis, YAxis,
  ZAxis, CartesianGrid, Cell
} from "recharts";
import { useTheme } from "../state/ThemeContext";

const RISK_CATEGORIES = ["Credit", "Market", "Liquidity", "Operational", "Compliance", "Cyber"];

const HEAT_COLORS = {
  1: "#10b981", 2: "#34d399", 3: "#fbbf24", 4: "#f97316", 5: "#ef4444"
};

const radarData = [
  { category: "Credit",      score: 68, benchmark: 55 },
  { category: "Market",      score: 45, benchmark: 60 },
  { category: "Liquidity",   score: 82, benchmark: 50 },
  { category: "Operational", score: 37, benchmark: 45 },
  { category: "Compliance",  score: 91, benchmark: 70 },
  { category: "Cyber",       score: 53, benchmark: 58 },
];

const generateHeatData = () => {
  const rows = [];
  for (let i = 1; i <= 5; i++) {
    for (let j = 1; j <= 5; j++) {
      rows.push({
        impact: i,
        likelihood: j,
        risk: Math.ceil((i * j) / 5),
        label: RISK_CATEGORIES[Math.floor(Math.random() * RISK_CATEGORIES.length)],
        count: Math.floor(Math.random() * 20) + 1,
      });
    }
  }
  return rows;
};

const scatterData = [
  { x: 20, y: 30, z: 200, name: "Credit Risk",      color: "#f43f5e" },
  { x: 60, y: 70, z: 350, name: "Market Risk",      color: "#f97316" },
  { x: 40, y: 50, z: 280, name: "Liquidity",        color: "#fbbf24" },
  { x: 80, y: 20, z: 150, name: "Operational",      color: "#10b981" },
  { x: 15, y: 85, z: 400, name: "Compliance Risk",  color: "#ef4444" },
  { x: 55, y: 40, z: 220, name: "Cyber Threat",     color: "#8b5cf6" },
  { x: 35, y: 65, z: 300, name: "Fraud Risk",       color: "#3b82f6" },
];

const GlassTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) return null;
  const d = payload[0]?.payload;
  return (
    <div style={{
      background: "rgba(10,12,18,0.95)",
      border: "1px solid rgba(201,168,76,0.35)",
      borderRadius: "1rem",
      padding: "12px 16px",
      backdropFilter: "blur(20px)",
      boxShadow: "0 8px 32px rgba(0,0,0,0.5)",
      color: "#e2e8f0",
      fontSize: "12px"
    }}>
      {d?.name && <p style={{ color: "#c9a84c", fontWeight: 700, marginBottom: 4 }}>{d.name}</p>}
      {payload.map((p, i) => (
        <p key={i} style={{ color: p.color }}>{p.name}: <strong>{p.value}</strong></p>
      ))}
    </div>
  );
};

export const RiskHeatmapPage = () => {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const [heatData] = useState(generateHeatData);
  const [selectedCell, setSelectedCell] = useState(null);
  const [animating, setAnimating] = useState(true);

  useEffect(() => {
    setTimeout(() => setAnimating(false), 800);
  }, []);

  const getRiskLevel = (risk) => {
    if (risk <= 1) return { label: "Negligible", color: "#10b981" };
    if (risk <= 2) return { label: "Low",        color: "#34d399" };
    if (risk <= 3) return { label: "Moderate",   color: "#fbbf24" };
    if (risk <= 4) return { label: "High",       color: "#f97316" };
    return              { label: "Critical",     color: "#ef4444" };
  };

  return (
    <div className="space-y-8 pb-12">
      {/* Header */}
      <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
        <motion.div initial={{ opacity: 0, x: -24 }} animate={{ opacity: 1, x: 0 }}>
          <p className="badge badge-rose mb-2">Risk Intelligence</p>
          <h2 className="text-4xl font-black tracking-tight" style={{
            background: "linear-gradient(135deg, #f1f5f9 20%, #f43f5e, #c9a84c)",
            WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text"
          }}>
            Risk Heatmap & Radar
          </h2>
          <p className="mt-1 text-slate-400">Multi-dimensional risk exposure matrix with live scoring.</p>
        </motion.div>

        {/* Risk legend */}
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
          className="flex flex-wrap gap-2">
          {[1,2,3,4,5].map(r => {
            const { label, color } = getRiskLevel(r);
            return (
              <div key={r} className="flex items-center gap-1.5 rounded-xl px-3 py-1.5"
                style={{ background: `${color}18`, border: `1px solid ${color}40` }}>
                <span className="h-2 w-2 rounded-full" style={{ background: color }} />
                <span className="text-[10px] font-bold uppercase tracking-wider" style={{ color }}>{label}</span>
              </div>
            );
          })}
        </motion.div>
      </div>

      {/* Heatmap Grid */}
      <motion.section initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
        className="glass-card gradient-border rounded-[2.5rem] p-8">
        <h3 className="mb-2 text-xl font-bold text-white">Impact × Likelihood Matrix</h3>
        <p className="mb-8 text-sm text-slate-400">Click any cell to inspect risk details. Color intensity = severity score.</p>

        <div className="overflow-x-auto">
          <div className="min-w-[480px]">
            {/* Y-axis label */}
            <div className="flex items-center gap-4">
              <div className="flex flex-col items-center justify-center" style={{ width: 40, minHeight: 280 }}>
                <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-slate-500"
                  style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}>
                  Impact →
                </span>
              </div>
              <div className="flex-1">
                <div className="grid" style={{ gridTemplateColumns: "repeat(5, 1fr)", gap: "6px" }}>
                  {[5,4,3,2,1].map(impact =>
                    [1,2,3,4,5].map(likelihood => {
                      const cell = heatData.find(d => d.impact === impact && d.likelihood === likelihood);
                      const { color } = getRiskLevel(cell?.risk || 1);
                      const isSelected = selectedCell?.impact === impact && selectedCell?.likelihood === likelihood;
                      return (
                        <motion.button
                          key={`${impact}-${likelihood}`}
                          onClick={() => setSelectedCell(isSelected ? null : cell)}
                          whileHover={{ scale: 1.08 }}
                          whileTap={{ scale: 0.95 }}
                          className="relative flex aspect-square items-center justify-center rounded-2xl text-xs font-black transition-all"
                          style={{
                            background: `${color}${isSelected ? "55" : "22"}`,
                            border: `1.5px solid ${color}${isSelected ? "90" : "44"}`,
                            boxShadow: isSelected ? `0 0 20px ${color}50` : "none",
                            color,
                            minHeight: 52,
                          }}
                        >
                          <span style={{ fontSize: 18 }}>{cell?.risk || "·"}</span>
                          {isSelected && (
                            <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full text-[8px] font-black"
                              style={{ background: color, color: "#fff" }}>✓</span>
                          )}
                        </motion.button>
                      );
                    })
                  )}
                </div>
                {/* X-axis labels */}
                <div className="mt-3 flex justify-around">
                  {[1,2,3,4,5].map(l => (
                    <span key={l} className="text-[10px] font-bold text-slate-500">{l}</span>
                  ))}
                </div>
                <p className="mt-1 text-center text-[10px] font-bold uppercase tracking-[0.3em] text-slate-500">
                  Likelihood →
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Selected Cell Detail */}
        {selectedCell && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }}
            className="mt-6 rounded-2xl p-5"
            style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.10)" }}>
            <div className="flex flex-wrap gap-6">
              {[
                { label: "Impact Level",    value: selectedCell.impact },
                { label: "Likelihood",      value: selectedCell.likelihood },
                { label: "Risk Score",      value: selectedCell.risk },
                { label: "Category",        value: selectedCell.label },
                { label: "Active Incidents",value: selectedCell.count },
              ].map(({ label, value }) => (
                <div key={label}>
                  <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-slate-500">{label}</p>
                  <p className="mt-1 text-lg font-black text-white">{value}</p>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </motion.section>

      {/* Radar + Scatter Row */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Radar */}
        <motion.section initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
          className="glass-card rounded-[2rem] p-7">
          <h3 className="mb-1 text-xl font-bold text-white">Risk Radar Profile</h3>
          <p className="mb-6 text-sm text-slate-400">Current exposure vs. industry benchmark</p>
          <div className="h-[320px]">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={radarData}>
                <PolarGrid stroke="rgba(255,255,255,0.08)" />
                <PolarAngleAxis dataKey="category"
                  tick={{ fontSize: 11, fontWeight: 700, fill: "#94a3b8" }} />
                <PolarRadiusAxis angle={30} domain={[0, 100]}
                  tick={{ fontSize: 9, fill: "#64748b" }} />
                <Radar name="Current" dataKey="score" stroke="#c9a84c" fill="#c9a84c" fillOpacity={0.25} strokeWidth={2.5} />
                <Radar name="Benchmark" dataKey="benchmark" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.12} strokeWidth={2} strokeDasharray="4 4" />
                <Tooltip content={<GlassTooltip />} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-2 flex gap-6 justify-center">
            <div className="flex items-center gap-2"><span className="h-3 w-3 rounded-full" style={{ background: "#c9a84c" }} /><span className="text-[11px] font-semibold text-slate-400">Current</span></div>
            <div className="flex items-center gap-2"><span className="h-3 w-3 rounded-full" style={{ background: "#3b82f6", border: "2px dashed #fff" }} /><span className="text-[11px] font-semibold text-slate-400">Benchmark</span></div>
          </div>
        </motion.section>

        {/* Scatter Bubble */}
        <motion.section initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
          className="glass-card rounded-[2rem] p-7">
          <h3 className="mb-1 text-xl font-bold text-white">Risk Exposure Bubble Map</h3>
          <p className="mb-6 text-sm text-slate-400">Severity (X) vs. Probability (Y) — bubble size = financial exposure</p>
          <div className="h-[320px]">
            <ResponsiveContainer width="100%" height="100%">
              <ScatterChart margin={{ top: 10, right: 20, bottom: 10, left: 0 }}>
                <CartesianGrid stroke="rgba(255,255,255,0.04)" />
                <XAxis type="number" dataKey="x" name="Severity" domain={[0, 100]}
                  tick={{ fontSize: 10, fill: "#94a3b8" }} axisLine={false} tickLine={false} label={{ value: "Severity →", position: "insideBottom", offset: -4, fill: "#64748b", fontSize: 10 }} />
                <YAxis type="number" dataKey="y" name="Probability" domain={[0, 100]}
                  tick={{ fontSize: 10, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
                <ZAxis dataKey="z" range={[60, 400]} />
                <Tooltip content={<GlassTooltip />} cursor={{ strokeDasharray: "4 4", stroke: "rgba(255,255,255,0.15)" }} />
                <Scatter data={scatterData}>
                  {scatterData.map((entry, i) => (
                    <Cell key={i} fill={entry.color} fillOpacity={0.75} />
                  ))}
                </Scatter>
              </ScatterChart>
            </ResponsiveContainer>
          </div>
        </motion.section>
      </div>

      {/* Risk Score Table */}
      <motion.section initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}
        className="glass-card rounded-[2rem] overflow-hidden">
        <div className="p-7">
          <h3 className="text-xl font-bold text-white">Risk Category Scores</h3>
          <p className="text-sm text-slate-400">Live scoring across all monitored risk domains.</p>
        </div>
        <div className="overflow-x-auto px-7 pb-7">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-white/10">
                {["Category","Score","Benchmark","Delta","Status"].map(h => (
                  <th key={h} className="pb-3 pr-6 text-[10px] font-black uppercase tracking-[0.2em]"
                    style={{ color: "rgba(201,168,76,0.75)" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.04]">
              {radarData.map((row, i) => {
                const delta = row.score - row.benchmark;
                const { label: rLabel, color } = getRiskLevel(Math.ceil(row.score / 20));
                return (
                  <tr key={i} className="transition hover:bg-white/[0.02]">
                    <td className="py-4 pr-6 text-sm font-bold text-white">{row.category}</td>
                    <td className="py-4 pr-6">
                      <div className="flex items-center gap-3">
                        <div className="h-1.5 w-24 rounded-full" style={{ background: "rgba(255,255,255,0.06)" }}>
                          <div className="h-full rounded-full transition-all" style={{ width: `${row.score}%`, background: color }} />
                        </div>
                        <span className="text-sm font-black" style={{ color }}>{row.score}</span>
                      </div>
                    </td>
                    <td className="py-4 pr-6 text-sm text-slate-400">{row.benchmark}</td>
                    <td className="py-4 pr-6">
                      <span className={`badge ${delta > 0 ? "badge-rose" : "badge-green"}`}>
                        {delta > 0 ? `+${delta}` : delta}
                      </span>
                    </td>
                    <td className="py-4">
                      <span className="rounded-xl px-3 py-1 text-[10px] font-black uppercase tracking-wider"
                        style={{ background: `${color}18`, color, border: `1px solid ${color}40` }}>
                        {rLabel}
                      </span>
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
