import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { api } from "../lib/api";
import { useTheme } from "../state/ThemeContext";

const CATEGORIES = ["Travel", "Hardware", "Software", "Meals", "Training", "Entertainment", "Office Supplies"];

export const PolicyPage = () => {
  const [amount, setAmount] = useState(500);
  const [category, setCategory] = useState("Travel");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { theme } = useTheme();
  const isDark = theme === "dark";

  const runSimulation = async () => {
    try {
      setLoading(true);
      setError("");
      const res = await api.post("/policies/simulate", { amount: Number(amount), category });
      setResult(res.data);
    } catch (err) {
      setError(err.response?.data?.message ?? "Simulation failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8 pb-12 font-sans">
      {/* Header */}
      <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
        <motion.div
           initial={{ opacity: 0, x: -20 }}
           animate={{ opacity: 1, x: 0 }}
        >
          <p className="badge badge-blue mb-2">Compliance Engine</p>
          <h2 className="text-4xl font-black tracking-tight"
              style={{
                background: "linear-gradient(135deg, #f1f5f9 20%, #3b82f6, #8b5cf6)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}>
            Policy Logic Simulator
          </h2>
          <p className="mt-1 text-slate-400">Preview approval workflows and compliance requirements in real-time.</p>
        </motion.div>
      </div>

      <div className="grid gap-8 lg:grid-cols-[1fr_1.5fr]">
        {/* Input Sidebar */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card flex flex-col gap-6 rounded-[2.5rem] p-8"
        >
          <div className="space-y-1">
             <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400 opacity-70">Transaction Amount</label>
             <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-lg font-bold text-slate-500">$</span>
                <input
                  type="number"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className="w-full rounded-2xl border border-white/5 bg-white/[0.04] py-4 pl-10 pr-4 text-xl font-bold text-white transition-all focus:border-sapphire/50"
                  placeholder="0.00"
                />
             </div>
          </div>

          <div className="space-y-1">
             <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400 opacity-70">Expense Category</label>
             <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full appearance-none rounded-2xl border border-white/5 bg-white/[0.04] px-4 py-4 text-sm font-bold text-white transition-all focus:border-sapphire/50"
             >
                {CATEGORIES.map(cat => <option key={cat} value={cat} className="bg-onyx">{cat}</option>)}
             </select>
          </div>

          <button
            onClick={runSimulation}
            disabled={loading}
            className="btn-primary mt-4 flex items-center justify-center gap-2 rounded-2xl py-4 text-sm font-black uppercase tracking-widest transition-all disabled:opacity-50"
          >
            {loading ? (
              <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/20 border-t-white" />
            ) : "Run Engine Simulation →"}
          </button>

          {error && (
            <div className="rounded-2xl border border-rose-500/20 bg-rose-500/10 p-4 text-xs font-bold text-rose-300">
               {error}
            </div>
          )}

          <div className="mt-auto pt-6 border-t border-white/5">
             <p className="text-[10px] font-bold uppercase tracking-[0.1em] text-slate-500 mb-3">Simulation Context</p>
             <div className="space-y-3">
                <div className="flex items-center justify-between text-xs">
                   <span className="text-slate-500">Engine Version</span>
                   <span className="font-mono text-slate-300">v4.2.0-secure</span>
                </div>
                <div className="flex items-center justify-between text-xs">
                   <span className="text-slate-500">Latency Profile</span>
                   <span className="text-emerald-400">~14ms</span>
                </div>
             </div>
          </div>
        </motion.section>

        {/* Results Area */}
        <section className="space-y-6">
          <AnimatePresence mode="wait">
            {!result ? (
              <motion.div
                key="placeholder"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="glass-card flex h-[500px] flex-col items-center justify-center rounded-[2.5rem] border-dashed text-center opacity-40"
              >
                <div className="text-5xl mb-4">⚙️</div>
                <h3 className="text-xl font-bold text-white">Simulation Idle</h3>
                <p className="max-w-xs text-sm">Configure amount and category to preview the encryption and approval fabric.</p>
              </motion.div>
            ) : (
              <motion.div
                key="result"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="space-y-6"
              >
                {/* Visual Flow */}
                <div className="glass-card rounded-[2.5rem] p-8">
                  <h3 className="text-xl font-bold text-white mb-8">Approval Topology</h3>
                  <div className="relative flex flex-col items-center gap-12 lg:flex-row lg:justify-between">
                    {/* Path Line */}
                    <div className="absolute left-1/2 top-0 hidden h-full w-px bg-gradient-to-b from-sapphire to-gold opacity-20 lg:left-0 lg:top-1/2 lg:block lg:h-px lg:w-full" />
                    
                    {/* Submission Node */}
                    <div className="relative z-10 flex flex-col items-center">
                       <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/5 border border-white/10 text-xl shadow-glass">📤</div>
                       <p className="mt-3 text-[10px] font-bold uppercase tracking-widest text-slate-500">Submission</p>
                    </div>

                    {result.steps.map((step, idx) => (
                      <div key={idx} className="relative z-10 flex flex-col items-center">
                         <div className="flex h-16 w-16 items-center justify-center rounded-3xl bg-glass-dark border border-white/10 text-gold shadow-gold transition hover:scale-110">
                            <span className="text-2xl font-black">{idx + 1}</span>
                         </div>
                         <p className="mt-3 text-sm font-bold text-white">{step.role}</p>
                         <p className="text-[10px] uppercase tracking-tighter text-slate-500">Required Signature</p>
                      </div>
                    ))}

                    {/* Final Node */}
                    <div className="relative z-10 flex flex-col items-center">
                       <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xl shadow-glass">✓</div>
                       <p className="mt-3 text-[10px] font-bold uppercase tracking-widest text-emerald-400">Resolution</p>
                    </div>
                  </div>
                </div>

                {/* Info Grid */}
                <div className="grid gap-6 md:grid-cols-2">
                   <div className="glass-card rounded-3xl p-6">
                      <p className="badge badge-gold mb-3">System Flags</p>
                      <div className="space-y-4">
                         <div className="flex items-center justify-between">
                            <span className="text-sm text-slate-400">Auto-Approval Eligibility</span>
                            <span className={`text-sm font-bold ${result.autoApprove ? "text-emerald-400" : "text-rose-400"}`}>
                               {result.autoApprove ? "Enabled" : "Restricted"}
                            </span>
                         </div>
                         <div className="flex items-center justify-between">
                            <span className="text-sm text-slate-400">Receipt Requirement</span>
                            <span className={`text-sm font-bold ${result.requireReceipt ? "text-amber-400" : "text-emerald-400"}`}>
                               {result.requireReceipt ? "Mandatory" : "Optional"}
                            </span>
                         </div>
                      </div>
                   </div>

                   <div className="glass-card rounded-3xl p-6">
                      <p className="badge badge-blue mb-3">Security Profiles</p>
                      <div className="space-y-4">
                         <div className="flex items-center justify-between">
                            <span className="text-sm text-slate-400">Encryption Layer</span>
                            <span className="text-sm font-bold text-slate-200">AES-256-GCM</span>
                         </div>
                         <div className="flex items-center justify-between">
                            <span className="text-sm text-slate-400">Policy Context</span>
                            <span className="text-sm font-bold text-slate-200">Production Fabric</span>
                         </div>
                      </div>
                   </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </section>
      </div>
    </div>
  );
};
