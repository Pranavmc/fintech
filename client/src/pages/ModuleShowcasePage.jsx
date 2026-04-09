import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useState, useEffect, useRef } from "react";
import { PublicNavbar } from "../components/PublicNavbar";
import { useTheme } from "../state/ThemeContext";
import { RiskShowcase } from "./showcase/RiskShowcase";
import { AnomalyShowcase } from "./showcase/AnomalyShowcase";
import { BudgetShowcase } from "./showcase/BudgetShowcase";
import { CurrencyShowcase } from "./showcase/CurrencyShowcase";
import { ExecutiveShowcase } from "./showcase/ExecutiveShowcase";
import { ForecastShowcase } from "./showcase/ForecastShowcase";
import { PolicyShowcase } from "./showcase/PolicyShowcase";
import { ComplianceShowcase } from "./showcase/ComplianceShowcase";

const SHOWCASE_MAP = {
  "risk-heatmap": RiskShowcase,
  "anomaly-detector": AnomalyShowcase,
  "budget-planner": BudgetShowcase,
  "currency-intel": CurrencyShowcase,
  "executive-report": ExecutiveShowcase,
  "ai-forecasting": ForecastShowcase,
  "policy-simulator": PolicyShowcase,
  "compliance-audit": ComplianceShowcase,
};

/* ── Counter hook ── */
function useCounter(target, dur = 1600, start = false) {
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!start) return;
    let s = null;
    const step = (t) => { if (!s) s = t; const p = Math.min((t - s) / dur, 1); setV(Math.floor((1 - Math.pow(1 - p, 3)) * target)); if (p < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  }, [target, dur, start]);
  return v;
}

