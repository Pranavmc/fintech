import { useEffect, useState } from "react";
import {
  Area, AreaChart, CartesianGrid,
  Cell, Pie, PieChart,
  ResponsiveContainer, Tooltip, XAxis, YAxis
} from "recharts";
import { motion } from "framer-motion";
import { KpiCard } from "../components/KpiCard";
import { api } from "../lib/api";
import { ComplianceCard } from "../components/ComplianceCard";
import { useAuth } from "../state/AuthContext";
import { Link } from "react-router-dom";

const PIE_COLORS = ["#c9a84c", "#3b82f6", "#10b981", "#8b5cf6", "#f43f5e", "#06b6d4"];

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload?.length) {
    return (
      <div
        className="rounded-2xl px-4 py-3 text-sm"
        style={{
          background: "rgba(10,12,18,0.90)",
          border: "1px solid rgba(201,168,76,0.25)",
          backdropFilter: "blur(20px)",
          boxShadow: "0 8px 32px rgba(0,0,0,0.50)",
          color: "#e2e8f0",
        }}
      >
        {label && <p className="mb-1 text-xs font-semibold uppercase tracking-wider" style={{ color: "rgba(201,168,76,0.75)" }}>{label}</p>}
        {payload.map((p, i) => (
          <p key={i} style={{ color: p.color }}>
            {p.name}: <strong>{p.value}</strong>
          </p>
        ))}
      </div>
    );
  }
  return null;
};

