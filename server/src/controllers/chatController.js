export const chat = async (req, res) => {
  const { message } = req.body;
  if (!message || !message.trim()) {
    return res.status(400).json({ reply: "Please send a question to start." });
  }

  // Lightweight heuristic reply to keep the bot available without external calls.
  const lower = message.toLowerCase();
  let reply = "I'm your FinTech assistant. Ask me about expenses, approvals, risk, or budgets.";

  if (lower.includes("risk") || lower.includes("fraud")) {
    reply =
      "For high-risk expenses, we score behavior, peer deviation, and recent frequency. Anything over 70 risk is flagged for manual review.";
  } else if (lower.includes("approval") || lower.includes("manager")) {
    reply =
      "Approvals route to Manager first, then Admin if the amount exceeds the admin threshold. You can adjust thresholds in the Policies screen.";
  } else if (lower.includes("budget")) {
    reply =
      "Budgets are monthly per role. Over-budget submissions remain pending; update budget env vars or policy limits to change this behavior.";
  } else if (lower.includes("receipt")) {
    reply = "Receipts up to 5 MB are allowed. Configure S3 creds to store them in object storage.";
  }

  res.json({ reply });
};
