import { motion, AnimatePresence } from "framer-motion";
import { Link, NavLink } from "react-router-dom";
import { useAuth } from "../state/AuthContext";
import { useTheme } from "../state/ThemeContext";
import { ChatWidget } from "./ChatWidget";

const NAV_LINKS = [
  { to: "/dashboard", label: "Overview",  icon: "◈" },
  { to: "/expenses",  label: "Expenses",  icon: "◇" },
  { to: "/forecast",  label: "Forecast",  icon: "◉" },
  { to: "/policy",    label: "Policy",    icon: "⬡" },
  { to: "/audit",     label: "Audit",     icon: "◉" },
  { to: "/profile",   label: "Profile",   icon: "◎" },
];

const ADVANCED_LINKS = [
  { to: "/risk-heatmap",     label: "Risk Heatmap",     icon: "🔥", color: "#f43f5e" },
  { to: "/anomaly",          label: "Anomaly Detector",  icon: "⚡", color: "#8b5cf6" },
  { to: "/budget-planner",   label: "Budget Planner",    icon: "📊", color: "#10b981" },
  { to: "/currency-intel",   label: "Currency Intel",    icon: "💱", color: "#06b6d4" },
  { to: "/executive-report", label: "Exec Report",       icon: "📋", color: "#c9a84c" },
];

const QUICK_LINKS = [
  { href: "/expenses",           label: "Expense Ledger",    roles: null },
  { href: "/forecast",           label: "Predictive Analysis", roles: ["Admin","Manager"] },
  { href: "/policy",             label: "Policy Simulator",  roles: ["Admin","Manager"] },
  { href: "/audit",              label: "Compliance Scan",   roles: ["Admin"] },
];