export const DashboardPage = () => {
  const [data, setData] = useState(null);
  const { user } = useAuth();

  useEffect(() => {
    const fetchData = async () => {
      const response = await api.get("/dashboard/summary");
      setData(response.data);
    };
    fetchData();
    const interval = setInterval(fetchData, 30000);
    return () => clearInterval(interval);
  }, []);

  if (!data) {
    return (
      <div className="flex items-center gap-3 py-8 text-slate-400">
        <span className="h-4 w-4 animate-spin rounded-full border-2 border-slate-600 border-t-amber-400" />
        Loading analytics fabric…
      </div>
    );
  }

  return (
    <div className="space-y-7">
      {/* Page header */}
      <div className="flex items-start justify-between gap-4 font-sans">
        <div>
          <p
            className="text-[10px] font-bold uppercase tracking-[0.45em]"
            style={{ color: "var(--gold)" }}
          >
            Live Analytics
          </p>
          <h2
            className="mt-1.5 text-4xl font-black tracking-tight"
            style={{
              background: "linear-gradient(120deg, #f1f5f9 30%, #c9a84c)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            Operational Risk Dashboard
          </h2>
        </div>
        <div
          className="hidden items-center gap-1.5 rounded-xl px-3 py-1.5 md:flex"
          style={{ background: "rgba(16,185,129,0.10)", border: "1px solid rgba(16,185,129,0.20)" }}
        >
          <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]" />
          <span className="text-[11px] font-semibold uppercase tracking-wider text-emerald-300">Live</span>
        </div>
      </div>

      {/* KPI Row */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <KpiCard title="Users"     value={data.kpis.usersCount}                              accent="#00F5FF" />
        <KpiCard title="Spend"     value={`$${data.kpis.totalSpend.toLocaleString()}`}       accent="#0066FF" />
        <KpiCard title="Pending"   value={data.kpis.pendingApprovals}                        accent="#A855F7" />
        <KpiCard title="High Risk" value={data.kpis.highRiskCount}                           accent="#00FF9C" />
      </div>

      {/* Charts */}
      <div className="grid gap-6 xl:grid-cols-[1.7fr_1fr]">
        <motion.section
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.50, delay: 0.1 }}
          className="glass-card rounded-[2rem] p-7"
        >
          <div className="mb-6">
            <h3
              className="text-2xl font-black tracking-tight"
              style={{
                background: "linear-gradient(120deg, #f1f5f9 40%, #c9a84c)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Expense Trends
            </h3>
            <p className="text-sm font-medium text-slate-400">Monthly risk & activity profiles</p>
          </div>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data.trends}>
                <defs>
                  <linearGradient id="goldFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%"  stopColor="#c9a84c" stopOpacity={0.50} />
                    <stop offset="95%" stopColor="#c9a84c" stopOpacity={0.02} />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="rgba(255,255,255,0.05)" vertical={false} />
                <XAxis
                  dataKey="period"
                  stroke="rgba(148,163,184,0.40)"
                  tick={{ fontSize: 10, fontWeight: 700, fill: "#94a3b8" }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  stroke="rgba(148,163,184,0.40)"
                  tick={{ fontSize: 10, fontWeight: 700, fill: "#94a3b8" }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip content={<CustomTooltip />} />
                <Area
                  type="monotone"
                  dataKey="avgRisk"
                  stroke="#c9a84c"
                  strokeWidth={3}
                  fill="url(#goldFill)"
                  dot={{ fill: "#c9a84c", r: 4, strokeWidth: 0 }}
                  activeDot={{ fill: "#fff", r: 6, stroke: "#c9a84c", strokeWidth: 2 }}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.section>

        <motion.section
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.50, delay: 0.18 }}
          className="glass-card rounded-[2rem] p-7"
        >
          <div className="mb-6">
            <h3
              className="text-2xl font-black tracking-tight"
              style={{
                background: "linear-gradient(120deg, #f1f5f9 40%, #3b82f6)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Category Spread
            </h3>
            <p className="text-sm font-medium text-slate-400">Current allocation mix</p>
          </div>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={data.categoryDistribution}
                  dataKey="count"
                  nameKey="category"
                  outerRadius={105}
                  innerRadius={55}
                  paddingAngle={5}
                  stroke="none"
                >
                  {data.categoryDistribution.map((_, idx) => (
                    <Cell key={idx} fill={PIE_COLORS[idx % PIE_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </motion.section>
      </div>

      <div className="grid gap-6 xl:grid-cols-2">
         {user?.role === "Admin" ? <ComplianceCard /> : null}
         
         <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass-card gradient-border flex flex-col items-center justify-center p-8 text-center"
         >
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-sapphire/20 text-2xl text-sapphire mb-4">⬡</div>
            <h3 className="text-xl font-black text-white px-2 mb-2">Policy Engine Active</h3>
            <p className="text-sm text-slate-400 max-w-xs mb-6 px-3">Simulate approval paths and compliance logic for any transaction amount or category.</p>
            <Link 
              to="/policy" 
              className="btn-primary rounded-2xl px-8 py-3.5 text-sm font-bold tracking-widest uppercase"
            >
               Open Policy lab →
            </Link>
         </motion.div>
      </div>

      {/* ── Advanced Modules ── */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="glass-card rounded-[2.5rem] p-7"
      >
        <div className="mb-6 flex items-center justify-between">
          <div>
            <p className="badge badge-violet mb-2">Advanced Intelligence</p>
            <h3 className="text-2xl font-black text-white">Power Modules</h3>
            <p className="text-sm text-slate-400 mt-1">Click any module to open its dedicated workspace</p>
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {[
            { to: "/risk-heatmap",     label: "Risk Heatmap",      icon: "🔥", color: "#f43f5e",  desc: "Interactive impact × likelihood matrix with radar scoring." },
            { to: "/anomaly",          label: "Anomaly Detector",   icon: "⚡", color: "#8b5cf6",  desc: "ML-powered detection of irregular spend and fraud signals." },
            { to: "/budget-planner",   label: "Budget Planner",     icon: "📊", color: "#10b981",  desc: "Track allocations, actuals, and animated savings goals." },
            { to: "/currency-intel",   label: "Currency Intel",     icon: "💱", color: "#06b6d4",  desc: "Live FX ticker, sparklines, and regional exposure analysis." },
            { to: "/executive-report", label: "Executive Report",   icon: "📋", color: "#c9a84c",  desc: "Board-level KPI overview with export-ready charts." },
            ...(user?.role === "Admin" || user?.role === "Manager"
              ? [{ to: "/forecast", label: "Spend Forecast", icon: "◉", color: "#3b82f6", desc: "Predictive spend modeling powered by historical trajectory." }]
              : []),
          ].map((item, i) => (
            <motion.div
              key={item.to}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.32 + i * 0.07 }}
              whileHover={{ y: -4, scale: 1.02 }}
            >
              <Link
                to={item.to}
                className="block rounded-2xl p-5 h-full"
                style={{
                  background: `${item.color}0d`,
                  border: `1.5px solid ${item.color}30`,
                  transition: "all 220ms cubic-bezier(0.34,1.56,0.64,1)",
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.borderColor = `${item.color}70`;
                  e.currentTarget.style.background = `${item.color}18`;
                  e.currentTarget.style.boxShadow = `0 8px 32px ${item.color}25`;
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.borderColor = `${item.color}30`;
                  e.currentTarget.style.background = `${item.color}0d`;
                  e.currentTarget.style.boxShadow = "none";
                }}
              >
                <div className="mb-3 flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl text-xl"
                    style={{ background: `${item.color}20` }}>
                    {item.icon}
                  </div>
                  <p className="text-sm font-black text-white">{item.label}</p>
                </div>
                <p className="text-[11px] text-slate-500 leading-relaxed">{item.desc}</p>
                <div className="mt-4 flex items-center gap-1.5">
                  <span className="text-[10px] font-bold uppercase tracking-widest" style={{ color: item.color }}>Open Module</span>
                  <span style={{ color: item.color }}>→</span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Quick Nav (kept compact below) */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.25 }}
        className="glass-card rounded-[2.5rem] p-7"
      >
        <p className="badge badge-gold mb-3">Quick Navigation</p>
        <div className="flex flex-wrap gap-4">
          {[
            { to: "/expenses", label: "Expense Ledger" },
            ...(user?.role === "Admin" || user?.role === "Manager"
              ? [{ to: "/forecast", label: "Forecast Insights" }, { to: "/policy", label: "Policy Simulator" }]
              : []),
            ...(user?.role === "Admin"
              ? [{ to: "/audit", label: "Full Audit Log" }]
              : []),
            { to: "/profile", label: "User Profile" },
          ].map((item) => (
            <Link
              key={item.label}
              to={item.to}
              className="sidebar-link rounded-2xl border border-white/5 bg-white/[0.04] px-6 py-3 text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-white"
            >
              {item.label}
            </Link>
          ))}
        </div>
      </motion.div>
    </div>
  );
};
