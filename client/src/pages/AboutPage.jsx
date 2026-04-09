import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { useTheme } from "../state/ThemeContext";
import { PublicNavbar } from "../components/PublicNavbar";

const TEAM = [
  { name: "Arjun Mehta",    role: "CEO & Co-founder",         avatar: "AM", color: "#c9a84c", bio: "Former Goldman Sachs VP with 14 years in financial risk modeling." },
  { name: "Priya Sharma",   role: "CTO & Co-founder",         avatar: "PS", color: "#3b82f6", bio: "Ex-Google engineer, built fraud detection systems at scale." },
  { name: "David Chen",     role: "Head of Risk Science",     avatar: "DC", color: "#10b981", bio: "PhD in Quantitative Finance, published 12 papers on risk analytics." },
  { name: "Sofia Müller",   role: "VP Product",               avatar: "SM", color: "#8b5cf6", bio: "Designed enterprise fintech products for 200+ institutions globally." },
  { name: "James Okafor",   role: "Head of Security",         avatar: "JO", color: "#f43f5e", bio: "Former CISO at two Fortune 500 companies. SOC-2, ISO 27001 expert." },
  { name: "Zara Al-Rashid", role: "Head of Client Success",   avatar: "ZA", color: "#06b6d4", bio: "Helped 300+ finance teams transform their expense management workflows." },
];

const VALUES = [
  { icon: "🔒", title: "Security First",    desc: "Every decision is anchored in protecting your financial data. We are SOC-2 Type II and ISO 27001 certified." },
  { icon: "💡", title: "Radical Clarity",   desc: "Complex financial risk should be instantly understandable. We turn data overload into decisive clarity." },
  { icon: "🚀", title: "Always Innovating", desc: "Our AI and ML models are continuously trained on the latest financial patterns and fraud vectors." },
  { icon: "🤝", title: "Client Obsession",  desc: "We measure success by your outcomes — cost savings, risk reduction, and compliance confidence." },
];

const MILESTONES = [
  { year: "2019", event: "Founded in Mumbai. First line of code written in a 200sqft co-working space." },
  { year: "2020", event: "Closed $4M seed round. First 10 enterprise clients onboarded." },
  { year: "2021", event: "Launched AI Anomaly Detection — caught $12M in fraud in first 6 months." },
  { year: "2022", event: "Series A: $22M. Expanded to 15 countries. SOC-2 certified." },
  { year: "2023", event: "1,000+ enterprise clients. Launched Currency Intel & Executive Reporting modules." },
  { year: "2024", event: "Series B: $75M. ISO 27001 certified. Reached $2.4T in transactions analyzed." },
  { year: "2026", event: "Next-gen AI engine launched. 8 Intelligence Modules. 1,200+ clients. Global." },
];

