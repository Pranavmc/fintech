import { useState } from "react";
import { Navigate } from "react-router-dom";
import { motion } from "framer-motion";
import { useAuth } from "../state/AuthContext";

export const LoginPage = () => {
  const { user, login } = useAuth();
  const [mode, setMode] = useState("login");
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  if (user) return <Navigate to="/dashboard" replace />;

  const submit = async (event) => {
    event.preventDefault();
    try {
      setError("");
      setLoading(true);
      await login(form, mode);
    } catch (requestError) {
      setError(requestError.response?.data?.message ?? "Authentication failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="mesh-bg relative flex min-h-screen items-center justify-center px-4 overflow-hidden"
    >
      {/* Decorative background rings */}
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[700px] w-[700px] rounded-full opacity-10"
        style={{ border: "1px solid rgba(201,168,76,0.5)", boxShadow: "0 0 120px rgba(201,168,76,0.12)" }}
      />
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[500px] w-[500px] rounded-full opacity-10"
        style={{ border: "1px solid rgba(59,130,246,0.4)" }}
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.94, y: 30 }}
        animate={{ opacity: 1, scale: 1,    y: 0  }}
        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        className="glass-card gradient-border relative z-10 w-full max-w-md rounded-[2.5rem] p-10"
      >
        {/* Logo mark */}
        <div className="mb-6 flex items-center gap-3">
          <div
            className="flex h-11 w-11 items-center justify-center rounded-2xl text-xl font-black"
            style={{ background: "linear-gradient(135deg, #c9a84c, #3b82f6)", color: "#fff", boxShadow: "0 4px 20px rgba(201,168,76,0.35)" }}
          >
            ⬡
          </div>
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.4em]" style={{ color: "var(--gold)" }}>
              Secure FinTech
            </p>
            <p className="text-sm font-semibold text-slate-300 leading-tight">Risk &amp; Expense Platform</p>
          </div>
        </div>

        <h1 className="text-3xl font-bold tracking-tight"
            style={{ background: "linear-gradient(120deg, #f1f5f9, #c9a84c, #3b82f6)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
          {mode === "login" ? "Welcome back" : "Create account"}
        </h1>
        <p className="mt-2 text-sm text-slate-400">
          {mode === "login"
            ? "Authenticate into the encrypted operations fabric."
            : "Join the secure expense intelligence platform."}
        </p>

        {/* Mode switcher */}
        <div
          className="mt-7 flex rounded-2xl p-1"
          style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}
        >
          {["login", "register"].map((value) => (
            <button
              key={value}
              type="button"
              onClick={() => setMode(value)}
              className="flex-1 rounded-xl py-2.5 text-sm font-semibold capitalize transition-all duration-200"
              style={
                mode === value
                  ? {
                      background: "linear-gradient(135deg, rgba(201,168,76,0.20), rgba(59,130,246,0.14))",
                      border: "1px solid rgba(201,168,76,0.30)",
                      color: "var(--gold-light)",
                      boxShadow: "0 0 16px rgba(201,168,76,0.10)",
                    }
                  : { color: "#94a3b8" }
              }
            >
              {value === "login" ? "Sign In" : "Register"}
            </button>
          ))}
        </div>

        {/* Form */}
        <form onSubmit={submit} className="mt-6 space-y-4">
          {mode === "register" && (
            <div className="space-y-1">
              <label className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-400">Full Name</label>
              <input
                placeholder="e.g. Jane Smith"
                required
                value={form.name}
                onChange={(e) => setForm((c) => ({ ...c, name: e.target.value }))}
                className="w-full rounded-2xl px-4 py-3.5 text-sm"
              />
            </div>
          )}
          <div className="space-y-1">
            <label className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-400">Work Email</label>
            <input
              placeholder="you@company.com"
              required
              type="email"
              value={form.email}
              onChange={(e) => setForm((c) => ({ ...c, email: e.target.value }))}
              className="w-full rounded-2xl px-4 py-3.5 text-sm"
            />
          </div>
          <div className="space-y-1">
            <label className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-400">Password</label>
            <input
              placeholder="••••••••"
              required
              type="password"
              value={form.password}
              onChange={(e) => setForm((c) => ({ ...c, password: e.target.value }))}
              className="w-full rounded-2xl px-4 py-3.5 text-sm"
            />
          </div>

          {error && (
            <div
              className="rounded-2xl px-4 py-3 text-sm"
              style={{ background: "rgba(244,63,94,0.10)", border: "1px solid rgba(244,63,94,0.25)", color: "#fda4af" }}
            >
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-2xl px-4 py-4 text-sm font-bold tracking-wide transition-all duration-200"
            style={{
              background: loading
                ? "rgba(255,255,255,0.08)"
                : "linear-gradient(120deg, #c9a84c, #3b82f6, #8b5cf6)",
              backgroundSize: "200% 200%",
              color: "#fff",
              boxShadow: "0 4px 24px rgba(201,168,76,0.30)",
              letterSpacing: "0.04em",
              opacity: loading ? 0.7 : 1,
            }}
          >
            {loading
              ? "Authenticating…"
              : mode === "login"
              ? "Access Platform →"
              : "Create Account →"}
          </button>
        </form>

        {/* Footer note */}
        <p className="mt-6 text-center text-xs text-slate-500">
          Protected by 256-bit AES encryption &nbsp;·&nbsp; SOC-2 Compliant
        </p>
      </motion.div>
    </div>
  );
};
