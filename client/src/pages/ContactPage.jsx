import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { useTheme } from "../state/ThemeContext";
import { PublicNavbar } from "../components/PublicNavbar";

const OFFICES = [
  { city: "Mumbai", country: "India", flag: "🇮🇳", address: "Bandra Kurla Complex, Mumbai 400051", phone: "+91 22 6789 0000" },
  { city: "London", country: "UK",    flag: "🇬🇧", address: "Canary Wharf, London E14 5HQ",        phone: "+44 20 7946 0000" },
  { city: "New York",country: "USA",  flag: "🇺🇸", address: "One World Trade, NY 10007",            phone: "+1 212 555 0000" },
];

const FAQS = [
  { q: "How quickly can we get started?", a: "Most enterprise teams are fully onboarded within 2 business days. API integrations with core banking systems typically take 1–3 days." },
  { q: "Is our financial data secure?", a: "Yes. We are SOC-2 Type II, ISO 27001, and PCI DSS certified. All data is encrypted at rest (AES-256) and in transit (TLS 1.3)." },
  { q: "Do you offer training and support?", a: "Every plan includes a dedicated Customer Success Manager, live onboarding sessions, and 24/7 priority support." },
  { q: "Can we demo before purchasing?", a: "Absolutely. Book a 30-minute live demo with our solutions team and we'll tailor it to your industry and use case." },
];

