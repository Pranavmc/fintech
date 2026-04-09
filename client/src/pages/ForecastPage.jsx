import { useEffect, useState } from "react";
import { 
  Area, AreaChart, CartesianGrid, 
  ResponsiveContainer, Tooltip, XAxis, YAxis, 
  Bar, BarChart, Cell, Pie, PieChart, Legend
} from "recharts";
import { motion } from "framer-motion";
import { api } from "../lib/api";
import { useTheme } from "../state/ThemeContext";

const PIE_COLORS = ["#c9a84c", "#3b82f6", "#10b981", "#8b5cf6", "#f43f5e", "#06b6d4"];

const GlassTooltip = ({ active, payload, label }) => {
  const { theme } = useTheme();
  if (active && payload?.length) {
    return (
      <div
        className="rounded-2xl px-4 py-3 text-sm"
        style={{
          background: theme === "dark" ? "rgba(10,12,18,0.90)" : "rgba(255,255,255,0.92)",
          border: "1px solid rgba(201,168,76,0.30)",
          backdropFilter: "blur(20px)",
          boxShadow: theme === "dark" ? "0 8px 32px rgba(0,0,0,0.50)" : "0 8px 32px rgba(15,23,42,0.12)",
          color: theme === "dark" ? "#e2e8f0" : "#0f172a",
        }}
      >
        <p className="mb-1 text-xs font-bold uppercase tracking-wider opacity-60">Period: {label}</p>
        {payload.map((p, i) => (
          <p key={i} className="font-semibold" style={{ color: p.color || "var(--gold)" }}>
            {p.name}: <span className="ml-1 text-lg">${Number(p.value).toLocaleString()}</span>
          </p>
        ))}
      </div>
    );
  }
  return null;
};

