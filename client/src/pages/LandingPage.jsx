import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { useAuth } from "../state/AuthContext";
import { useTheme } from "../state/ThemeContext";
import { PublicNavbar } from "../components/PublicNavbar";

/* ── tiny animated particle canvas ── */
function ParticleCanvas() {
  const ref = useRef(null);
  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let w = (canvas.width  = canvas.offsetWidth);
    let h = (canvas.height = canvas.offsetHeight);
    const resize = () => { w = canvas.width = canvas.offsetWidth; h = canvas.height = canvas.offsetHeight; };
    window.addEventListener("resize", resize);

    const PARTICLE_COUNT = 70;
    const particles = Array.from({ length: PARTICLE_COUNT }, () => ({
      x: Math.random() * w, y: Math.random() * h,
      r: Math.random() * 1.5 + 0.5,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      alpha: Math.random() * 0.5 + 0.1,
      color: Math.random() > 0.5 ? "201,168,76" : "59,130,246",
    }));

    let raf;
    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      particles.forEach(p => {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0) p.x = w; if (p.x > w) p.x = 0;
        if (p.y < 0) p.y = h; if (p.y > h) p.y = 0;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.color},${p.alpha})`;
        ctx.fill();
      });
      // draw connections
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.hypot(dx, dy);
          if (dist < 100) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(201,168,76,${0.06 * (1 - dist / 100)})`;
            ctx.lineWidth = 0.6;
            ctx.stroke();
          }
        }
      }
      raf = requestAnimationFrame(draw);
    };
    draw();
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", resize); };
  }, []);
  return <canvas ref={ref} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none" }} />;
}