export const Layout = ({ children }) => {
  const { user, logout } = useAuth();
  const { theme, toggle } = useTheme();

  const filteredNavLinks = NAV_LINKS.filter(link => {
    if (link.to === "/forecast" || link.to === "/audit" || link.to === "/policy") {
      return user?.role === "Admin" || user?.role === "Manager";
    }
    return true;
  });

  return (
    <div className="mesh-bg relative min-h-screen overflow-hidden">
      <div className="relative z-10 mx-auto flex w-full max-w-[1540px] gap-6 px-4 py-6 md:px-6 xl:px-8">

        {/* ── SIDEBAR ── */}
        <aside className="glass-card gradient-border hidden w-[290px] shrink-0 rounded-[2rem] p-7 lg:flex lg:flex-col">

          {/* Brand */}
          <Link to="/dashboard" className="mb-8 block group hover:no-underline">
            <p className="text-[10px] font-bold uppercase tracking-[0.4em] transition-colors group-hover:text-white"
               style={{ color: "var(--gold)" }}>
              Secure FinTech
            </p>
            <h1 className="mt-2 text-2xl font-bold leading-tight tracking-tight text-white transition-transform group-hover:scale-[1.02]"
                style={{ textShadow: "0 0 30px rgba(201,168,76,0.25)" }}>
              Expense &amp; Risk<br />Command
            </h1>
            <div className="mt-4 h-px opacity-50 group-hover:opacity-100 transition-opacity"
                 style={{ background: "linear-gradient(90deg, rgba(201,168,76,0.50), rgba(59,130,246,0.30), transparent)" }} />
          </Link>

          {/* Primary Nav */}
          <nav className="space-y-1.5 overflow-y-auto pr-1 custom-scrollbar">
            {filteredNavLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === "/dashboard"}
                className={({ isActive }) =>
                  `sidebar-link flex items-center gap-3 rounded-2xl border px-4 py-3 text-sm transition ${
                    isActive
                      ? "nav-active"
                      : "border-white/[0.08] bg-white/[0.03] text-slate-300 hover:text-white"
                  }`
                }
              >
                <span className="text-base font-bold opacity-70" style={{ minWidth: "20px" }}>{link.icon.split(" ")[0]}</span>
                <span className="truncate">{link.label}</span>
              </NavLink>
            ))}
          </nav>

          {/* Divider */}
          <div className="my-4 divider" />

          {/* ── Advanced Modules ── */}
          <div className="space-y-1.5">
            <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.35em]"
               style={{ color: "rgba(139,92,246,0.75)" }}>
              Advanced Modules
            </p>
            {ADVANCED_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  `sidebar-link flex items-center gap-3 rounded-2xl border px-4 py-2.5 text-[11px] font-bold transition ${
                    isActive
                      ? "nav-active"
                      : "border-white/[0.07] bg-white/[0.025] text-slate-400 hover:text-white"
                  }`
                }
              >
                <span style={{ fontSize: 15, minWidth: 20 }}>{link.icon}</span>
                <span className="truncate">{link.label}</span>
                <span className="ml-auto h-1 w-1 rounded-full shrink-0"
                  style={{ background: link.color, boxShadow: `0 0 6px ${link.color}` }} />
              </NavLink>
            ))}
          </div>

          <div className="my-4 divider" />

          {/* Quick Links */}
          <div className="space-y-1.5">
            <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.35em]"
               style={{ color: "rgba(201,168,76,0.65)" }}>
              Quick Access
            </p>
            {QUICK_LINKS.map((ql) => {
              if (ql.roles && !ql.roles.includes(user?.role)) return null;
              return (
                <NavLink
                  key={ql.label}
                  to={ql.href}
                  className="sidebar-link flex items-center gap-2 rounded-xl border border-white/[0.07] bg-white/[0.028] px-4 py-2.5 text-[11px] font-semibold text-slate-400 hover:text-white"
                >
                  <span className="h-1 w-1 rounded-full bg-current opacity-40 shrink-0" />
                  <span className="truncate">{ql.label}</span>
                </NavLink>
              );
            })}
            <button
              type="button"
              onClick={() => window.scrollTo({ top: document.body.scrollHeight, behavior: "smooth" })}
              className="sidebar-link flex w-full items-center gap-2 rounded-xl border border-white/[0.07] bg-white/[0.028] px-4 py-2.5 text-[11px] font-semibold text-slate-400 hover:text-white"
            >
              <span className="h-1 w-1 rounded-full bg-current opacity-40 shrink-0" />
              Open Copilot
            </button>
          </div>

          {/* Spacer */}
          <div className="flex-1 min-h-[20px]" />

          {/* User Badge */}
          <div className="mt-5 rounded-2xl p-4"
               style={{
                 background: "linear-gradient(135deg, rgba(16,185,129,0.10), rgba(59,130,246,0.07))",
                 border: "1px solid rgba(16,185,129,0.18)",
               }}>
            <div className="flex items-center gap-3 min-w-0">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-sm font-bold"
                   style={{ background: "linear-gradient(135deg, #10b981, #3b82f6)", color: "#fff" }}>
                {(user?.name || user?.email || "U")[0].toUpperCase()}
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-bold text-white leading-tight">{user?.name || user?.email}</p>
                <p className="text-[9px] font-black uppercase tracking-[0.2em] text-emerald-400 opacity-80">{user?.role}</p>
              </div>
            </div>
          </div>

          {/* Theme Toggle */}
          <button
            onClick={toggle}
            className="theme-toggle mt-3 flex w-full items-center justify-center gap-2 rounded-2xl px-4 py-3 text-sm font-bold text-slate-200 transition"
          >
            {theme === "light" ? "🌙 Dark" : "☀️ Light"}
          </button>

          {/* Sign Out */}
          <button
            onClick={logout}
            className="mt-2 w-full rounded-2xl px-4 py-3 text-sm font-bold transition"
            style={{
              background: "rgba(244,63,94,0.08)",
              border: "1px solid rgba(244,63,94,0.22)",
              color: "#fda4af",
            }}
          >
            Sign out
          </button>
        </aside>

        {/* ── MAIN CONTENT ── */}
        <main className="min-w-0 flex-1 space-y-6 overflow-hidden">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="glass-card rounded-[2.5rem] p-5 md:p-8"
          >
            {children}
          </motion.div>
        </main>
      </div>

      <ChatWidget />
    </div>
  );
};