export const ForecastPage = () => {
  const [data, setData] = useState(null);
  const { theme } = useTheme();
  const isDark = theme === "dark";

  useEffect(() => {
    api.get("/forecast")
      .then((res) => setData(res.data))
      .catch(() => setData(null));
  }, []);

  if (!data) {
    return (
      <div className="flex h-[400px] items-center justify-center gap-3 text-slate-400">
        <span className="h-5 w-5 animate-spin rounded-full border-2 border-slate-600 border-t-gold" />
        Processing predictive algorithms…
      </div>
    );
  }

  // Combine historical and projected for the main trend chart
  const combinedTrend = [...data.historicalTrend];
  if (data.historicalTrend.length > 0) {
    const lastPoint = data.historicalTrend[data.historicalTrend.length - 1];
    const [y, m] = lastPoint.month.split("-");
    const nextDate = new Date(parseInt(y), parseInt(m), 1);
    const nextMonth = `${nextDate.getFullYear()}-${String(nextDate.getMonth() + 1).padStart(2, "0")}`;
    combinedTrend.push({
      month: nextMonth,
      total: data.totalForecast,
      projected: true
    });
  }

  return (
    <div className="space-y-8 pb-12">
      {/* Header section */}
      <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
        <motion.div
           initial={{ opacity: 0, x: -20 }}
           animate={{ opacity: 1, x: 0 }}
        >
          <p className="badge badge-gold mb-2">Predictive Logic</p>
          <h2 className="text-4xl font-black tracking-tight"
              style={{
                background: "linear-gradient(135deg, #f1f5f9 20%, #c9a84c, #3b82f6)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}>
            Budget &amp; Spend Forecast
          </h2>
          <p className="mt-1 text-slate-400">Advanced spend modeling powered by historical spend trajectory.</p>
        </motion.div>
        
        <motion.div
           initial={{ opacity: 0, scale: 0.9 }}
           animate={{ opacity: 1, scale: 1 }}
           className="glass-card gradient-border rounded-3xl p-5 md:text-right"
        >
          <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-gold opacity-80">Total Projected Spend</p>
          <p className="text-4xl font-extrabold tracking-tighter"
             style={{ 
               color: isDark ? "var(--gold-light)" : "var(--gold)",
               textShadow: isDark ? "0 0 20px rgba(201,168,76,0.3)" : "none"
             }}>
            ${data.totalForecast.toLocaleString(undefined, { maximumFractionDigits: 0 })}
          </p>
          <div className="mt-1 flex items-center justify-end gap-1 text-[11px] font-bold text-emerald-400">
             <span>↑</span>
             <span>Optimized Calculation</span>
          </div>
        </motion.div>
      </div>

      {/* Main Graph Card */}
      <motion.section 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="glass-card overflow-hidden rounded-[2.5rem] p-8"
      >
        <div className="mb-8 block md:flex md:items-center md:justify-between">
          <div>
            <h3 className={`text-xl font-bold ${isDark ? "text-white" : "text-slate-800"}`}>Spending Trajectory</h3>
            <p className="text-sm text-slate-400">Timeline of historical spend and next-month projection.</p>
          </div>
          <div className="mt-4 flex gap-4 md:mt-0">
             <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-gold" />
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-400 opacity-80">History</span>
             </div>
             <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-sapphire" style={{ border: "2px dashed #fff" }} />
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-400 opacity-80">Projected</span>
             </div>
          </div>
        </div>

        <div className="h-[400px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={combinedTrend} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="mainGold" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#c9a84c" stopOpacity={0.6} />
                  <stop offset="95%" stopColor="#c9a84c" stopOpacity={0.02} />
                </linearGradient>
                <linearGradient id="mainBlue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.6} />
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0.02} />
                </linearGradient>
              </defs>
              <CartesianGrid stroke="rgba(255,255,255,0.04)" vertical={false} />
              <XAxis 
                dataKey="month" 
                stroke="rgba(148,163,184,0.4)" 
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 11, fontWeight: 600, fill: isDark ? "#94a3b8" : "#475569" }}
                dy={10}
              />
              <YAxis 
                stroke="rgba(148,163,184,0.4)"
                axisLine={false}
                tickLine={false}
                tickFormatter={(val) => `$${val > 999 ? (val/1000).toFixed(0)+'k' : val}`}
                tick={{ fontSize: 11, fontWeight: 600, fill: isDark ? "#94a3b8" : "#475569" }}
              />
              <Tooltip content={<GlassTooltip />} />
              <Area
                type="monotone"
                dataKey="total"
                name="Total Spend"
                stroke="#c9a84c"
                strokeWidth={3}
                fill="url(#mainGold)"
                activeDot={{ r: 6, fill: "#fff", stroke: "#c9a84c", strokeWidth: 2 }}
                connectNulls
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </motion.section>

      {/* Grid for extra charts */}
      <div className="grid gap-6 lg:grid-cols-2">
         {/* Category Mix */}
         <motion.section 
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ delay: 0.2 }}
           className="glass-card rounded-[2rem] p-7"
         >
           <h3 className={`mb-6 text-xl font-bold ${isDark ? "text-white" : "text-slate-800"}`}>Category Mix Breakdown</h3>
           <div className="h-[300px] w-full">
             <ResponsiveContainer width="100%" height="100%">
               <PieChart>
                  <Pie
                    data={data.forecast}
                    dataKey="forecast"
                    nameKey="category"
                    outerRadius={100}
                    innerRadius={65}
                    paddingAngle={6}
                    stroke="none"
                  >
                    {data.forecast.map((entry, index) => (
                      <Cell key={index} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip content={<GlassTooltip />} />
                  <Legend 
                    verticalAlign="bottom" 
                    iconType="circle"
                    formatter={(val) => <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 opacity-80">{val}</span>}
                  />
               </PieChart>
             </ResponsiveContainer>
           </div>
         </motion.section>

         {/* Delta Analysis */}
         <motion.section 
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ delay: 0.3 }}
           className="glass-card rounded-[2rem] p-7"
         >
            <h3 className={`mb-6 text-xl font-bold ${isDark ? "text-white" : "text-slate-800"}`}>Projected vs Prev Month</h3>
            <div className="h-[300px] w-full">
               <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={data.forecast} layout="vertical" margin={{ left: 20, right: 30 }}>
                     <XAxis type="number" hide />
                     <YAxis 
                        type="category" 
                        dataKey="category" 
                        stroke="rgba(148,163,184,0.4)"
                        tick={{ fontSize: 10, fontWeight: 700, fill: isDark ? "#94a3b8" : "#475569" }}
                        axisLine={false}
                        tickLine={false}
                        width={100}
                     />
                     <Tooltip content={<GlassTooltip />} cursor={{ fill: "rgba(255,255,255,0.05)" }} />
                     <Bar 
                        dataKey="forecast" 
                        name="Projected"
                        radius={[0, 8, 8, 0]}
                        barSize={18}
                     >
                        {data.forecast.map((entry, index) => (
                           <Cell key={`cell-${index}`} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                        ))}
                     </Bar>
                  </BarChart>
               </ResponsiveContainer>
            </div>
         </motion.section>
      </div>

      {/* Numerical Data Summary Table */}
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="glass-card overflow-hidden rounded-[2rem]"
      >
         <div className="p-7">
            <h3 className={`text-xl font-bold ${isDark ? "text-white" : "text-slate-800"}`}>Forecast Details</h3>
            <p className="text-sm text-slate-400">Detailed numerical output per category.</p>
         </div>
         <div className="overflow-x-auto px-7 pb-7">
            <table className="w-full text-left">
               <thead>
                  <tr className="border-b border-white/10 uppercase text-[10px] tracking-[0.2em] opacity-40">
                     <th className="pb-3 pr-4">Category</th>
                     <th className="pb-3 pr-4">Mean Spend</th>
                     <th className="pb-3 pr-4">Projected</th>
                     <th className="pb-3 text-right">Confidence</th>
                  </tr>
               </thead>
               <tbody className="divide-y divide-white/[0.04]">
                  {data.forecast.map((item, idx) => {
                     const mean = item.historical.length > 0 
                        ? item.historical.reduce((s, r)=> s+r.total, 0) / item.historical.length 
                        : 0;
                     const isUp = item.forecast > mean;
                     return (
                        <tr key={idx} className="group transition hover:bg-white/[0.02]">
                           <td className="py-4 pr-4">
                              <span className="text-sm font-bold text-slate-200">{item.category}</span>
                           </td>
                           <td className="py-4 pr-4">
                              <span className="text-sm text-slate-400">${Number(mean.toFixed(0)).toLocaleString()}</span>
                           </td>
                           <td className="py-4 pr-4">
                              <span className="text-sm font-black text-white">${item.forecast.toLocaleString()}</span>
                           </td>
                           <td className="py-4 text-right">
                              <span className={`badge ${isUp ? "badge-rose" : "badge-green"}`}>
                                 {isUp ? "↑ Growth" : "↓ Reduction"}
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
