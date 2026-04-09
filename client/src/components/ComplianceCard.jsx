import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { api } from "../lib/api";

export const ComplianceCard = () => {
  const [data, setData] = useState(null);

  useEffect(() => {
    api.get("/compliance/sod").then((res) => setData(res.data)).catch(() => setData(null));
  }, []);

  if (!data) return null;

  const hasViolations = data.count > 0;

  return (
    <motion.div
      id="compliance"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      className="glass-card relative overflow-hidden rounded-3xl p-6"
      style={{
        boxShadow: hasViolations
          ? "0 0 50px rgba(244,63,94,0.10), 0 8px 32px rgba(0,0,0,0.35)"
          : "0 0 50px rgba(16,185,129,0.10), 0 8px 32px rgba(0,0,0,0.35)",
      }}
    >
      {/* Accent orb */}
      <span
        className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full opacity-12"
        style={{
          background: hasViolations
            ? "radial-gradient(circle, #f43f5e, transparent 70%)"
            : "radial-gradient(circle, #10b981, transparent 70%)",
          filter: "blur(20px)",
        }}
      />

      <div className="flex items-start justify-between gap-3 mb-4">
        <p className={`badge ${hasViolations ? "badge-rose" : "badge-green"} w-fit`}>Compliance</p>
        <span
          className="text-2xl font-extrabold"
          style={{ color: hasViolations ? "#fda4af" : "#6ee7b7" }}
        >
          {data.count}
        </span>
      </div>

      <h3 className="text-lg font-bold text-white">Segregation of Duties</h3>
      <p className="mt-1.5 text-sm text-slate-400">
        Submitters cannot approve their own expenses.{" "}
        {hasViolations ? (
          <span style={{ color: "#fda4af" }}>Violations detected.</span>
        ) : (
          <span style={{ color: "#6ee7b7" }}>No violations.</span>
        )}
      </p>

      <div className="divider mt-4" />

      <div className="mt-3 max-h-60 space-y-2 overflow-y-auto">
        {data.violations?.slice(0, 5).map((v) => (
          <div
            key={v._id}
            className="flex items-start justify-between gap-2 rounded-2xl px-3.5 py-2.5"
            style={{
              background: "rgba(255,255,255,0.04)",
              border: "1px solid rgba(244,63,94,0.14)",
            }}
          >
            <div className="min-w-0">
              <p className="truncate text-sm font-medium text-slate-100">{v.userId?.email ?? "user"}</p>
              <p className="text-[11px] text-slate-500">Category: {v.category}</p>
            </div>
            <span className="badge badge-rose shrink-0">SOD</span>
          </div>
        ))}
      </div>

      <div
        className="absolute bottom-0 left-0 h-0.5 w-full"
        style={{
          background: hasViolations
            ? "linear-gradient(90deg, transparent, rgba(244,63,94,0.45), transparent)"
            : "linear-gradient(90deg, transparent, rgba(16,185,129,0.45), transparent)",
        }}
      />
    </motion.div>
  );
};