export const AboutPage = () => {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const bg = isDark ? "#06080f" : "#f8fafc";
  const cardBg = isDark ? "rgba(255,255,255,0.04)" : "rgba(255,255,255,0.90)";
  const border = isDark ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.08)";
  const text = isDark ? "#e2e8f0" : "#1e293b";
  const sub = isDark ? "#94a3b8" : "#64748b";
  const gold = "#c9a84c";

  return (
    <div style={{ minHeight: "100vh", background: isDark ? "linear-gradient(160deg,#06080f,#0b0e1a,#0d1222)" : "linear-gradient(160deg,#f8fafc,#eef2ff,#f0fdf4)", color: text, fontFamily: "'Inter','DM Sans',system-ui,sans-serif", overflowX: "hidden" }}>
      <PublicNavbar />

      {/* Ambient orbs */}
      <div style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 0 }}>
        <div style={{ position: "absolute", width: 600, height: 600, borderRadius: "50%", top: -200, left: -200, background: `radial-gradient(circle, ${isDark ? "rgba(201,168,76,0.09)" : "rgba(201,168,76,0.12)"}, transparent 70%)`, filter: "blur(80px)", animation: "aboutDrift 16s ease-in-out infinite alternate" }} />
        <div style={{ position: "absolute", width: 500, height: 500, borderRadius: "50%", bottom: 0, right: -100, background: `radial-gradient(circle, ${isDark ? "rgba(59,130,246,0.08)" : "rgba(59,130,246,0.10)"}, transparent 70%)`, filter: "blur(80px)" }} />
      </div>

      {/* ── HERO ── */}
      <section style={{ position: "relative", zIndex: 1, padding: "130px 24px 80px", textAlign: "center" }}>
        <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: [0.16,1,0.3,1] }}>
          <div style={{ display: "inline-flex", padding: "5px 18px", borderRadius: 99, background: `${gold}15`, border: `1px solid ${gold}30`, marginBottom: 24 }}>
            <span style={{ fontSize: 11, fontWeight: 700, color: gold, textTransform: "uppercase", letterSpacing: "0.15em" }}>Our Story</span>
          </div>
          <h1 style={{ fontSize: "clamp(2.5rem,5vw,4rem)", fontWeight: 900, letterSpacing: "-0.04em", lineHeight: 1.08, margin: "0 auto 20px", maxWidth: 800 }}>
            <span style={{ background: `linear-gradient(135deg,${text} 20%,${gold} 70%)`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
              We're Building the Future<br />of Financial Intelligence
            </span>
          </h1>
          <p style={{ fontSize: "clamp(1rem,2vw,1.2rem)", color: sub, maxWidth: 640, margin: "0 auto", lineHeight: 1.75 }}>
            Founded in 2019, Secure FinTech has grown from a Mumbai startup to a global platform trusted by 1,200+ enterprises across 15 countries — all with one mission: make financial risk <em>invisible</em>.
          </p>
        </motion.div>
      </section>

      {/* ── VALUES ── */}
      <section style={{ padding: "20px 24px 80px", position: "relative", zIndex: 1 }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 48 }}>
            <p style={{ fontSize: 11, fontWeight: 700, color: gold, textTransform: "uppercase", letterSpacing: "0.15em", marginBottom: 10 }}>What Drives Us</p>
            <h2 style={{ fontSize: "clamp(1.8rem,3vw,2.5rem)", fontWeight: 900, letterSpacing: "-0.03em", margin: 0 }}>Our Core Values</h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(240px,1fr))", gap: 20 }}>
            {VALUES.map((v, i) => (
              <motion.div key={v.title} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}
                whileHover={{ y: -6 }}
                style={{ background: cardBg, border: `1px solid ${border}`, borderRadius: 24, padding: 28, backdropFilter: "blur(20px)", boxShadow: isDark ? "0 8px 32px rgba(0,0,0,0.25)" : "0 4px 24px rgba(0,0,0,0.07)", transition: "all 220ms ease" }}>
                <div style={{ fontSize: 32, marginBottom: 14 }}>{v.icon}</div>
                <h3 style={{ fontSize: 16, fontWeight: 800, color: text, margin: "0 0 8px" }}>{v.title}</h3>
                <p style={{ fontSize: 13, color: sub, lineHeight: 1.7, margin: 0 }}>{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TIMELINE ── */}
      <section style={{ padding: "20px 24px 80px", position: "relative", zIndex: 1 }}>
        <div style={{ maxWidth: 800, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 48 }}>
            <p style={{ fontSize: 11, fontWeight: 700, color: gold, textTransform: "uppercase", letterSpacing: "0.15em", marginBottom: 10 }}>Our Journey</p>
            <h2 style={{ fontSize: "clamp(1.8rem,3vw,2.5rem)", fontWeight: 900, letterSpacing: "-0.03em", margin: 0 }}>From Startup to Global</h2>
          </div>
          <div style={{ position: "relative", paddingLeft: 36 }}>
            <div style={{ position: "absolute", left: 10, top: 0, bottom: 0, width: 2, background: `linear-gradient(to bottom,${gold}80,#3b82f640,transparent)` }} />
            {MILESTONES.map((m, i) => (
              <motion.div key={m.year} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.06 }}
                style={{ position: "relative", marginBottom: 28 }}>
                <div style={{ position: "absolute", left: -26, top: 4, width: 14, height: 14, borderRadius: "50%", background: i === MILESTONES.length - 1 ? gold : "#3b82f6", boxShadow: `0 0 12px ${i === MILESTONES.length - 1 ? gold : "#3b82f6"}60`, border: `2px solid ${bg}` }} />
                <p style={{ fontSize: 11, fontWeight: 800, color: gold, textTransform: "uppercase", letterSpacing: "0.12em", margin: "0 0 4px" }}>{m.year}</p>
                <p style={{ fontSize: 14, color: text, lineHeight: 1.65, margin: 0 }}>{m.event}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TEAM ── */}
      <section style={{ padding: "20px 24px 100px", position: "relative", zIndex: 1 }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 48 }}>
            <p style={{ fontSize: 11, fontWeight: 700, color: gold, textTransform: "uppercase", letterSpacing: "0.15em", marginBottom: 10 }}>Leadership</p>
            <h2 style={{ fontSize: "clamp(1.8rem,3vw,2.5rem)", fontWeight: 900, letterSpacing: "-0.03em", margin: 0 }}>Meet the Team</h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))", gap: 20 }}>
            {TEAM.map((t, i) => (
              <motion.div key={t.name} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.07 }}
                whileHover={{ y: -6 }}
                style={{ background: cardBg, border: `1px solid ${border}`, borderRadius: 24, padding: 24, backdropFilter: "blur(20px)", boxShadow: isDark ? "0 8px 32px rgba(0,0,0,0.25)" : "0 4px 24px rgba(0,0,0,0.07)", display: "flex", gap: 16, alignItems: "flex-start" }}>
                <div style={{ width: 52, height: 52, borderRadius: 16, background: `linear-gradient(135deg,${t.color},${t.color}88)`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 15, fontWeight: 900, color: "#fff", flexShrink: 0, boxShadow: `0 4px 16px ${t.color}40` }}>{t.avatar}</div>
                <div>
                  <p style={{ fontSize: 15, fontWeight: 800, color: text, margin: "0 0 2px" }}>{t.name}</p>
                  <p style={{ fontSize: 11, fontWeight: 700, color: t.color, margin: "0 0 8px", textTransform: "uppercase", letterSpacing: "0.06em" }}>{t.role}</p>
                  <p style={{ fontSize: 12, color: sub, lineHeight: 1.6, margin: 0 }}>{t.bio}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section style={{ padding: "0 24px 100px", position: "relative", zIndex: 1 }}>
        <div style={{ maxWidth: 700, margin: "0 auto", textAlign: "center" }}>
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            style={{ background: isDark ? `linear-gradient(135deg,${gold}10,rgba(59,130,246,0.08))` : `linear-gradient(135deg,${gold}15,rgba(59,130,246,0.10))`, border: `1px solid ${gold}25`, borderRadius: 32, padding: "56px 40px", backdropFilter: "blur(24px)" }}>
            <div style={{ fontSize: 48, marginBottom: 12 }}>💎</div>
            <h2 style={{ fontSize: "clamp(1.6rem,3vw,2.2rem)", fontWeight: 900, letterSpacing: "-0.03em", margin: "0 0 12px", background: `linear-gradient(135deg,${text} 20%,${gold})`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>Join 1,200+ Enterprise Teams</h2>
            <p style={{ fontSize: 15, color: sub, maxWidth: 440, margin: "0 auto 32px", lineHeight: 1.7 }}>See how we can transform your organization's financial risk management.</p>
            <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
              <Link to="/login" style={{ padding: "14px 36px", borderRadius: 16, fontSize: 14, fontWeight: 800, background: "linear-gradient(120deg,#c9a84c,#3b82f6)", color: "#fff", textDecoration: "none", boxShadow: "0 6px 28px rgba(201,168,76,0.35)" }}>Start Free Trial →</Link>
              <Link to="/contact" style={{ padding: "14px 36px", borderRadius: 16, fontSize: 14, fontWeight: 700, background: cardBg, border: `1px solid ${border}`, color: text, textDecoration: "none" }}>Contact Sales</Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ borderTop: `1px solid ${border}`, padding: "24px 40px", display: "flex", flexWrap: "wrap", gap: 16, justifyContent: "space-between", alignItems: "center", position: "relative", zIndex: 1 }}>
        <p style={{ margin: 0, fontSize: 12, color: sub }}>© 2026 Secure FinTech Platform · All rights reserved</p>
        <div style={{ display: "flex", gap: 20 }}>
          {["Privacy", "Terms", "Security"].map(l => <Link key={l} to="/" style={{ fontSize: 12, color: sub, textDecoration: "none" }}>{l}</Link>)}
        </div>
      </footer>

      <style>{`@keyframes aboutDrift { 0%{transform:translate(0,0) scale(1)} 50%{transform:translate(30px,-20px) scale(1.05)} 100%{transform:translate(-15px,15px) scale(0.98)} } html{scroll-behavior:smooth}`}</style>
    </div>
  );
};
