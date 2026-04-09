import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { api } from "../lib/api";

export const ForecastCard = () => {
  const [data, setData] = useState(null);

  useEffect(() => {
    api.get("/forecast").then((res) => setData(res.data)).catch(() => setData(null));
  }, []);

  if (!data) return null;

  return (
    <motion.div
      id="forecast"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      className="glass-card relative overflow-hidden rounded-3xl p-6"
      style={{ boxShadow: "0 0 50px rgba(201,168,76,0.12), 0 8px 32px rgba(0,0,0,0.35)" }}
    >
      {/* Accent orb */}
      <span
        className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full opacity-15"
        style={{ background: "radial-gradient(circle, #c9a84c, transparent 70%)", filter: "blur(20px)" }}
      />

      <p className="badge badge-gold w-fit mb-4">Forecast</p>
      <h3 className="text-lg font-bold tracking-tight text-white">Projected next month</h3>
      <p
        className="mt-2 text-4xl font-extrabold tracking-tight"
        style={{
          background: "linear-gradient(120deg, #e8c97e, #c9a84c)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          backgroundClip: "text",
        }}
      >
        ${data.totalForecast.toLocaleString(undefined, { maximumFractionDigits: 0 })}
      </p>

      <div className="divider mt-4" />

      <div className="mt-3 space-y-2.5">
        {data.forecast.slice(0, 5).map((item, idx) => (
          <div key={item.category} className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span
                className="h-1.5 w-1.5 rounded-full"
                style={{ background: idx % 2 === 0 ? "#c9a84c" : "#3b82f6" }}
              />
              <span className="text-sm text-slate-300">{item.category}</span>
            </div>
            <span className="text-sm font-semibold text-slate-100">
              ${item.forecast.toLocaleString(undefined, { maximumFractionDigits: 0 })}
            </span>
          </div>
        ))}
      </div>

      <div
        className="absolute bottom-0 left-0 h-0.5 w-full"
        style={{ background: "linear-gradient(90deg, transparent, rgba(201,168,76,0.50), transparent)" }}
      />
    </motion.div>
  );
};
