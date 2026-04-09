import { motion } from "framer-motion";
import {
  ResponsiveContainer, Tooltip, BarChart, Bar, XAxis, YAxis, CartesianGrid,
  PieChart, Pie, Cell,
} from "recharts";
import { GlassTooltip } from "./showcaseHelpers";

const flowSteps = [
  { step: "Submit", emoji: "📝", desc: "Employee submits expense", color: "#3b82f6" },
  { step: "Auto-Check", emoji: "🤖", desc: "AI validates compliance", color: "#8b5cf6" },
  { step: "Route", emoji: "🔀", desc: "Policy engine decides path", color: "#a855f7" },
  { step: "Approve", emoji: "✅", desc: "Manager reviews & approves", color: "#10b981" },
  { step: "Disburse", emoji: "💰", desc: "Payment processed", color: "#c9a84c" },
];

const barData = Array.from({length:12}, (_,i) => ({
  month: ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"][i],
  approved: Math.floor(Math.random()*200+600), rejected: Math.floor(Math.random()*50+20), escalated: Math.floor(Math.random()*30+10),
}));

const donutData = [
  { name: "Auto-Approved", value: 62, color: "#10b981" }, { name: "Manual Review", value: 23, color: "#3b82f6" },
  { name: "Escalated", value: 10, color: "#f97316" }, { name: "Rejected", value: 5, color: "#ef4444" },
];

const scenarioData = [
  { scenario: "Standard Purchase (<$500)", result: "Auto-Approved", time: "0.8s", path: "Direct → Finance" },
  { scenario: "Travel Expense ($500-$5K)", result: "Manager Review", time: "2.1s", path: "Manager → Finance" },
  { scenario: "Capital Expenditure (>$5K)", result: "Escalated", time: "3.4s", path: "Manager → VP → CFO" },
  { scenario: "Off-Category Vendor", result: "Compliance Flag", time: "1.2s", path: "Compliance → Manager" },
];

export const PolicyShowcase = ({ color }) => (
  <div>
    {/* ── Approval Flow Visualization ── */}
    <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
      style={{ background: "rgba(255,255,255,0.04)", border: `1px solid ${color}20`, borderRadius: 28, padding: 32, backdropFilter: "blur(24px)", marginBottom: 24 }}>
      <p style={{ fontSize: 18, fontWeight: 900, color: "#f1f5f9", marginBottom: 20 }}>Approval Flow Pipeline</p>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 8, flexWrap: "wrap" }}>
        {flowSteps.map((s, i) => (
          <motion.div key={s.step} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.12 }}
            style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <div style={{ background: `${s.color}15`, border: `1.5px solid ${s.color}35`, borderRadius: 20, padding: "16px 20px", textAlign: "center", minWidth: 100 }}>
              <div style={{ fontSize: 28, marginBottom: 6 }}>{s.emoji}</div>
              <p style={{ fontSize: 12, fontWeight: 800, color: "#f1f5f9", margin: "0 0 2px" }}>{s.step}</p>
              <p style={{ fontSize: 9, color: "#64748b", margin: 0 }}>{s.desc}</p>
            </div>
            {i < flowSteps.length - 1 && (
              <motion.div animate={{ x: [0, 6, 0] }} transition={{ duration: 1.5, repeat: Infinity }}
                style={{ fontSize: 20, color: `${s.color}80`, fontWeight: 900 }}>→</motion.div>
            )}
          </motion.div>
        ))}
      </div>
    </motion.div>

    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))", gap: 24 }}>
      {/* ── Stacked Bar ── */}
      <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
        style={{ background: "rgba(255,255,255,0.04)", border: `1px solid ${color}20`, borderRadius: 28, padding: 28, backdropFilter: "blur(24px)" }}>
        <p style={{ fontSize: 15, fontWeight: 800, color: "#f1f5f9", marginBottom: 16 }}>Decision Outcomes</p>
        <div style={{ height: 260 }}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={barData}>
              <CartesianGrid stroke="rgba(255,255,255,0.05)" vertical={false} />
              <XAxis dataKey="month" tick={{ fontSize: 9, fill: "#64748b" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 9, fill: "#64748b" }} axisLine={false} tickLine={false} />
              <Tooltip content={<GlassTooltip />} />
              <Bar dataKey="approved" stackId="a" fill="#10b981" radius={[0,0,0,0]} />
              <Bar dataKey="escalated" stackId="a" fill="#f97316" />
              <Bar dataKey="rejected" stackId="a" fill="#ef4444" radius={[6,6,0,0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </motion.div>

      {/* ── Donut + Scenarios ── */}
      <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          style={{ background: "rgba(255,255,255,0.04)", border: `1px solid ${color}20`, borderRadius: 28, padding: 24, backdropFilter: "blur(24px)" }}>
          <p style={{ fontSize: 15, fontWeight: 800, color: "#f1f5f9", marginBottom: 12 }}>Resolution Breakdown</p>
          <div style={{ height: 180 }}>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart><Pie data={donutData} dataKey="value" nameKey="name" outerRadius={75} innerRadius={45} paddingAngle={3} stroke="none">
                {donutData.map((e,i) => <Cell key={i} fill={e.color} />)}
              </Pie><Tooltip content={<GlassTooltip />} /></PieChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}
          style={{ background: "rgba(255,255,255,0.04)", border: `1px solid ${color}20`, borderRadius: 28, padding: 24, backdropFilter: "blur(24px)", flex: 1 }}>
          <p style={{ fontSize: 15, fontWeight: 800, color: "#f1f5f9", marginBottom: 12 }}>What-If Scenarios</p>
          {scenarioData.map(s => (
            <div key={s.scenario} style={{ padding: "10px 0", borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
              <p style={{ fontSize: 12, fontWeight: 700, color: "#e2e8f0", margin: "0 0 4px" }}>{s.scenario}</p>
              <div style={{ display: "flex", gap: 16 }}>
                <span style={{ fontSize: 10, color, fontWeight: 700 }}>{s.result}</span>
                <span style={{ fontSize: 10, color: "#64748b" }}>{s.time}</span>
                <span style={{ fontSize: 10, color: "#64748b" }}>{s.path}</span>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  </div>
);
