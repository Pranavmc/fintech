import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { PublicNavbar } from "../components/PublicNavbar";
import { useTheme } from "../state/ThemeContext";

const MODULES = [
  {
    slug: "risk-heatmap",     title: "Risk Heatmap",      icon: "🔥", color: "#f43f5e",
    gradient: "linear-gradient(135deg,#f43f5e,#be123c)",
    tagline: "Visualize & Neutralize Financial Risk",
    desc: "Interactive 5×5 impact × likelihood matrix with real-time radar scoring, bubble exposure chart, and domain benchmarking.",
    badges: ["Real-time", "SOC-2", "Radar Scoring"],
  },
  {
    slug: "anomaly-detector", title: "Anomaly Detector",  icon: "⚡", color: "#8b5cf6",
    gradient: "linear-gradient(135deg,#8b5cf6,#6d28d9)",
    tagline: "AI-Powered Fraud Detection",
    desc: "ML engine that flags irregular spending, duplicate invoices, and unusual vendors using z-score analysis and live timeline spikes.",
    badges: ["ML Powered", "2ms Detection", "Auto-Triage"],
  },
  {
    slug: "budget-planner",   title: "Budget Planner",    icon: "📊", color: "#10b981",
    gradient: "linear-gradient(135deg,#10b981,#047857)",
    tagline: "Precision Budget Tracking",
    desc: "Compare actuals vs budgets with grouped bars, animated radial gauges, and goal progress bars across every department.",
    badges: ["Real-time", "Variance Alerts", "Goal Tracker"],
  },
  {
    slug: "currency-intel",   title: "Currency Intel",    icon: "💱", color: "#06b6d4",
    gradient: "linear-gradient(135deg,#06b6d4,#0e7490)",
    tagline: "Global FX Insights",
    desc: "Live scrolling ticker for 8+ pairs, clickable sparkline cards, 60h trend chart, instant converter, and regional P&L exposure.",
    badges: ["Live FX", "28+ Pairs", "Exposure Map"],
  },
  {
    slug: "executive-report", title: "Executive Report",  icon: "📋", color: "#c9a84c",
    gradient: "linear-gradient(135deg,#c9a84c,#a6841c)",
    tagline: "Board-Ready Analytics",
    desc: "6 KPI cards, multi-layer trend overlay, stacked quarterly bars, department pie, and radar — all exportable as a PDF.",
    badges: ["PDF Export", "6 KPIs", "Period Selector"],
  },
  {
    slug: "ai-forecasting",   title: "AI Forecasting",    icon: "◉",  color: "#3b82f6",
    gradient: "linear-gradient(135deg,#3b82f6,#1d4ed8)",
    tagline: "Predictive Spend Modeling",
    desc: "ARIMA-inspired time-series with 95% confidence bands, multi-model comparison, and trend/seasonal/residual decomposition.",
    badges: ["94% Accuracy", "90-Day Horizon", "ARIMA"],
  },
  {
    slug: "policy-simulator", title: "Policy Simulator",  icon: "⬡",  color: "#a855f7",
    gradient: "linear-gradient(135deg,#a855f7,#7e22ce)",
    tagline: "Test Approval Workflows",
    desc: "Animated approval pipeline, stacked outcome bars, donut breakdown, and what-if scenario simulation in a risk-free sandbox.",
    badges: ["8ms Simulation", "156 Policies", "Batch Testing"],
  },
  {
    slug: "compliance-audit", title: "Compliance Audit",  icon: "◈",  color: "#f97316",
    gradient: "linear-gradient(135deg,#f97316,#c2410c)",
    tagline: "Complete Governance Intelligence",
    desc: "SVG arc compliance score gauge, regulatory radar (SOC-2, GDPR, PCI DSS), score trend chart, and vertical audit event timeline.",
    badges: ["SOC-2", "GDPR", "ISO 27001"],
  },
];

const container = { hidden: {}, show: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } } };
const item = { hidden: { opacity: 0, y: 32 }, show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.16,1,0.3,1] } } };

