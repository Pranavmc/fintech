export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "DM Sans", "system-ui", "sans-serif"],
      },
      colors: {
        onyx:     "#0a0c12",
        smoke:    "#1c1f2e",
        gold:     "#c9a84c",
        "gold-light": "#e8c97e",
        sapphire: "#1a56db",
        platinum: "#e2e8f0",
      },
      boxShadow: {
        glass:    "0 8px 32px rgba(0,0,0,0.40), 0 1px 0 rgba(255,255,255,0.10) inset",
        gold:     "0 0 60px rgba(201,168,76,0.18), 0 20px 60px rgba(0,0,0,0.35)",
        sapphire: "0 0 50px rgba(59,130,246,0.22), 0 20px 60px rgba(0,0,0,0.30)",
        hover:    "0 0 80px rgba(201,168,76,0.25), 0 0 40px rgba(59,130,246,0.20)",
      },
      backgroundImage: {
        "gold-gradient":  "linear-gradient(120deg, #c9a84c, #e8c97e, #c9a84c)",
        "fin-gradient":   "linear-gradient(135deg, #c9a84c, #3b82f6, #8b5cf6)",
      },
      backdropBlur: {
        "3xl": "60px",
        "4xl": "80px",
      },
      borderRadius: {
        "4xl": "2rem",
        "5xl": "2.5rem",
      },
      animation: {
        "drift":        "drift 18s ease-in-out infinite alternate",
        "borderShift":  "borderShift 6s ease infinite",
        "btnShimmer":   "btnShimmer 4s ease infinite",
        "shimmer":      "shimmer 1.8s infinite",
        "fadeInUp":     "fadeInUp 360ms cubic-bezier(0.16,1,0.3,1) forwards",
        "pulseRing":    "pulseRing 2s ease-out infinite",
      },
    },
  },
  plugins: [],
};