/* ── MODULE DATA ── */
const MODULES = {
  "risk-heatmap": {
    title: "Risk Heatmap",
    icon: "🔥",
    color: "#f43f5e",
    gradient: "linear-gradient(135deg, #f43f5e, #e11d48, #be123c)",
    tagline: "Visualize, Quantify & Neutralize Financial Risk",
    heroDesc: "Our Risk Heatmap module delivers a multi-dimensional view of your organization's risk exposure. By plotting impact against likelihood across a dynamic 5×5 matrix, finance teams can instantly identify critical vulnerabilities, prioritize mitigation strategies, and track risk posture evolution over time.",
    stats: [
      { label: "Risk Vectors Tracked", value: 847, suffix: "+" },
      { label: "Threat Detection Rate", value: 99, suffix: "%" },
      { label: "Avg Response Time", value: 4, suffix: "min" },
      { label: "Risk Categories", value: 12, suffix: "" },
    ],
    features: [
      { title: "Interactive 5×5 Matrix", desc: "Click any cell to drill into specific risk intersections. Color intensity maps directly to financial exposure magnitude." },
      { title: "Radar Risk Scoring", desc: "Compare your organization's risk posture against industry benchmarks across 8 key domains simultaneously." },
      { title: "Bubble Exposure Chart", desc: "Financial exposure visualized as bubble size, with x-axis showing likelihood and y-axis showing impact severity." },
      { title: "Real-time Updates", desc: "Risk scores recalculate every 30 seconds based on incoming transaction data and external threat feeds." },
      { title: "Historical Trending", desc: "Track how your risk landscape has evolved over weeks, months, and quarters with animated timeline playback." },
      { title: "Export & Compliance", desc: "Generate SOC-2 and ISO 27001 compliant risk reports with one click for board presentations." },
    ],
    charts: {
      area: Array.from({ length: 12 }, (_, i) => ({ month: ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"][i], critical: Math.floor(Math.random()*20+5), high: Math.floor(Math.random()*30+15), medium: Math.floor(Math.random()*40+20) })),
      radar: [
        { domain: "Market", current: 72, benchmark: 60 }, { domain: "Credit", current: 85, benchmark: 70 },
        { domain: "Operational", current: 60, benchmark: 55 }, { domain: "Liquidity", current: 45, benchmark: 50 },
        { domain: "Compliance", current: 90, benchmark: 75 }, { domain: "Technology", current: 68, benchmark: 62 },
      ],
      pie: [
        { name: "Critical", value: 12, color: "#ef4444" }, { name: "High", value: 28, color: "#f97316" },
        { name: "Medium", value: 35, color: "#eab308" }, { name: "Low", value: 25, color: "#22c55e" },
      ],
    },
    cta: { text: "Launch Risk Heatmap", to: "/risk-heatmap" },
  },

  "anomaly-detector": {
    title: "Anomaly Detector",
    icon: "⚡",
    color: "#8b5cf6",
    gradient: "linear-gradient(135deg, #8b5cf6, #7c3aed, #6d28d9)",
    tagline: "AI-Powered Fraud Detection & Spend Intelligence",
    heroDesc: "Leveraging statistical modeling and pattern recognition, our Anomaly Detector continuously scans every transaction for irregularities. From duplicate invoices to unusual spending spikes, the system flags potential fraud before it impacts your bottom line — all visualized in stunning real-time dashboards.",
    stats: [
      { label: "Transactions Scanned", value: 2400, suffix: "K+" },
      { label: "Anomalies Caught", value: 342, suffix: "" },
      { label: "False Positive Rate", value: 2, suffix: "%" },
      { label: "Avg Detection Speed", value: 12, suffix: "ms" },
    ],
    features: [
      { title: "Statistical Z-Score Engine", desc: "Every transaction is scored against historical spending patterns using rolling z-score analysis with adaptive thresholds." },
      { title: "Timeline Visualization", desc: "Anomalies are plotted on an interactive timeline showing spend volume with flagged spikes highlighted in real-time." },
      { title: "Outlier Scatter Analysis", desc: "2D scatter plots reveal clusters and outliers across amount vs. frequency dimensions for instant pattern recognition." },
      { title: "Smart Alert Triage", desc: "AI-powered severity classification routes critical anomalies to the right team members automatically." },
      { title: "Pattern Learning", desc: "The system continuously adapts to your organization's spending patterns, reducing false positives over time." },
      { title: "Forensic Drill-Down", desc: "Click any flagged event to see full transaction details, vendor history, and recommended investigation steps." },
    ],
    charts: {
      area: Array.from({ length: 30 }, (_, i) => ({ day: `Day ${i+1}`, spend: Math.floor(Math.random()*5000+8000) + (i === 7 || i === 19 || i === 25 ? 12000 : 0), anomaly: (i === 7 || i === 19 || i === 25) ? Math.floor(Math.random()*5000+15000) : null })),
      radar: [
        { domain: "Volume", score: 85 }, { domain: "Amount", score: 72 },
        { domain: "Frequency", score: 90 }, { domain: "Vendor", score: 65 },
        { domain: "Category", score: 78 }, { domain: "Timing", score: 88 },
      ],
      scatter: Array.from({ length: 40 }, (_, i) => ({ x: Math.random()*100, y: Math.random()*100, z: Math.random()*800+200, anomaly: Math.random() > 0.8 })),
    },
    cta: { text: "Launch Anomaly Detector", to: "/anomaly" },
  },

  "budget-planner": {
    title: "Budget Planner",
    icon: "📊",
    color: "#10b981",
    gradient: "linear-gradient(135deg, #10b981, #059669, #047857)",
    tagline: "Precision Budgeting with Real-Time Variance Tracking",
    heroDesc: "Transform your budgeting process with intelligent allocation tracking, real-time variance analysis, and animated goal progression. Compare planned vs. actual spend across every department, visualize utilization through radial gauges, and set dynamic savings targets that update automatically.",
    stats: [
      { label: "Budget Accuracy", value: 96, suffix: "%" },
      { label: "Cost Savings Found", value: 340, suffix: "K" },
      { label: "Departments Tracked", value: 24, suffix: "" },
      { label: "Goals Achieved", value: 89, suffix: "%" },
    ],
    features: [
      { title: "Allocation vs Actuals", desc: "Side-by-side grouped bar charts showing planned budget against real spending for every department and category." },
      { title: "Radial Utilization Gauges", desc: "Beautiful circular progress indicators showing real-time budget consumption with color-coded thresholds." },
      { title: "Animated Goal Tracker", desc: "Set savings targets and watch animated progress bars fill as your organization moves toward financial objectives." },
      { title: "Variance Alerts", desc: "Automatic notifications when any department exceeds 80%, 90%, or 100% of their allocated budget." },
      { title: "Forecasting Integration", desc: "Budget projections are enhanced with AI-driven spend forecasting to predict end-of-quarter positions." },
      { title: "Historical Comparison", desc: "Compare current budget performance against previous quarters and years with trend overlay charts." },
    ],
    charts: {
      area: [
        { dept: "Engineering", budget: 120000, actual: 98000 }, { dept: "Marketing", budget: 85000, actual: 92000 },
        { dept: "Sales", budget: 95000, actual: 87000 }, { dept: "Operations", budget: 110000, actual: 105000 },
        { dept: "HR", budget: 65000, actual: 58000 }, { dept: "Finance", budget: 45000, actual: 42000 },
      ],
      radar: [
        { domain: "Engineering", utilization: 82 }, { domain: "Marketing", utilization: 108 },
        { domain: "Sales", utilization: 92 }, { domain: "Operations", utilization: 95 },
        { domain: "HR", utilization: 89 }, { domain: "Finance", utilization: 93 },
      ],
      pie: [
        { name: "Under Budget", value: 45, color: "#10b981" }, { name: "On Track", value: 30, color: "#3b82f6" },
        { name: "Over Budget", value: 15, color: "#f97316" }, { name: "Critical", value: 10, color: "#ef4444" },
      ],
    },
    cta: { text: "Launch Budget Planner", to: "/budget-planner" },
  },

  "currency-intel": {
    title: "Currency Intelligence",
    icon: "💱",
    color: "#06b6d4",
    gradient: "linear-gradient(135deg, #06b6d4, #0891b2, #0e7490)",
    tagline: "Global FX Insights & Regional Exposure Analysis",
    heroDesc: "Monitor 8+ currency pairs in real-time with live ticker strips, sparkline trend cards, and interactive area charts. Our Currency Intelligence module provides instant FX conversion, regional P&L exposure analysis, and historical trend visualization — everything your treasury team needs in one elegant interface.",
    stats: [
      { label: "Currency Pairs", value: 28, suffix: "+" },
      { label: "Update Frequency", value: 5, suffix: "sec" },
      { label: "Exposure Coverage", value: 98, suffix: "%" },
      { label: "Regional Markets", value: 15, suffix: "" },
    ],
    features: [
      { title: "Live FX Ticker", desc: "Scrolling real-time ticker strip displaying 8+ major currency pairs with color-coded momentum indicators." },
      { title: "Sparkline Trend Cards", desc: "Compact visual cards showing 30-day price history for each pair with instant trend identification." },
      { title: "Interactive Area Chart", desc: "Deep-dive into any currency pair with zoomable multi-timeframe area charts and volume overlays." },
      { title: "Currency Converter", desc: "Instant bi-directional conversion tool supporting all tracked pairs with historical rate comparison." },
      { title: "Regional Exposure Table", desc: "See how FX movements impact your P&L across different geographic regions with color-coded impact scores." },
      { title: "Volatility Alerts", desc: "Automated notifications when any tracked pair moves beyond configurable volatility thresholds." },
    ],
    charts: {
      area: Array.from({ length: 30 }, (_, i) => ({ day: `Day ${i+1}`, EURUSD: +(0.91 + Math.random()*0.04).toFixed(4), GBPUSD: +(1.26 + Math.random()*0.05).toFixed(4), USDJPY: +(149 + Math.random()*4).toFixed(2) })),
      radar: [
        { domain: "USD", strength: 82 }, { domain: "EUR", strength: 68 },
        { domain: "GBP", strength: 72 }, { domain: "JPY", strength: 55 },
        { domain: "CHF", strength: 78 }, { domain: "AUD", strength: 60 },
      ],
      pie: [
        { name: "North America", value: 40, color: "#06b6d4" }, { name: "Europe", value: 28, color: "#3b82f6" },
        { name: "Asia Pacific", value: 20, color: "#8b5cf6" }, { name: "Emerging", value: 12, color: "#c9a84c" },
      ],
    },
    cta: { text: "Launch Currency Intel", to: "/currency-intel" },
  },

  "executive-report": {
    title: "Executive Report",
    icon: "📋",
    color: "#c9a84c",
    gradient: "linear-gradient(135deg, #c9a84c, #b8962c, #a6841c)",
    tagline: "Board-Ready Analytics & One-Click PDF Export",
    heroDesc: "Deliver executive-grade financial summaries that command attention in any boardroom. Our Executive Report module distills complex data into 6 key KPIs, multi-layer trend projections, department breakdowns, and comparative analytics — all exportable as a polished PDF with a single click.",
    stats: [
      { label: "KPIs Tracked", value: 48, suffix: "+" },
      { label: "Report Generation", value: 3, suffix: "sec" },
      { label: "Data Sources", value: 12, suffix: "" },
      { label: "Export Formats", value: 4, suffix: "" },
    ],
    features: [
      { title: "6-KPI Command Grid", desc: "Six high-impact metric cards displaying the most critical financial indicators with trend arrows and period comparisons." },
      { title: "Multi-Layer Trend Chart", desc: "Spend, risk, and forecast data overlaid on a single area chart for holistic trend identification." },
      { title: "Department Breakdown", desc: "Stacked bar charts showing spend distribution and risk allocation across all organizational units." },
      { title: "Comparative Analytics", desc: "Pie charts, radar plots, and bar charts comparing performance across multiple dimensions simultaneously." },
      { title: "Period Selector", desc: "Switch between weekly, monthly, quarterly, and annual views with smooth animated transitions." },
      { title: "PDF Export Engine", desc: "Generate boardroom-ready PDF reports with branded headers, chart snapshots, and executive summaries." },
    ],
    charts: {
      area: Array.from({ length: 12 }, (_, i) => ({ month: ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"][i], spend: Math.floor(Math.random()*50000+80000), risk: Math.floor(Math.random()*30+40), forecast: Math.floor(Math.random()*50000+85000) })),
      radar: [
        { domain: "Revenue", score: 88 }, { domain: "Profitability", score: 75 },
        { domain: "Growth", score: 82 }, { domain: "Efficiency", score: 70 },
        { domain: "Risk Mgmt", score: 90 }, { domain: "Compliance", score: 95 },
      ],
      pie: [
        { name: "Engineering", value: 35, color: "#c9a84c" }, { name: "Marketing", value: 22, color: "#3b82f6" },
        { name: "Operations", value: 18, color: "#10b981" }, { name: "Sales", value: 15, color: "#8b5cf6" }, { name: "Other", value: 10, color: "#f43f5e" },
      ],
    },
    cta: { text: "Launch Executive Report", to: "/executive-report" },
  },

  "ai-forecasting": {
    title: "AI Forecasting",
    icon: "◉",
    color: "#3b82f6",
    gradient: "linear-gradient(135deg, #3b82f6, #2563eb, #1d4ed8)",
    tagline: "Predictive Spend Modeling & Confidence Projections",
    heroDesc: "Harness the power of ARIMA-inspired time-series analysis to predict future spend trajectories with remarkable accuracy. Our AI Forecasting engine generates projections with confidence bands, enabling finance teams to anticipate budget needs, identify emerging trends, and make proactive financial decisions.",
    stats: [
      { label: "Forecast Accuracy", value: 94, suffix: "%" },
      { label: "Prediction Horizon", value: 90, suffix: " days" },
      { label: "Models Running", value: 6, suffix: "" },
      { label: "Data Points", value: 50, suffix: "K+" },
    ],
    features: [
      { title: "ARIMA Engine", desc: "Auto-regressive integrated moving average modeling with seasonal decomposition for highly accurate predictions." },
      { title: "Confidence Bands", desc: "Every forecast includes 80% and 95% confidence intervals visualized as gradient shading around the prediction line." },
      { title: "Multi-Scenario Planning", desc: "Run best-case, expected, and worst-case projections simultaneously to prepare for any financial outcome." },
      { title: "Anomaly-Adjusted", desc: "Forecasts automatically exclude detected anomalies to prevent outliers from skewing future predictions." },
      { title: "Trend Decomposition", desc: "Break down time series into trend, seasonal, and residual components for deeper understanding of spend patterns." },
      { title: "Budget Integration", desc: "Forecast outputs feed directly into the Budget Planner module for seamless planning workflows." },
    ],
    charts: {
      area: Array.from({ length: 18 }, (_, i) => ({ month: `M${i+1}`, actual: i < 12 ? Math.floor(Math.random()*30000+70000) : null, forecast: i >= 10 ? Math.floor(Math.random()*20000+75000) : null, upper: i >= 10 ? Math.floor(Math.random()*15000+90000) : null, lower: i >= 10 ? Math.floor(Math.random()*15000+60000) : null })),
      radar: [
        { domain: "Accuracy", score: 94 }, { domain: "Speed", score: 88 },
        { domain: "Coverage", score: 92 }, { domain: "Adaptability", score: 80 },
        { domain: "Granularity", score: 85 }, { domain: "Reliability", score: 91 },
      ],
      pie: [
        { name: "On Track", value: 55, color: "#3b82f6" }, { name: "Above Forecast", value: 20, color: "#f97316" },
        { name: "Below Forecast", value: 18, color: "#10b981" }, { name: "No Data", value: 7, color: "#64748b" },
      ],
    },
    cta: { text: "Launch AI Forecast", to: "/forecast" },
  },

  "policy-simulator": {
    title: "Policy Simulator",
    icon: "⬡",
    color: "#a855f7",
    gradient: "linear-gradient(135deg, #a855f7, #9333ea, #7e22ce)",
    tagline: "Test Approval Workflows Before They Go Live",
    heroDesc: "Simulate any expense approval scenario in a risk-free sandbox environment. Input transaction amounts, categories, and user roles to see exactly how your policy engine responds — complete with routing paths, escalation triggers, and compliance flag analysis. Perfect for policy design and auditor presentations.",
    stats: [
      { label: "Policies Active", value: 156, suffix: "" },
      { label: "Rules Evaluated", value: 12, suffix: "K+" },
      { label: "Simulation Speed", value: 8, suffix: "ms" },
      { label: "Compliance Rate", value: 99, suffix: "%" },
    ],
    features: [
      { title: "Rule Builder", desc: "Visual drag-and-drop policy rule builder with conditional logic, amount thresholds, and category-based routing." },
      { title: "Approval Flow Viz", desc: "See the complete approval chain rendered as an animated flowchart showing every decision node and stakeholder." },
      { title: "What-If Scenarios", desc: "Test transactions against current and proposed policies simultaneously to compare outcomes before deployment." },
      { title: "Compliance Scoring", desc: "Every simulation outputs a compliance confidence score with detailed breakdown of which rules were triggered." },
      { title: "Audit Trail", desc: "Full simulation history with timestamp, user, inputs, and outcomes for regulatory compliance documentation." },
      { title: "Batch Testing", desc: "Upload CSV files of historical transactions to test new policies against thousands of real-world scenarios." },
    ],
    charts: {
      area: Array.from({ length: 12 }, (_, i) => ({ month: ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"][i], approved: Math.floor(Math.random()*200+600), rejected: Math.floor(Math.random()*50+20), escalated: Math.floor(Math.random()*30+10) })),
      radar: [
        { domain: "Speed", score: 95 }, { domain: "Accuracy", score: 90 },
        { domain: "Coverage", score: 88 }, { domain: "Flexibility", score: 82 },
        { domain: "Compliance", score: 97 }, { domain: "User Exp", score: 85 },
      ],
      pie: [
        { name: "Auto-Approved", value: 62, color: "#10b981" }, { name: "Manual Review", value: 23, color: "#3b82f6" },
        { name: "Escalated", value: 10, color: "#f97316" }, { name: "Rejected", value: 5, color: "#ef4444" },
      ],
    },
    cta: { text: "Launch Policy Simulator", to: "/policy" },
  },

  "compliance-audit": {
    title: "Compliance Audit",
    icon: "◈",
    color: "#f97316",
    gradient: "linear-gradient(135deg, #f97316, #ea580c, #c2410c)",
    tagline: "Complete Governance & Regulatory Intelligence",
    heroDesc: "Maintain impeccable governance with a comprehensive audit trail, real-time compliance scoring, and anomaly-linked risk events. Our Compliance Audit module provides finance teams and auditors with instant access to every transaction decision, policy evaluation, and risk flag across the entire organization.",
    stats: [
      { label: "Audit Events", value: 45, suffix: "K+" },
      { label: "Compliance Score", value: 97, suffix: "%" },
      { label: "Regulations Covered", value: 18, suffix: "" },
      { label: "Report Templates", value: 12, suffix: "" },
    ],
    features: [
      { title: "Full Audit Trail", desc: "Every transaction, approval, policy change and user action logged with timestamps, actors, and decision rationale." },
      { title: "Compliance Dashboard", desc: "Real-time compliance health displayed through intuitive score cards, trend lines, and risk heat indicators." },
      { title: "Risk Event Timeline", desc: "Chronological visualization of all risk events, anomaly flags, and compliance breaches with severity coding." },
      { title: "Regulatory Mapping", desc: "Map your internal controls to SOC-2, ISO 27001, GDPR, and other regulatory frameworks automatically." },
      { title: "Evidence Collection", desc: "Automated evidence gathering for audit requirements with organized file attachments and cross-references." },
      { title: "Auditor Portal", desc: "Read-only access portal for external auditors with pre-configured views and filtered data exports." },
    ],
    charts: {
      area: Array.from({ length: 12 }, (_, i) => ({ month: ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"][i], score: Math.floor(Math.random()*5+93), events: Math.floor(Math.random()*50+100), resolved: Math.floor(Math.random()*45+95) })),
      radar: [
        { domain: "SOC-2", score: 97 }, { domain: "ISO 27001", score: 92 },
        { domain: "GDPR", score: 88 }, { domain: "PCI DSS", score: 95 },
        { domain: "HIPAA", score: 85 }, { domain: "SOX", score: 90 },
      ],
      pie: [
        { name: "Compliant", value: 78, color: "#10b981" }, { name: "Minor Issues", value: 15, color: "#eab308" },
        { name: "Needs Review", value: 5, color: "#f97316" }, { name: "Non-Compliant", value: 2, color: "#ef4444" },
      ],
    },
    cta: { text: "Launch Compliance Audit", to: "/audit" },
  },
};

/* ══════════════════════════════════════════════════════════════ */
/*  COMPONENT                                                    */
/* ══════════════════════════════════════════════════════════════ */
export const ModuleShowcasePage = () => {
  const { slug } = useParams();
  const mod = MODULES[slug];
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const [visible, setVisible] = useState(false);
  const heroRef = useRef(null);

  useEffect(() => { setVisible(true); window.scrollTo(0, 0); }, [slug]);

  const ShowcaseComponent = SHOWCASE_MAP[slug] || null;

  if (!mod) {
    return (
      <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", background: "#06080f", color: "#e2e8f0", fontFamily: "'Inter', system-ui, sans-serif" }}>
        <div style={{ textAlign: "center" }}>
          <p style={{ fontSize: 72, marginBottom: 16 }}>🔍</p>
          <h1 style={{ fontSize: 36, fontWeight: 900, marginBottom: 8 }}>Module Not Found</h1>
          <p style={{ color: "#94a3b8", marginBottom: 32 }}>The requested module doesn't exist.</p>
          <Link to="/" style={{ padding: "12px 32px", borderRadius: 16, background: "rgba(201,168,76,0.20)", border: "1px solid rgba(201,168,76,0.40)", color: "#c9a84c", textDecoration: "none", fontWeight: 700 }}>← Back to Home</Link>
        </div>
      </div>
    );
  }

  return (
    <div style={{
      minHeight: "100vh",
      background: isDark
        ? "linear-gradient(160deg, #06080f 0%, #0b0e1a 35%, #0d1222 65%, #080b16 100%)"
        : "linear-gradient(160deg, #f8fafc 0%, #eef2ff 40%, #f0fdf4 100%)",
      color: isDark ? "#e2e8f0" : "#1e293b",
      fontFamily: "'Inter', 'DM Sans', system-ui, sans-serif",
      overflowX: "hidden",
    }}>

      {/* ── Ambient orbs ── */}
      <div style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 0 }}>
        <div style={{ position: "absolute", width: 600, height: 600, borderRadius: "50%", top: -200, left: -100, background: `radial-gradient(circle, ${mod.color}18, transparent 70%)`, filter: "blur(80px)", animation: "showcaseDrift 16s ease-in-out infinite alternate" }} />
        <div style={{ position: "absolute", width: 500, height: 500, borderRadius: "50%", bottom: -150, right: -100, background: `radial-gradient(circle, ${mod.color}12, rgba(59,130,246,0.08) 60%, transparent)`, filter: "blur(70px)", animation: "showcaseDrift 20s ease-in-out infinite alternate-reverse" }} />
      </div>

      {/* ── NAVBAR ── */}
      <PublicNavbar />

      {/* ── HERO ── */}
      <section ref={heroRef} style={{ position: "relative", zIndex: 1, padding: "140px 24px 80px", textAlign: "center" }}>
        <motion.div initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: [0.16,1,0.3,1] }}>
          {/* Icon */}
          <motion.div animate={{ y: [0, -10, 0] }} transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", width: 90, height: 90, borderRadius: 28, fontSize: 44, background: `${mod.color}18`, border: `2px solid ${mod.color}35`, boxShadow: `0 0 60px ${mod.color}20, 0 20px 60px rgba(0,0,0,0.40)`, marginBottom: 28 }}>
            {mod.icon}
          </motion.div>

          {/* Badge */}
          <div style={{ display: "inline-flex", padding: "5px 18px", borderRadius: 99, background: `${mod.color}15`, border: `1px solid ${mod.color}30`, marginBottom: 24 }}>
            <span style={{ fontSize: 11, fontWeight: 700, color: mod.color, textTransform: "uppercase", letterSpacing: "0.15em" }}>Advanced Module</span>
          </div>

          {/* Heading */}
          <h1 style={{ fontSize: "clamp(2.8rem, 5vw, 4.5rem)", fontWeight: 900, letterSpacing: "-0.04em", lineHeight: 1.05, margin: "0 auto 16px", maxWidth: 800 }}>
            <span style={{ background: `linear-gradient(135deg, #f1f5f9 20%, ${mod.color} 70%)`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
              {mod.title}
            </span>
          </h1>

          <p style={{ fontSize: "clamp(1.1rem, 2.2vw, 1.4rem)", fontWeight: 600, color: mod.color, maxWidth: 600, margin: "0 auto 20px", opacity: 0.9 }}>
            {mod.tagline}
          </p>

          <p style={{ fontSize: "clamp(0.95rem, 1.5vw, 1.1rem)", color: "rgba(148,163,184,0.85)", maxWidth: 680, margin: "0 auto 48px", lineHeight: 1.75 }}>
            {mod.heroDesc}
          </p>

          {/* CTA */}
          <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
            <Link to={mod.cta.to} style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "16px 40px", borderRadius: 18, fontSize: 15, fontWeight: 800, background: mod.gradient, color: "#fff", textDecoration: "none", boxShadow: `0 8px 40px ${mod.color}35`, letterSpacing: "0.02em" }}>
              {mod.icon} {mod.cta.text}
            </Link>
            <Link to="/login" style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "16px 40px", borderRadius: 18, fontSize: 15, fontWeight: 700, background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.14)", color: "#e2e8f0", textDecoration: "none", backdropFilter: "blur(12px)" }}>
              Sign Up Free
            </Link>
          </div>
        </motion.div>
      </section>

      {/* ── STATS COUNTERS ── */}
      <section style={{ padding: "40px 24px 80px", position: "relative", zIndex: 1 }}>
        <div style={{ maxWidth: 1000, margin: "0 auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 2, background: "rgba(255,255,255,0.04)", border: `1px solid ${mod.color}20`, borderRadius: 28, overflow: "hidden", backdropFilter: "blur(20px)" }}>
            {mod.stats.map(({ label, value, suffix }, i) => {
              const count = useCounter(value, 1600, visible);
              return (
                <motion.div key={label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 + i * 0.1 }}
                  style={{ padding: "40px 24px", textAlign: "center", borderRight: i < mod.stats.length - 1 ? "1px solid rgba(255,255,255,0.06)" : "none" }}>
                  <p style={{ fontSize: "clamp(2rem, 3.5vw, 2.8rem)", fontWeight: 900, margin: "0 0 6px", background: `linear-gradient(135deg, #f1f5f9, ${mod.color})`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text", letterSpacing: "-0.03em" }}>
                    {count.toLocaleString()}{suffix}
                  </p>
                  <p style={{ fontSize: 11, fontWeight: 700, color: "rgba(148,163,184,0.65)", margin: 0, textTransform: "uppercase", letterSpacing: "0.14em" }}>{label}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── UNIQUE VISUALIZATION SECTION ── */}
      <section style={{ padding: "40px 24px 80px", position: "relative", zIndex: 1 }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} style={{ textAlign: "center", marginBottom: 48 }}>
            <div style={{ display: "inline-flex", padding: "5px 16px", borderRadius: 99, background: `${mod.color}12`, border: `1px solid ${mod.color}28`, marginBottom: 16 }}>
              <span style={{ fontSize: 11, fontWeight: 700, color: mod.color, textTransform: "uppercase", letterSpacing: "0.15em" }}>Live Visualizations</span>
            </div>
            <h2 style={{ fontSize: "clamp(1.8rem, 3.5vw, 2.6rem)", fontWeight: 900, letterSpacing: "-0.03em", margin: 0, background: `linear-gradient(135deg, #f1f5f9 30%, ${mod.color} 80%)`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
              Data That Speaks
            </h2>
          </motion.div>
          {ShowcaseComponent && <ShowcaseComponent color={mod.color} />}
        </div>
      </section>

      {/* ── FEATURES SECTION ── */}
      <section style={{ padding: "40px 24px 100px", position: "relative", zIndex: 1 }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} style={{ textAlign: "center", marginBottom: 56 }}>
            <div style={{ display: "inline-flex", padding: "5px 16px", borderRadius: 99, background: `${mod.color}12`, border: `1px solid ${mod.color}28`, marginBottom: 16 }}>
              <span style={{ fontSize: 11, fontWeight: 700, color: mod.color, textTransform: "uppercase", letterSpacing: "0.15em" }}>Capabilities</span>
            </div>
            <h2 style={{ fontSize: "clamp(1.8rem, 3.5vw, 2.6rem)", fontWeight: 900, letterSpacing: "-0.03em", margin: "0 0 12px", background: `linear-gradient(135deg, #f1f5f9 30%, ${mod.color} 80%)`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
              Everything You Need
            </h2>
            <p style={{ fontSize: 15, color: "rgba(148,163,184,0.75)", maxWidth: 550, margin: "0 auto", lineHeight: 1.7 }}>
              Deep-dive into every capability this module offers.
            </p>
          </motion.div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: 20 }}>
            {mod.features.map((feat, i) => (
              <motion.div
                key={feat.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07 }}
                whileHover={{ y: -6, scale: 1.015 }}
                style={{
                  background: "linear-gradient(135deg, rgba(255,255,255,0.06), rgba(255,255,255,0.02))",
                  border: `1px solid ${mod.color}20`,
                  borderRadius: 24, padding: 28,
                  backdropFilter: "blur(24px)",
                  boxShadow: "0 8px 32px rgba(0,0,0,0.25)",
                  cursor: "default",
                  transition: "all 220ms cubic-bezier(0.34,1.56,0.64,1)",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 14 }}>
                  <div style={{
                    width: 40, height: 40, borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center",
                    background: `${mod.color}15`, fontSize: 16, fontWeight: 900, color: mod.color,
                    boxShadow: `0 0 16px ${mod.color}15`,
                  }}>
                    {String(i + 1).padStart(2, "0")}
                  </div>
                  <h3 style={{ fontSize: 15, fontWeight: 800, color: "#f1f5f9", margin: 0 }}>{feat.title}</h3>
                </div>
                <p style={{ fontSize: 13, color: "rgba(148,163,184,0.80)", lineHeight: 1.7, margin: 0 }}>{feat.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FINAL CTA ── */}
      <section style={{ padding: "20px 24px 100px", position: "relative", zIndex: 1 }}>
        <div style={{ maxWidth: 800, margin: "0 auto" }}>
          <motion.div
            initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            style={{
              background: `linear-gradient(135deg, ${mod.color}12, rgba(59,130,246,0.08), ${mod.color}10)`,
              border: `1px solid ${mod.color}25`,
              borderRadius: 36, padding: "64px 48px", textAlign: "center",
              backdropFilter: "blur(30px)",
              boxShadow: `0 30px 80px rgba(0,0,0,0.40), 0 0 60px ${mod.color}08`,
              position: "relative", overflow: "hidden",
            }}>
            <div style={{ position: "absolute", inset: -2, borderRadius: 36, zIndex: -1, background: `linear-gradient(135deg, ${mod.color}40, #3b82f638, ${mod.color}20)`, backgroundSize: "300% 300%", animation: "showcaseBorderShift 5s ease infinite", filter: "blur(12px)", opacity: 0.5 }} />
            <div style={{ fontSize: 52, marginBottom: 16 }}>{mod.icon}</div>
            <h2 style={{ fontSize: "clamp(1.8rem, 3.5vw, 2.5rem)", fontWeight: 900, letterSpacing: "-0.03em", margin: "0 0 12px", background: `linear-gradient(135deg, #f1f5f9 20%, ${mod.color})`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
              Ready to Experience {mod.title}?
            </h2>
            <p style={{ fontSize: 16, color: "rgba(148,163,184,0.80)", maxWidth: 480, margin: "0 auto 36px", lineHeight: 1.7 }}>
              Start using {mod.title} for free. Set up in under 2 minutes. No credit card required.
            </p>
            <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
              <Link to={mod.cta.to} style={{ display: "inline-flex", alignItems: "center", gap: 10, padding: "16px 40px", borderRadius: 18, fontSize: 15, fontWeight: 800, background: mod.gradient, color: "#fff", textDecoration: "none", boxShadow: `0 8px 40px ${mod.color}40` }}>
                🚀 {mod.cta.text}
              </Link>
              <Link to="/" style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "16px 40px", borderRadius: 18, fontSize: 15, fontWeight: 700, background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.14)", color: "#e2e8f0", textDecoration: "none" }}>
                ← View All Modules
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer style={{ borderTop: "1px solid rgba(255,255,255,0.06)", padding: "28px 40px", display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 12, position: "relative", zIndex: 1 }}>
        <p style={{ margin: 0, fontSize: 12, color: "rgba(148,163,184,0.45)", fontWeight: 500 }}>© 2026 Secure FinTech Platform · All rights reserved</p>
        <div style={{ display: "flex", gap: 24 }}>
          {["Privacy","Security","Docs"].map(l => <span key={l} style={{ fontSize: 12, color: "rgba(148,163,184,0.40)", fontWeight: 600, cursor: "pointer" }}>{l}</span>)}
        </div>
      </footer>

      {/* ── Keyframes ── */}
      <style>{`
        @keyframes showcaseDrift {
          0%   { transform: translate(0,0) scale(1); }
          50%  { transform: translate(30px,-20px) scale(1.05); }
          100% { transform: translate(-15px,15px) scale(0.98); }
        }
        @keyframes showcaseBorderShift {
          0%   { background-position: 0% 50%; }
          50%  { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        html { scroll-behavior: smooth; }
      `}</style>
    </div>
  );
};