export const ModulesPage = () => {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const bg = isDark
    ? "linear-gradient(160deg,#06080f 0%,#0b0e1a 40%,#0d1222 70%,#080b16 100%)"
    : "linear-gradient(160deg,#f8fafc 0%,#eef2ff 45%,#f0fdf4 100%)";
  const text = isDark ? "#e2e8f0" : "#1e293b";
  const sub = isDark ? "#94a3b8" : "#64748b";
  const cardBg = isDark ? "rgba(255,255,255,0.04)" : "rgba(255,255,255,0.88)";
  const cardBorder = isDark ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.08)";

  return (
    <div style={{ minHeight:"100vh", background:bg, color:text, fontFamily:"'Inter','DM Sans',system-ui,sans-serif", overflowX:"hidden" }}>
      <PublicNavbar />

      {/* Ambient orbs */}
      <div style={{ position:"fixed", inset:0, pointerEvents:"none", zIndex:0 }}>
        <div style={{ position:"absolute", width:700, height:700, borderRadius:"50%", top:-250, left:-150, background:`radial-gradient(circle,rgba(201,168,76,${isDark?".09":".11"}),transparent 70%)`, filter:"blur(80px)", animation:"modulesDrift 18s ease-in-out infinite alternate" }} />
        <div style={{ position:"absolute", width:550, height:550, borderRadius:"50%", bottom:-150, right:-100, background:`radial-gradient(circle,rgba(59,130,246,${isDark?".09":".11"}),transparent 70%)`, filter:"blur(80px)", animation:"modulesDrift 22s ease-in-out infinite alternate-reverse" }} />
        <div style={{ position:"absolute", width:400, height:400, borderRadius:"50%", top:"45%", right:"25%", background:`radial-gradient(circle,rgba(139,92,246,${isDark?".07":".09"}),transparent 70%)`, filter:"blur(60px)" }} />
      </div>

      {/* ── HERO ── */}
      <section style={{ position:"relative", zIndex:1, padding:"130px 24px 60px", textAlign:"center" }}>
        <motion.div initial={{ opacity:0, y:40 }} animate={{ opacity:1, y:0 }} transition={{ duration:0.8, ease:[0.16,1,0.3,1] }}>
          <div style={{ display:"inline-flex", alignItems:"center", gap:8, padding:"5px 20px", borderRadius:99, background:"rgba(201,168,76,0.12)", border:"1px solid rgba(201,168,76,0.30)", marginBottom:24 }}>
            <span style={{ width:7, height:7, borderRadius:"50%", background:"#c9a84c", boxShadow:"0 0 8px #c9a84c80", animation:"modPulse 2s ease infinite" }} />
            <span style={{ fontSize:11, fontWeight:700, color:"#c9a84c", textTransform:"uppercase", letterSpacing:"0.16em" }}>8 Intelligence Modules</span>
          </div>
          <h1 style={{ fontSize:"clamp(2.6rem,5.5vw,4.2rem)", fontWeight:900, letterSpacing:"-0.04em", lineHeight:1.07, margin:"0 auto 18px", maxWidth:780 }}>
            <span style={{ background:`linear-gradient(135deg,${text} 20%,#c9a84c 60%,#3b82f6 90%)`, WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent", backgroundClip:"text" }}>
              One Platform.<br />Every Financial Intelligence Tool.
            </span>
          </h1>
          <p style={{ fontSize:"clamp(0.95rem,1.8vw,1.15rem)", color:sub, maxWidth:590, margin:"0 auto", lineHeight:1.75 }}>
            Click any module below to explore its full capabilities, interactive visualizations, and how it fits into your finance workflow.
          </p>
        </motion.div>
      </section>

      {/* ── MODULE GRID ── */}
      <section style={{ padding:"20px 24px 120px", position:"relative", zIndex:1 }}>
        <div style={{ maxWidth:1220, margin:"0 auto" }}>
          <motion.div variants={container} initial="hidden" animate="show"
            style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(340px,1fr))", gap:24 }}>
            {MODULES.map((mod) => (
              <motion.div key={mod.slug} variants={item}>
                <Link to={`/module/${mod.slug}`} style={{ textDecoration:"none", display:"block", height:"100%" }}>
                  <motion.div
                    whileHover={{ y:-8, scale:1.018 }}
                    transition={{ type:"spring", stiffness:350, damping:22 }}
                    style={{
                      background: cardBg,
                      border: `1px solid ${cardBorder}`,
                      borderTop: `2px solid ${mod.color}45`,
                      borderRadius: 28,
                      padding: 28,
                      backdropFilter: "blur(28px)",
                      boxShadow: isDark ? "0 8px 36px rgba(0,0,0,0.28)" : "0 4px 24px rgba(0,0,0,0.07)",
                      cursor: "pointer",
                      position: "relative",
                      overflow: "hidden",
                      height: "100%",
                      boxSizing: "border-box",
                      transition: "box-shadow 200ms ease, border-color 200ms ease",
                    }}
                    onHoverStart={e => { e.target.style && (e.target.style.boxShadow = `0 20px 60px rgba(0,0,0,0.35),0 0 30px ${mod.color}18`); }}
                  >
                    {/* Glow blob */}
                    <div style={{ position:"absolute", top:-40, right:-40, width:140, height:140, borderRadius:"50%", background:`radial-gradient(circle,${mod.color}18,transparent 70%)`, pointerEvents:"none" }} />

                    {/* Header */}
                    <div style={{ display:"flex", alignItems:"flex-start", justifyContent:"space-between", marginBottom:18 }}>
                      <motion.div
                        animate={{ y:[0,-5,0] }}
                        transition={{ duration:3, repeat:Infinity, ease:"easeInOut", delay: MODULES.findIndex(m=>m.slug===mod.slug) * 0.3 }}
                        style={{ width:56, height:56, borderRadius:18, display:"flex", alignItems:"center", justifyContent:"center", fontSize:26, background:`${mod.color}15`, border:`1.5px solid ${mod.color}30`, boxShadow:`0 0 20px ${mod.color}20` }}
                      >
                        {mod.icon}
                      </motion.div>
                      <div style={{ display:"flex", alignItems:"center", gap:6, padding:"5px 12px", borderRadius:99, background:`${mod.color}12`, border:`1px solid ${mod.color}28` }}>
                        <span style={{ fontSize:10, fontWeight:700, color:mod.color, textTransform:"uppercase", letterSpacing:"0.12em" }}>Explore →</span>
                      </div>
                    </div>

                    {/* Title */}
                    <h2 style={{ fontSize:19, fontWeight:900, color:text, margin:"0 0 6px", letterSpacing:"-0.02em" }}>{mod.title}</h2>
                    <p style={{ fontSize:12, fontWeight:700, color:mod.color, margin:"0 0 14px", opacity:0.85 }}>{mod.tagline}</p>

                    {/* Description */}
                    <p style={{ fontSize:13, color:sub, lineHeight:1.7, margin:"0 0 18px" }}>{mod.desc}</p>

                    {/* Badges */}
                    <div style={{ display:"flex", flexWrap:"wrap", gap:6 }}>
                      {mod.badges.map(b => (
                        <span key={b} style={{ padding:"4px 12px", borderRadius:99, fontSize:10, fontWeight:700, background:`${mod.color}10`, border:`1px solid ${mod.color}25`, color:mod.color, letterSpacing:"0.06em" }}>{b}</span>
                      ))}
                    </div>

                    {/* Bottom gradient bar */}
                    <div style={{ position:"absolute", bottom:0, left:0, right:0, height:3, borderRadius:"0 0 28px 28px", background:`linear-gradient(90deg,${mod.color},${mod.color}00)`, opacity:0.5 }} />
                  </motion.div>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ borderTop:`1px solid ${cardBorder}`, padding:"24px 40px", display:"flex", flexWrap:"wrap", gap:16, justifyContent:"space-between", alignItems:"center", position:"relative", zIndex:1 }}>
        <p style={{ margin:0, fontSize:12, color:sub }}>© 2026 Secure FinTech Platform · All rights reserved</p>
        <div style={{ display:"flex", gap:20 }}>
          <Link to="/" style={{ fontSize:12, color:sub, textDecoration:"none" }}>← Home</Link>
          <Link to="/login" style={{ fontSize:12, color:"#c9a84c", textDecoration:"none", fontWeight:600 }}>Sign In →</Link>
        </div>
      </footer>

      <style>{`
        @keyframes modulesDrift { 0%{transform:translate(0,0) scale(1)} 50%{transform:translate(25px,-20px) scale(1.04)} 100%{transform:translate(-10px,15px) scale(0.97)} }
        @keyframes modPulse { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:0.5;transform:scale(0.85)} }
        html { scroll-behavior:smooth }
      `}</style>
    </div>
  );
};