export const ContactPage = () => {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const bg = isDark ? "linear-gradient(160deg,#06080f,#0b0e1a,#0d1222)" : "linear-gradient(160deg,#f8fafc,#eef2ff,#f0fdf4)";
  const cardBg = isDark ? "rgba(255,255,255,0.04)" : "rgba(255,255,255,0.90)";
  const border = isDark ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.08)";
  const text = isDark ? "#e2e8f0" : "#1e293b";
  const sub = isDark ? "#94a3b8" : "#64748b";
  const inputBg = isDark ? "rgba(255,255,255,0.06)" : "rgba(255,255,255,0.90)";
  const inputBorder = isDark ? "rgba(255,255,255,0.10)" : "rgba(0,0,0,0.12)";
  const gold = "#c9a84c";

  const [form, setForm] = useState({ name: "", email: "", company: "", subject: "General Inquiry", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const update = (k, v) => setForm(f => ({ ...f, [k]: v }));
  const handleSubmit = (e) => { e.preventDefault(); setSubmitted(true); };

  const inputStyle = {
    width: "100%", padding: "12px 16px", borderRadius: 14,
    background: inputBg, border: `1px solid ${inputBorder}`,
    color: text, fontSize: 14, fontWeight: 500, outline: "none",
    transition: "border-color 200ms ease", fontFamily: "inherit", boxSizing: "border-box",
  };

  return (
    <div style={{ minHeight: "100vh", background: bg, color: text, fontFamily: "'Inter','DM Sans',system-ui,sans-serif", overflowX: "hidden" }}>
      <PublicNavbar />

      {/* Orbs */}
      <div style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 0 }}>
        <div style={{ position: "absolute", width: 600, height: 600, borderRadius: "50%", top: -200, right: -200, background: `radial-gradient(circle,${isDark ? "rgba(59,130,246,0.09)" : "rgba(59,130,246,0.12)"},transparent 70%)`, filter: "blur(80px)" }} />
        <div style={{ position: "absolute", width: 400, height: 400, borderRadius: "50%", bottom: 0, left: -100, background: `radial-gradient(circle,${isDark ? "rgba(201,168,76,0.07)" : "rgba(201,168,76,0.10)"},transparent 70%)`, filter: "blur(60px)" }} />
      </div>

      {/* ── HERO ── */}
      <section style={{ position: "relative", zIndex: 1, padding: "130px 24px 60px", textAlign: "center" }}>
        <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: [0.16,1,0.3,1] }}>
          <div style={{ display: "inline-flex", padding: "5px 18px", borderRadius: 99, background: "rgba(59,130,246,0.12)", border: "1px solid rgba(59,130,246,0.30)", marginBottom: 24 }}>
            <span style={{ fontSize: 11, fontWeight: 700, color: "#3b82f6", textTransform: "uppercase", letterSpacing: "0.15em" }}>Get in Touch</span>
          </div>
          <h1 style={{ fontSize: "clamp(2.5rem,5vw,4rem)", fontWeight: 900, letterSpacing: "-0.04em", lineHeight: 1.08, margin: "0 auto 20px", maxWidth: 720 }}>
            <span style={{ background: `linear-gradient(135deg,${text} 20%,#3b82f6 70%)`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
              We'd Love to Hear From You
            </span>
          </h1>
          <p style={{ fontSize: "clamp(1rem,2vw,1.15rem)", color: sub, maxWidth: 560, margin: "0 auto", lineHeight: 1.75 }}>
            Whether you need a demo, have a sales question, or want to explore a partnership — our team responds within 2 hours.
          </p>
        </motion.div>
      </section>

      {/* ── MAIN CONTENT ── */}
      <section style={{ padding: "20px 24px 80px", position: "relative", zIndex: 1 }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(360px,1fr))", gap: 32 }}>

          {/* ── Contact Form ── */}
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            style={{ background: cardBg, border: `1px solid ${border}`, borderRadius: 28, padding: 36, backdropFilter: "blur(24px)", boxShadow: isDark ? "0 12px 40px rgba(0,0,0,0.30)" : "0 8px 32px rgba(0,0,0,0.08)" }}>

            {submitted ? (
              <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} style={{ textAlign: "center", padding: "40px 0" }}>
                <div style={{ fontSize: 64, marginBottom: 16 }}>✅</div>
                <h3 style={{ fontSize: 22, fontWeight: 900, color: text, marginBottom: 8 }}>Message Sent!</h3>
                <p style={{ fontSize: 14, color: sub, lineHeight: 1.7, marginBottom: 24 }}>Thanks for reaching out. Our team will get back to you within 2 business hours.</p>
                <button onClick={() => setSubmitted(false)} style={{ padding: "12px 28px", borderRadius: 14, background: `${gold}15`, border: `1px solid ${gold}30`, color: gold, fontSize: 13, fontWeight: 700, cursor: "pointer" }}>Send Another Message</button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit}>
                <h2 style={{ fontSize: 22, fontWeight: 900, color: text, margin: "0 0 6px" }}>Send a Message</h2>
                <p style={{ fontSize: 13, color: sub, marginBottom: 24, lineHeight: 1.6 }}>Fill out the form and we'll be in touch shortly.</p>

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 14 }}>
                  <div>
                    <label style={{ fontSize: 11, fontWeight: 700, color: sub, textTransform: "uppercase", letterSpacing: "0.1em", display: "block", marginBottom: 6 }}>Full Name</label>
                    <input required value={form.name} onChange={e => update("name", e.target.value)} placeholder="Arjun Mehta" style={inputStyle} onFocus={e => e.target.style.borderColor = gold} onBlur={e => e.target.style.borderColor = inputBorder} />
                  </div>
                  <div>
                    <label style={{ fontSize: 11, fontWeight: 700, color: sub, textTransform: "uppercase", letterSpacing: "0.1em", display: "block", marginBottom: 6 }}>Work Email</label>
                    <input required type="email" value={form.email} onChange={e => update("email", e.target.value)} placeholder="arjun@company.com" style={inputStyle} onFocus={e => e.target.style.borderColor = gold} onBlur={e => e.target.style.borderColor = inputBorder} />
                  </div>
                </div>

                <div style={{ marginBottom: 14 }}>
                  <label style={{ fontSize: 11, fontWeight: 700, color: sub, textTransform: "uppercase", letterSpacing: "0.1em", display: "block", marginBottom: 6 }}>Company</label>
                  <input value={form.company} onChange={e => update("company", e.target.value)} placeholder="Your Company" style={inputStyle} onFocus={e => e.target.style.borderColor = gold} onBlur={e => e.target.style.borderColor = inputBorder} />
                </div>

                <div style={{ marginBottom: 14 }}>
                  <label style={{ fontSize: 11, fontWeight: 700, color: sub, textTransform: "uppercase", letterSpacing: "0.1em", display: "block", marginBottom: 6 }}>Subject</label>
                  <select value={form.subject} onChange={e => update("subject", e.target.value)} style={{ ...inputStyle, cursor: "pointer" }}>
                    {["General Inquiry", "Request a Demo", "Sales Question", "Partnership", "Technical Support", "Press & Media"].map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>

                <div style={{ marginBottom: 24 }}>
                  <label style={{ fontSize: 11, fontWeight: 700, color: sub, textTransform: "uppercase", letterSpacing: "0.1em", display: "block", marginBottom: 6 }}>Message</label>
                  <textarea required value={form.message} onChange={e => update("message", e.target.value)} rows={5} placeholder="Tell us about your requirements, team size, or questions..." style={{ ...inputStyle, resize: "vertical", minHeight: 120 }} onFocus={e => e.target.style.borderColor = "#3b82f6"} onBlur={e => e.target.style.borderColor = inputBorder} />
                </div>

                <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} type="submit"
                  style={{ width: "100%", padding: "14px", borderRadius: 16, fontSize: 15, fontWeight: 800, background: "linear-gradient(120deg,#c9a84c,#3b82f6)", color: "#fff", border: "none", cursor: "pointer", boxShadow: "0 6px 28px rgba(201,168,76,0.30)" }}>
                  Send Message →
                </motion.button>
              </form>
            )}
          </motion.div>

          {/* ── Right column: Offices + FAQ ── */}
          <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
            {/* Offices */}
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              style={{ background: cardBg, border: `1px solid ${border}`, borderRadius: 28, padding: 28, backdropFilter: "blur(24px)", boxShadow: isDark ? "0 12px 40px rgba(0,0,0,0.30)" : "0 8px 32px rgba(0,0,0,0.08)" }}>
              <h3 style={{ fontSize: 17, fontWeight: 900, color: text, margin: "0 0 20px" }}>Our Offices</h3>
              {OFFICES.map((o, i) => (
                <div key={o.city} style={{ display: "flex", gap: 14, paddingBottom: 16, marginBottom: 16, borderBottom: i < OFFICES.length - 1 ? `1px solid ${border}` : "none" }}>
                  <span style={{ fontSize: 28 }}>{o.flag}</span>
                  <div>
                    <p style={{ margin: "0 0 2px", fontSize: 14, fontWeight: 800, color: text }}>{o.city}, {o.country}</p>
                    <p style={{ margin: "0 0 2px", fontSize: 12, color: sub }}>{o.address}</p>
                    <p style={{ margin: 0, fontSize: 12, color: gold, fontWeight: 600 }}>{o.phone}</p>
                  </div>
                </div>
              ))}
              <div style={{ padding: "14px 16px", background: isDark ? "rgba(201,168,76,0.07)" : "rgba(201,168,76,0.08)", borderRadius: 14, border: `1px solid ${gold}20`, textAlign: "center" }}>
                <p style={{ fontSize: 13, fontWeight: 700, color: gold, margin: 0 }}>📧 enterprise@secfintech.io</p>
                <p style={{ fontSize: 11, color: sub, margin: "4px 0 0" }}>Average response time: &lt;2 hours</p>
              </div>
            </motion.div>

            {/* FAQ */}
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}
              style={{ background: cardBg, border: `1px solid ${border}`, borderRadius: 28, padding: 28, backdropFilter: "blur(24px)", boxShadow: isDark ? "0 12px 40px rgba(0,0,0,0.30)" : "0 8px 32px rgba(0,0,0,0.08)" }}>
              <h3 style={{ fontSize: 17, fontWeight: 900, color: text, margin: "0 0 20px" }}>Quick Answers</h3>
              {FAQS.map((f, i) => (
                <FaqItem key={i} q={f.q} a={f.a} text={text} sub={sub} border={border} gold={gold} />
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ borderTop: `1px solid ${border}`, padding: "24px 40px", display: "flex", flexWrap: "wrap", gap: 16, justifyContent: "space-between", alignItems: "center", position: "relative", zIndex: 1 }}>
        <p style={{ margin: 0, fontSize: 12, color: sub }}>© 2026 Secure FinTech Platform · All rights reserved</p>
        <div style={{ display: "flex", gap: 20 }}>
          {["Privacy", "Terms", "Security"].map(l => <Link key={l} to="/" style={{ fontSize: 12, color: sub, textDecoration: "none" }}>{l}</Link>)}
        </div>
      </footer>
    </div>
  );
};

const FaqItem = ({ q, a, text, sub, border, gold }) => {
  const [open, setOpen] = useState(false);
  return (
    <div style={{ borderBottom: `1px solid ${border}`, paddingBottom: 12, marginBottom: 12 }}>
      <button onClick={() => setOpen(o => !o)} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", width: "100%", background: "none", border: "none", cursor: "pointer", padding: 0, textAlign: "left" }}>
        <span style={{ fontSize: 13, fontWeight: 700, color: text, lineHeight: 1.5 }}>{q}</span>
        <motion.span animate={{ rotate: open ? 45 : 0 }} transition={{ duration: 0.2 }} style={{ fontSize: 18, color: gold, flexShrink: 0, marginLeft: 8 }}>+</motion.span>
      </button>
      <AnimatePresence>
        {open && (
          <motion.p initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }}
            style={{ fontSize: 12, color: sub, lineHeight: 1.7, margin: "8px 0 0", overflow: "hidden" }}>{a}</motion.p>
        )}
      </AnimatePresence>
    </div>
  );
};
