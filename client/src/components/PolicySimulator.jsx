import { useState } from "react";
import { api } from "../lib/api";

export const PolicySimulator = () => {
  const [amount, setAmount] = useState(500);
  const [category, setCategory] = useState("Travel");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  const runSimulation = async () => {
    try {
      setError("");
      const res = await api.post("/policies/simulate", { amount: Number(amount), category });
      setResult(res.data);
    } catch (err) {
      setError(err.response?.data?.message ?? "Simulation failed");
    }
  };

  return (
    <div id="policy-sim" className="glass-card rounded-3xl p-5 space-y-4 fade-in">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.35em] text-cyan-200/70">Policy sandbox</p>
          <h3 className="text-xl font-semibold text-white">Approval path simulator</h3>
        </div>
        <button onClick={runSimulation} className="rounded-2xl bg-gradient-to-r from-cyan-400 to-indigo-500 px-4 py-2 text-sm font-semibold text-slate-950">
          Simulate
        </button>
      </div>

      <div className="grid gap-3 md:grid-cols-2">
        <label className="text-sm text-slate-200">
          <span className="mb-1 block">Amount</span>
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="w-full rounded-2xl border border-white/10 bg-white/[0.06] px-3 py-2 text-white"
          />
        </label>
        <label className="text-sm text-slate-200">
          <span className="mb-1 block">Category</span>
          <input
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full rounded-2xl border border-white/10 bg-white/[0.06] px-3 py-2 text-white"
          />
        </label>
      </div>

      {error ? <p className="text-sm text-rose-300">{error}</p> : null}

      {result ? (
        <div className="rounded-2xl border border-white/10 bg-white/[0.05] p-3 text-sm text-slate-200">
          <p className="text-white">Steps:</p>
          <ul className="mt-2 space-y-1">
            {result.steps.map((step, idx) => (
              <li key={idx} className="flex items-center gap-2">
                <span className="rounded-full bg-white/10 px-2 py-1 text-xs text-cyan-100">{idx + 1}</span>
                <span className="text-white">{step.role}</span>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-xs text-slate-300">
            Auto-approve under: <span className="text-white">{result.autoApprove ? "Yes" : "No"}</span> · Receipt required:{" "}
            <span className="text-white">{result.requireReceipt ? "Yes" : "No"}</span>
          </p>
        </div>
      ) : null}
    </div>
  );
};
