import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { api } from "../lib/api";

export const ChatWidget = () => {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: "assistant", content: "Hi! I'm your FinTech Copilot. Ask me about risk, approvals, policies, or budgets." }
  ]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const viewportRef = useRef(null);

  useEffect(() => {
    if (viewportRef.current) {
      viewportRef.current.scrollTop = viewportRef.current.scrollHeight;
    }
  }, [messages, open, typing]);

  const sendMessage = async () => {
    const text = input.trim();
    if (!text) return;
    setMessages((m) => [...m, { role: "user", content: text }]);
    setInput("");
    setTyping(true);
    try {
      const res = await api.post("/chat", { message: text });
      setMessages((m) => [...m, { role: "assistant", content: res.data.reply }]);
    } catch {
      setMessages((m) => [...m, { role: "assistant", content: "Sorry, I couldn't respond right now." }]);
    } finally {
      setTyping(false);
    }
  };

  return (
    <>
      {/* FAB Button */}
      <motion.button
        onClick={() => setOpen((o) => !o)}
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.96 }}
        className="fixed bottom-6 right-6 z-50 flex items-center gap-2 rounded-2xl px-5 py-3.5 text-sm font-bold shadow-2xl transition"
        style={{
          background: "linear-gradient(135deg, #c9a84c, #3b82f6, #8b5cf6)",
          backgroundSize: "200% 200%",
          color: "#fff",
          boxShadow: "0 8px 40px rgba(201,168,76,0.35), 0 4px 20px rgba(59,130,246,0.25)",
          letterSpacing: "0.02em",
        }}
      >
        <span>{open ? "✕" : "⬡"}</span>
        {open ? "Close" : "Copilot"}
      </motion.button>

      {/* Chat Panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="chat"
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0,  scale: 1   }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.30, ease: [0.16, 1, 0.3, 1] }}
            className="fixed bottom-24 right-6 z-50 w-[380px] max-w-[92vw] rounded-3xl"
            style={{
              background: "linear-gradient(145deg, rgba(255,255,255,0.07), rgba(255,255,255,0.03))",
              border: "1px solid rgba(201,168,76,0.18)",
              backdropFilter: "blur(60px) saturate(180%)",
              WebkitBackdropFilter: "blur(60px) saturate(180%)",
              boxShadow: "0 30px 80px rgba(0,0,0,0.50), 0 0 60px rgba(201,168,76,0.08)",
            }}
          >
            {/* Header */}
            <div
              className="flex items-center gap-3 rounded-t-3xl px-5 py-4"
              style={{
                background: "linear-gradient(135deg, rgba(201,168,76,0.12), rgba(59,130,246,0.08))",
                borderBottom: "1px solid rgba(255,255,255,0.07)",
              }}
            >
              <div
                className="flex h-9 w-9 items-center justify-center rounded-xl text-base font-black"
                style={{ background: "linear-gradient(135deg, #c9a84c, #3b82f6)", color: "#fff" }}
              >
                ⬡
              </div>
              <div>
                <p className="text-sm font-bold text-white">FinTech Copilot</p>
                <p className="text-[10px] font-medium uppercase tracking-[0.3em]"
                   style={{ color: "rgba(201,168,76,0.75)" }}>
                  Risk · Approvals · Budgets
                </p>
              </div>
              {/* Live indicator */}
              <div className="ml-auto flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]" />
                <span className="text-[10px] font-medium text-emerald-300">Live</span>
              </div>
            </div>

            {/* Messages */}
            <div
              ref={viewportRef}
              className="flex max-h-[320px] flex-col overflow-y-auto px-4 py-3 space-y-2.5"
            >
              {messages.map((msg, idx) => (
                <div
                  key={idx}
                  className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                    msg.role === "assistant"
                      ? "self-start"
                      : "self-end"
                  }`}
                  style={
                    msg.role === "assistant"
                      ? { background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.08)", color: "#e2e8f0" }
                      : { background: "linear-gradient(135deg, rgba(201,168,76,0.20), rgba(59,130,246,0.15))", border: "1px solid rgba(201,168,76,0.25)", color: "#f1f5f9" }
                  }
                >
                  {msg.content}
                </div>
              ))}
              {typing && (
                <div
                  className="self-start flex items-center gap-1.5 rounded-2xl px-4 py-3"
                  style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.08)" }}
                >
                  {[0, 0.2, 0.4].map((delay, i) => (
                    <span
                      key={i}
                      className="h-1.5 w-1.5 rounded-full bg-slate-400"
                      style={{ animation: `pulseRing 1.2s ${delay}s ease-in-out infinite` }}
                    />
                  ))}
                </div>
              )}
            </div>

            {/* Input */}
            <div
              className="flex gap-2 rounded-b-3xl px-4 py-4"
              style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}
            >
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && sendMessage()}
                placeholder="Ask about risk or approvals…"
                className="flex-1 rounded-2xl border px-4 py-2.5 text-sm"
              />
              <button
                onClick={sendMessage}
                className="flex items-center justify-center rounded-2xl px-4 text-sm font-bold transition"
                style={{
                  background: "linear-gradient(135deg, #c9a84c, #3b82f6)",
                  color: "#fff",
                  minWidth: "52px",
                  boxShadow: "0 4px 16px rgba(201,168,76,0.25)",
                }}
              >
                →
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
