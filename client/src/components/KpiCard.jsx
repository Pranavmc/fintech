import { motion } from "framer-motion";
import { useTheme } from "../state/ThemeContext";

const ACCENT_MAP = {
  "#00F5FF": { glow: "rgba(0,245,255,0.18)",  badge: "badge-blue",   hex: "#00F5FF", darkLabel: "#67e8f9", lightLabel: "#0369a1" },
  "#0066FF": { glow: "rgba(0,102,255,0.18)",  badge: "badge-blue",   hex: "#0066FF", darkLabel: "#93c5fd", lightLabel: "#1d4ed8" },
  "#A855F7": { glow: "rgba(168,85,247,0.18)", badge: "badge-violet", hex: "#A855F7", darkLabel: "#c4b5fd", lightLabel: "#6d28d9" },
  "#00FF9C": { glow: "rgba(0,255,156,0.18)",  badge: "badge-green",  hex: "#00FF9C", darkLabel: "#6ee7b7", lightLabel: "#065f46" },
};

export const KpiCard = ({ title, value, accent }) => {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const cfg = ACCENT_MAP[accent] ?? { glow: `${accent}30`, badge: "badge-gold", hex: accent, darkLabel: "#e8c97e", lightLabel: "#92690a" };

  const valueStyle = isDark
    ? {
        background: `linear-gradient(135deg, #f1f5f9 30%, ${cfg.hex})`,
        WebkitBackgroundClip: "text",
        WebkitTextFillColor: "transparent",
        backgroundClip: "text",
      }
    : { color: cfg.lightLabel };

  return (
    <motion.div
      initial={{ opacity: 0, y: 28, scale: 0.97 }}
      animate={{ opacity: 1, y: 0,  scale: 1    }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      className="glass-card relative overflow-hidden rounded-3xl p-6"
      style={{ boxShadow: `0 0 50px ${cfg.glow}, 0 8px 32px ${isDark ? "rgba(0,0,0,0.38)" : "rgba(15,23,42,0.10)"}` }}
    >
      {/* Corner accent orb */}
      <span
        className="pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full"
        style={{
          background: `radial-gradient(circle, ${cfg.hex}, transparent 70%)`,
          filter: "blur(16px)",
          opacity: isDark ? 0.20 : 0.12,
        }}
      />

      {/* Label badge */}
      <p className={`badge ${cfg.badge} w-fit mb-4`}>{title}</p>

      {/* Value */}
      <p className="text-4xl font-bold tracking-tight" style={valueStyle}>
        {value}
      </p>

      {/* Bottom bar */}
      <div
        className="absolute bottom-0 left-0 h-0.5 w-full"
        style={{ background: `linear-gradient(90deg, transparent, ${cfg.hex}55, transparent)` }}
      />
    </motion.div>
  );
};
