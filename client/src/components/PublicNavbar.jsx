// Global Public Navbar — Glassy floating pill design
import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "../state/ThemeContext";

const NAV_LINKS = [
  { to: "/", label: "Home" },
  { to: "/modules", label: "Modules" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

export const PublicNavbar = () => {
  const { theme, toggle } = useTheme();
  const isDark = theme === "dark";
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => { setMobileOpen(false); }, [location.pathname]);

  const gold = "#c9a84c";

  // Glass pill styles — float above content
  const navBg = isDark
    ? scrolled ? "rgba(6,8,15,0.80)" : "rgba(8,11,20,0.55)"
    : scrolled ? "rgba(255,255,255,0.88)" : "rgba(255,255,255,0.65)";

  const borderColor = isDark
    ? scrolled ? "rgba(255,255,255,0.12)" : "rgba(255,255,255,0.08)"
    : scrolled ? "rgba(0,0,0,0.10)" : "rgba(0,0,0,0.07)";

  const shadowColor = isDark
    ? "0 8px 48px rgba(0,0,0,0.50), 0 2px 12px rgba(0,0,0,0.30), inset 0 1px 0 rgba(255,255,255,0.08)"
    : "0 8px 48px rgba(0,0,0,0.14), 0 2px 12px rgba(0,0,0,0.06), inset 0 1px 0 rgba(255,255,255,0.90)";

  const textColor = isDark ? "#e2e8f0" : "#1e293b";
  const subColor = isDark ? "#94a3b8" : "#64748b";
  const dropBg = isDark ? "rgba(8,11,20,0.96)" : "rgba(255,255,255,0.97)";

  const activeLink = (to) => location.pathname === to;

  return (
    <>
      {/* ── Floating Navbar ── */}
      <div style={{ position:"fixed", top:0, left:0, right:0, zIndex:200, display:"flex", justifyContent:"center", padding:"16px 24px", pointerEvents:"none" }}>
        <motion.nav
          initial={{ opacity:0, y:-24, scale:0.96 }}
          animate={{ opacity:1, y:0,  scale:1 }}
          transition={{ duration:0.6, ease:[0.16,1,0.3,1] }}
          style={{
            pointerEvents: "all",
            display: "flex", alignItems: "center", gap: 0,
            background: navBg,
            backdropFilter: "blur(28px) saturate(200%)",
            WebkitBackdropFilter: "blur(28px) saturate(200%)",
            border: `1px solid ${borderColor}`,
            borderRadius: 999,
            boxShadow: shadowColor,
            padding: "8px 10px 8px 20px",
            transition: "background 300ms ease, box-shadow 300ms ease, border-color 300ms ease",
            fontFamily: "'Inter', system-ui, sans-serif",
            maxWidth: 820,
            width: "100%",
          }}
        >
          {/* ── Brand ── */}
          <Link to="/" style={{ textDecoration:"none", display:"flex", alignItems:"center", gap:10, marginRight:8 }}>
            <div style={{
              width:34, height:34, borderRadius:12,
              background: "linear-gradient(135deg,#c9a84c,#3b82f6)",
              display:"flex", alignItems:"center", justifyContent:"center",
              fontSize:16, boxShadow:`0 4px 14px rgba(201,168,76,0.40)`,
            }}>💎</div>
            <div style={{ lineHeight:1.15 }}>
              <p style={{ margin:0, fontSize:8, fontWeight:800, color:gold, textTransform:"uppercase", letterSpacing:"0.38em" }}>SecureFinTech</p>
              <p style={{ margin:0, fontSize:12, fontWeight:900, color:textColor, letterSpacing:"-0.01em" }}>Risk &amp; Expense</p>
            </div>
          </Link>

          {/* ── Divider ── */}
          <div style={{ width:1, height:24, background:borderColor, marginRight:8 }} />

          {/* ── Nav Links ── */}
          <div style={{ display:"flex", alignItems:"center", flex:1, gap:2 }} className="pub-nav-links">
            {NAV_LINKS.map(({ to, label }) => {
              const isActive = activeLink(to);
              const isMod = label === "Modules";
              return (
                <Link key={to} to={to}
                  style={{
                    padding: "8px 14px", borderRadius:999,
                    fontSize: 13, fontWeight: 700,
                    color: isActive ? gold : subColor,
                    textDecoration: "none",
                    background: isActive ? `${gold}14` : "transparent",
                    transition: "all 180ms ease",
                    letterSpacing: isMod ? "0.01em" : "0",
                    position: "relative",
                  }}
                  onMouseEnter={e => { if (!isActive) { e.currentTarget.style.background = isDark?"rgba(255,255,255,0.08)":"rgba(0,0,0,0.05)"; e.currentTarget.style.color = textColor; } }}
                  onMouseLeave={e => { if (!isActive) { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = subColor; } }}
                >
                  {label}
                  {isMod && (
                    <span style={{ marginLeft:4, padding:"1px 5px", borderRadius:99, fontSize:9, fontWeight:800, background:`${gold}20`, color:gold, letterSpacing:"0.05em" }}>8</span>
                  )}
                </Link>
              );
            })}
          </div>

          {/* ── Right Actions ── */}
          <div style={{ display:"flex", alignItems:"center", gap:6, marginLeft:4 }}>
            {/* Dark/light toggle */}
            <motion.button
              whileTap={{ scale:0.88 }}
              onClick={toggle}
              title={isDark ? "Light mode" : "Dark mode"}
              style={{
                width:36, height:36, borderRadius:12,
                background: isDark?"rgba(255,255,255,0.07)":"rgba(0,0,0,0.05)",
                border:`1px solid ${borderColor}`,
                cursor:"pointer", display:"flex", alignItems:"center",
                justifyContent:"center", fontSize:16, transition:"all 200ms ease",
              }}
            >
              {isDark ? "☀️" : "🌙"}
            </motion.button>

            {/* Sign In */}
            <Link to="/login" style={{
              padding:"8px 16px", borderRadius:999,
              fontSize:12, fontWeight:700, color:subColor,
              textDecoration:"none",
              background: isDark?"rgba(255,255,255,0.07)":"rgba(0,0,0,0.05)",
              border:`1px solid ${borderColor}`,
              transition:"all 180ms ease",
            }}
              onMouseEnter={e => { e.currentTarget.style.color = textColor; e.currentTarget.style.background = isDark?"rgba(255,255,255,0.12)":"rgba(0,0,0,0.08)"; }}
              onMouseLeave={e => { e.currentTarget.style.color = subColor; e.currentTarget.style.background = isDark?"rgba(255,255,255,0.07)":"rgba(0,0,0,0.05)"; }}
              className="pub-nav-signin"
            >Sign In</Link>

            {/* Get Access CTA */}
            <Link to="/login" style={{
              padding:"9px 20px", borderRadius:999,
              fontSize:13, fontWeight:800,
              background:"linear-gradient(120deg,#c9a84c,#3b82f6)",
              color:"#fff", textDecoration:"none",
              boxShadow:"0 4px 18px rgba(201,168,76,0.38)",
              transition:"transform 180ms ease,box-shadow 180ms ease",
              whiteSpace:"nowrap",
            }}
              onMouseEnter={e => { e.currentTarget.style.transform="translateY(-1px)"; e.currentTarget.style.boxShadow="0 8px 30px rgba(201,168,76,0.50)"; }}
              onMouseLeave={e => { e.currentTarget.style.transform=""; e.currentTarget.style.boxShadow="0 4px 18px rgba(201,168,76,0.38)"; }}
            >Get Access →</Link>

            {/* Hamburger */}
            <button onClick={() => setMobileOpen(o=>!o)}
              className="pub-nav-hamburger"
              style={{ display:"none", background:"none", border:"none", cursor:"pointer", fontSize:20, color:textColor, padding:"6px 8px", borderRadius:10, lineHeight:1 }}>
              {mobileOpen ? "✕" : "☰"}
            </button>
          </div>
        </motion.nav>
      </div>

      {/* ── Mobile Menu ── */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity:0, y:-16 }} animate={{ opacity:1, y:0 }} exit={{ opacity:0, y:-16 }}
            transition={{ duration:0.22 }}
            style={{
              position:"fixed", top:88, left:16, right:16, zIndex:199,
              background:dropBg, backdropFilter:"blur(32px) saturate(180%)",
              border:`1px solid ${borderColor}`, borderRadius:24,
              padding:"20px 20px 24px",
              boxShadow:"0 20px 60px rgba(0,0,0,0.30)",
              fontFamily:"'Inter',system-ui,sans-serif",
            }}
          >
            {NAV_LINKS.map(({to,label}) => (
              <Link key={to} to={to}
                style={{ display:"flex", justifyContent:"space-between", alignItems:"center", padding:"12px 4px", fontSize:14, fontWeight:600, color:activeLink(to)?gold:textColor, textDecoration:"none", borderBottom:`1px solid ${borderColor}` }}>
                {label}
                {activeLink(to) && <span style={{ fontSize:10, color:gold }}>●</span>}
              </Link>
            ))}
            <div style={{ display:"flex", gap:8, marginTop:16 }}>
              <button onClick={toggle} style={{ flex:1, padding:"10px", borderRadius:14, background:isDark?"rgba(255,255,255,0.07)":"rgba(0,0,0,0.05)", border:`1px solid ${borderColor}`, cursor:"pointer", fontSize:13, fontWeight:600, color:textColor }}>
                {isDark ? "☀️ Light" : "🌙 Dark"}
              </button>
              <Link to="/login" style={{ flex:2, padding:"10px", borderRadius:14, background:"linear-gradient(120deg,#c9a84c,#3b82f6)", color:"#fff", fontWeight:800, textDecoration:"none", textAlign:"center", fontSize:13 }}>
                Get Access →
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Responsive CSS ── */}
      <style>{`
        @media (max-width: 700px) {
          .pub-nav-links { display: none !important; }
          .pub-nav-signin { display: none !important; }
          .pub-nav-hamburger { display: flex !important; }
        }
      `}</style>
    </>
  );
};