/* ── counter animation hook ── */
function useCounter(target, duration = 1800, start = false) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!start) return;
    let startTime = null;
    const step = (ts) => {
      if (!startTime) startTime = ts;
      const progress = Math.min((ts - startTime) / duration, 1);
      const ease = 1 - Math.pow(1 - progress, 3);
      setVal(Math.floor(ease * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [target, duration, start]);
  return val;
}


const STATS = [
  { label: "Transactions Analyzed", value: 2400000, suffix: "+", prefix: "" },
  { label: "Risk Events Caught",    value: 99,      suffix: "%", prefix: "" },
  { label: "Cost Reduction",        value: 34,      suffix: "%", prefix: "" },
  { label: "Enterprise Clients",    value: 1200,    suffix: "+", prefix: "" },
];

const TESTIMONIALS = [
  { name: "Sarah Mitchell", role: "CFO, QuantumEdge Corp", text: "The Risk Heatmap alone saved us $2.4M in Q3. The anomaly alerts are frighteningly accurate.", avatar: "SM" },
  { name: "Raj Patel",      role: "Head of Risk, NovBank", text: "Best-in-class UI. Our board actually looks forward to the Executive Reports now. Unheard of.", avatar: "RP" },
  { name: "Elena Voronova", role: "VP Finance, Stratos Capital", text: "Currency Intel replaced three separate Bloomberg subscriptions. The FX exposure view is stunning.", avatar: "EV" },
];

export const LandingPage = () => {
  const { user } = useAuth();
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const navigate = useNavigate();
  const [statsVisible, setStatsVisible] = useState(false);
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const statsRef = useRef(null);
  const { scrollY } = useScroll();
  const heroY = useTransform(scrollY, [0, 400], [0, -80]);
  const heroOpacity = useTransform(scrollY, [0, 300], [1, 0.4]);
  const text = isDark ? "#e2e8f0" : "#1e293b";
  const sub = isDark ? "#94a3b8" : "#64748b";

  // Redirect if already logged in
  useEffect(() => {
    if (user) navigate("/dashboard");
  }, [user, navigate]);

  // Intersection observer for stats counter
  useEffect(() => {
    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setStatsVisible(true);
    }, { threshold: 0.3 });
    if (statsRef.current) obs.observe(statsRef.current);
    return () => obs.disconnect();
  }, []);

  // Auto-rotate testimonials
  useEffect(() => {
    const t = setInterval(() => setActiveTestimonial(x => (x + 1) % TESTIMONIALS.length), 4000);
    return () => clearInterval(t);
  }, []);

  return (
    <div style={{
      minHeight: "100vh",
      background: isDark
        ? "linear-gradient(160deg, #06080f 0%, #0b0e1a 35%, #0d1222 65%, #080b16 100%)"
        : "linear-gradient(160deg, #f8fafc 0%, #eef2ff 40%, #f0fdf4 100%)",
      color: text,
      fontFamily: "'Inter', 'DM Sans', system-ui, sans-serif",
      overflowX: "hidden",
    }}>
      {/* ── Ambient orbs ── */}
      <div style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 0 }}>
        <div style={{
          position: "absolute", width: 700, height: 700, borderRadius: "50%",
          top: -200, left: -200,
          background: "radial-gradient(circle, rgba(201,168,76,0.10), rgba(59,130,246,0.06) 60%, transparent)",
          filter: "blur(80px)",
          animation: "drift 18s ease-in-out infinite alternate",
        }} />
        <div style={{
          position: "absolute", width: 600, height: 600, borderRadius: "50%",
          bottom: -200, right: -100,
          background: "radial-gradient(circle, rgba(139,92,246,0.12), rgba(59,130,246,0.07) 60%, transparent)",
          filter: "blur(80px)",
          animation: "drift 14s ease-in-out infinite alternate-reverse",
        }} />
        <div style={{
          position: "absolute", width: 400, height: 400, borderRadius: "50%",
          top: "40%", right: "20%",
          background: "radial-gradient(circle, rgba(59,130,246,0.08), transparent 70%)",
          filter: "blur(60px)",
          animation: "drift 20s ease-in-out infinite alternate",
        }} />
      </div>

      {/* ── NAVBAR ── */}
      <PublicNavbar />

      {/* ── HERO ── */}
      <motion.section
        style={{ y: heroY, opacity: heroOpacity }}
        className="relative"
        css={{ position: "relative" }}
      >
        <div style={{ position: "relative", minHeight: "100vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "120px 24px 80px", textAlign: "center", zIndex: 1 }}>
          <ParticleCanvas />

          <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: [0.16,1,0.3,1] }}>
            {/* Badge */}
            <div style={{
              display: "inline-flex", alignItems: "center", gap: 8,
              padding: "6px 18px 6px 10px", borderRadius: 99,
              background: "rgba(201,168,76,0.12)", border: "1px solid rgba(201,168,76,0.30)",
              marginBottom: 32, backdropFilter: "blur(12px)",
            }}>
              <span style={{
                background: "linear-gradient(120deg, #c9a84c, #3b82f6)", borderRadius: 99,
                padding: "2px 8px", fontSize: 10, fontWeight: 800, color: "#fff", letterSpacing: "0.1em", textTransform: "uppercase",
              }}>NEW</span>
              <span style={{ fontSize: 12, fontWeight: 600, color: "rgba(201,168,76,0.85)" }}>10 Advanced Intelligence Modules</span>
            </div>

            {/* Hero heading */}
            <h1 style={{
              fontSize: "clamp(2.8rem, 6vw, 5.5rem)",
              fontWeight: 900, letterSpacing: "-0.04em", lineHeight: 1.05,
              margin: "0 auto 24px", maxWidth: 900,
            }}>
              <span style={{
                background: "linear-gradient(135deg, #f1f5f9 0%, #e2e8f0 30%, #c9a84c 60%, #3b82f6 100%)",
                WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text",
              }}>
                Command Your Finances.<br />Eliminate Risk.
              </span>
            </h1>

            <p style={{ fontSize: "clamp(1rem, 2vw, 1.25rem)", color: "rgba(148,163,184,0.90)", maxWidth: 620, margin: "0 auto 48px", lineHeight: 1.7, fontWeight: 400 }}>
              Enterprise-grade expense management and risk intelligence platform. Real-time anomaly detection, AI forecasting, and board-ready analytics — all in one breathtaking interface.
            </p>

            {/* CTA Buttons */}
            <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
              <Link to="/login" style={{
                display: "inline-flex", alignItems: "center", gap: 8,
                padding: "16px 36px", borderRadius: 18, fontSize: 15, fontWeight: 800,
                background: "linear-gradient(120deg, #c9a84c, #3b82f6, #8b5cf6)",
                backgroundSize: "200% 200%", animation: "btnShimmer 4s ease infinite",
                color: "#fff", textDecoration: "none",
                boxShadow: "0 8px 40px rgba(201,168,76,0.35), 0 1px 0 rgba(255,255,255,0.20) inset",
                letterSpacing: "0.02em",
              }}>
                <span>🚀</span> Launch Platform
              </Link>
              <a href="#features" style={{
                display: "inline-flex", alignItems: "center", gap: 8,
                padding: "16px 36px", borderRadius: 18, fontSize: 15, fontWeight: 700,
                background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.14)",
                color: "#e2e8f0", textDecoration: "none", backdropFilter: "blur(12px)",
                letterSpacing: "0.01em",
              }}>
                Explore Features ↓
              </a>
            </div>
          </motion.div>

          {/* Hero floating cards */}
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4, ease: [0.16,1,0.3,1] }}
            style={{ display: "flex", gap: 16, marginTop: 80, flexWrap: "wrap", justifyContent: "center", position: "relative", zIndex: 2 }}
          >
            {[
              { label: "Risk Score",    value: "62", unit: "/100", color: "#f43f5e", icon: "🔥" },
              { label: "Budget Used",   value: "84", unit: "%",    color: "#10b981", icon: "📊" },
              { label: "Anomalies",     value: "5",  unit: " live",color: "#8b5cf6", icon: "⚡" },
              { label: "FX Live",       value: "$1", unit: "=€0.91",color: "#06b6d4", icon: "💱" },
            ].map((card, i) => (
              <motion.div
                key={card.label}
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 3 + i * 0.5, repeat: Infinity, ease: "easeInOut", delay: i * 0.4 }}
                style={{
                  background: "rgba(255,255,255,0.055)",
                  border: `1px solid ${card.color}30`,
                  backdropFilter: "blur(30px)",
                  borderRadius: 20, padding: "16px 22px",
                  boxShadow: `0 8px 32px rgba(0,0,0,0.40), 0 0 20px ${card.color}15`,
                  minWidth: 130, textAlign: "center",
                }}
              >
                <div style={{ fontSize: 22, marginBottom: 6 }}>{card.icon}</div>
                <p style={{ fontSize: 9, fontWeight: 800, letterSpacing: "0.3em", color: "rgba(148,163,184,0.70)", textTransform: "uppercase", marginBottom: 4 }}>{card.label}</p>
                <p style={{ fontSize: 20, fontWeight: 900, color: card.color, margin: 0 }}>
                  {card.value}<span style={{ fontSize: 12, opacity: 0.75 }}>{card.unit}</span>
                </p>
              </motion.div>
            ))}
          </motion.div>

          {/* Scroll indicator */}
          <motion.div
            animate={{ opacity: [0.4, 1, 0.4], y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            style={{ position: "absolute", bottom: 36, left: "50%", transform: "translateX(-50%)", display: "flex", flexDirection: "column", alignItems: "center", gap: 6, color: "rgba(148,163,184,0.50)" }}
          >
            <span style={{ fontSize: 10, fontWeight: 700, letterSpacing: "0.3em", textTransform: "uppercase" }}>Scroll</span>
            <div style={{ width: 1, height: 40, background: "linear-gradient(to bottom, rgba(201,168,76,0.50), transparent)" }} />
          </motion.div>
        </div>
      </motion.section>

      {/* ── STATS ── */}
      <section ref={statsRef} style={{ padding: "80px 24px", position: "relative", zIndex: 1 }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{
            display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 2,
            background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)",
            borderRadius: 32, overflow: "hidden", backdropFilter: "blur(20px)",
          }}>
            {STATS.map(({ label, value, suffix, prefix }, i) => {
              const count = useCounter(value, 1800, statsVisible);
              return (
                <div key={label} style={{
                  padding: "48px 32px", textAlign: "center",
                  borderRight: i < STATS.length - 1 ? "1px solid rgba(255,255,255,0.06)" : "none",
                }}>
                  <p style={{
                    fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 900, margin: "0 0 8px",
                    background: "linear-gradient(135deg, #f1f5f9, #c9a84c)",
                    WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text",
                    letterSpacing: "-0.03em",
                  }}>
                    {prefix}{count.toLocaleString()}{suffix}
                  </p>
                  <p style={{ fontSize: 12, fontWeight: 600, color: "rgba(148,163,184,0.70)", margin: 0, textTransform: "uppercase", letterSpacing: "0.12em" }}>{label}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section style={{ padding: "60px 24px 100px", position: "relative", zIndex: 1 }}>
        <div style={{ maxWidth: 900, margin: "0 auto", textAlign: "center" }}>
          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
            <div style={{ display: "inline-flex", padding: "5px 16px", borderRadius: 99, background: "rgba(201,168,76,0.10)", border: "1px solid rgba(201,168,76,0.26)", marginBottom: 20 }}>
              <span style={{ fontSize: 11, fontWeight: 700, color: "#e8c97e", textTransform: "uppercase", letterSpacing: "0.15em" }}>Trusted by Leaders</span>
            </div>
            <h2 style={{
              fontSize: "clamp(1.8rem, 3.5vw, 2.8rem)", fontWeight: 900, letterSpacing: "-0.03em", margin: "0 0 48px",
              background: "linear-gradient(135deg, #f1f5f9 40%, #c9a84c)",
              WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text",
            }}>What Our Clients Say</h2>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeTestimonial}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
                style={{
                  background: "linear-gradient(135deg, rgba(255,255,255,0.07), rgba(255,255,255,0.03))",
                  border: "1px solid rgba(201,168,76,0.20)",
                  borderRadius: 28, padding: "48px 56px",
                  backdropFilter: "blur(30px)",
                  boxShadow: "0 20px 60px rgba(0,0,0,0.35), 0 0 40px rgba(201,168,76,0.06)",
                }}
              >
                <p style={{ fontSize: "clamp(1rem, 2vw, 1.2rem)", color: "#e2e8f0", lineHeight: 1.75, marginBottom: 32, fontWeight: 400, fontStyle: "italic" }}>
                  "{TESTIMONIALS[activeTestimonial].text}"
                </p>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 16 }}>
                  <div style={{
                    width: 48, height: 48, borderRadius: "50%",
                    background: "linear-gradient(135deg, #c9a84c, #3b82f6)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: 15, fontWeight: 900, color: "#fff",
                  }}>
                    {TESTIMONIALS[activeTestimonial].avatar}
                  </div>
                  <div style={{ textAlign: "left" }}>
                    <p style={{ margin: 0, fontWeight: 800, color: "#fff", fontSize: 15 }}>{TESTIMONIALS[activeTestimonial].name}</p>
                    <p style={{ margin: 0, fontSize: 12, color: "rgba(201,168,76,0.75)", fontWeight: 600 }}>{TESTIMONIALS[activeTestimonial].role}</p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Dots */}
            <div style={{ display: "flex", gap: 8, justifyContent: "center", marginTop: 24 }}>
              {TESTIMONIALS.map((_, i) => (
                <button key={i} onClick={() => setActiveTestimonial(i)} style={{
                  width: i === activeTestimonial ? 24 : 8, height: 8, borderRadius: 99, border: "none", cursor: "pointer",
                  background: i === activeTestimonial ? "#c9a84c" : "rgba(255,255,255,0.18)",
                  transition: "all 300ms ease", boxShadow: i === activeTestimonial ? "0 0 12px rgba(201,168,76,0.50)" : "none",
                }} />
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── FINAL CTA ── */}
      <section style={{ padding: "40px 24px 100px", position: "relative", zIndex: 1 }}>
        <div style={{ maxWidth: 900, margin: "0 auto" }}>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            style={{
              background: "linear-gradient(135deg, rgba(201,168,76,0.10) 0%, rgba(59,130,246,0.08) 50%, rgba(139,92,246,0.10) 100%)",
              border: "1px solid rgba(201,168,76,0.22)",
              borderRadius: 36, padding: "72px 48px",
              textAlign: "center",
              backdropFilter: "blur(30px)",
              boxShadow: "0 30px 80px rgba(0,0,0,0.40), 0 0 60px rgba(201,168,76,0.08)",
              position: "relative", overflow: "hidden",
            }}
          >
            {/* Animated gradient border glow */}
            <div style={{
              position: "absolute", inset: -1, borderRadius: 36, zIndex: -1,
              background: "linear-gradient(135deg, rgba(201,168,76,0.40), rgba(59,130,246,0.35), rgba(139,92,246,0.30), rgba(201,168,76,0.20))",
              backgroundSize: "300% 300%",
              animation: "borderShift 6s ease infinite",
              filter: "blur(12px)", opacity: 0.6,
            }} />

            <div style={{ fontSize: 56, marginBottom: 16 }}>💎</div>
            <h2 style={{
              fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 900, letterSpacing: "-0.03em", margin: "0 0 16px",
              background: "linear-gradient(135deg, #f1f5f9 20%, #c9a84c 60%, #3b82f6 100%)",
              WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text",
            }}>
              Ready to Dominate Risk?
            </h2>
            <p style={{ fontSize: 17, color: "rgba(148,163,184,0.85)", maxWidth: 520, margin: "0 auto 40px", lineHeight: 1.7 }}>
              Join 1,200+ enterprise teams who made the switch. Set up in under 5 minutes. No credit card required.
            </p>
            <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
              <Link to="/login" style={{
                display: "inline-flex", alignItems: "center", gap: 10,
                padding: "18px 44px", borderRadius: 18, fontSize: 16, fontWeight: 800,
                background: "linear-gradient(120deg, #c9a84c, #3b82f6, #8b5cf6)",
                backgroundSize: "200% 200%", animation: "btnShimmer 4s ease infinite",
                color: "#fff", textDecoration: "none",
                boxShadow: "0 8px 40px rgba(201,168,76,0.40)",
                letterSpacing: "0.01em",
              }}>
                🚀 Start Free — Get Access
              </Link>
            </div>
            <p style={{ marginTop: 20, fontSize: 12, color: "rgba(148,163,184,0.45)", fontWeight: 600 }}>
              Enterprise SSO · SOC 2 Type II · End-to-end encrypted
            </p>
          </motion.div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer style={{
        borderTop: "1px solid rgba(255,255,255,0.06)", padding: "32px 48px",
        display: "flex", alignItems: "center", justifyContent: "space-between",
        flexWrap: "wrap", gap: 16, position: "relative", zIndex: 1,
      }}>
        <p style={{ margin: 0, fontSize: 13, color: "rgba(148,163,184,0.50)", fontWeight: 500 }}>
          © 2026 Secure FinTech Platform · All rights reserved
        </p>
        <div style={{ display: "flex", gap: 24 }}>
          {["Privacy","Security","Compliance","Docs"].map(l => (
            <span key={l} style={{ fontSize: 12, color: "rgba(148,163,184,0.45)", fontWeight: 600, cursor: "pointer" }}>{l}</span>
          ))}
        </div>
      </footer>

      {/* ── Global keyframes ── */}
      <style>{`
        @keyframes drift {
          0%   { transform: translate(0px,   0px)   scale(1.00); }
          33%  { transform: translate(30px, -20px)  scale(1.05); }
          66%  { transform: translate(-20px, 25px)  scale(0.97); }
          100% { transform: translate(15px,  10px)  scale(1.03); }
        }
        @keyframes btnShimmer {
          0%   { background-position: 0%   50%; }
          50%  { background-position: 100% 50%; }
          100% { background-position: 0%   50%; }
        }
        @keyframes borderShift {
          0%   { background-position: 0%   50%; }
          50%  { background-position: 100% 50%; }
          100% { background-position: 0%   50%; }
        }
        html { scroll-behavior: smooth; }
        * { box-sizing: border-box; }
      `}</style>
    </div>
  );
};
