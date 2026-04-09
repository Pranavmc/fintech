// Shared glass tooltip for all showcase charts
export const GlassTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={{
      background: "rgba(10,12,22,0.92)", border: "1px solid rgba(201,168,76,0.30)",
      backdropFilter: "blur(20px)", borderRadius: 16, padding: "12px 16px",
      boxShadow: "0 12px 40px rgba(0,0,0,0.50)",
    }}>
      {label && <p style={{ fontSize: 10, fontWeight: 800, color: "rgba(201,168,76,0.75)", letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 6, margin: "0 0 6px" }}>{label}</p>}
      {payload.map((p, i) => (
        <p key={i} style={{ margin: 0, fontSize: 13, color: p.color || "#e2e8f0" }}>
          {p.name}: <strong>{typeof p.value === "number" ? p.value.toLocaleString() : p.value}</strong>
        </p>
      ))}
    </div>
  );
};
