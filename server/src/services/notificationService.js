import { env } from "../config/env.js";
import { logger } from "../config/logger.js";

const postSlack = async (text) => {
  if (!env.slackWebhookUrl) return;
  await fetch(env.slackWebhookUrl, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ text })
  }).catch((err) => logger.warn("Slack notification failed", { error: err.message }));
};

export const notifyEvent = async ({ type, user, expense, message }) => {
  const text = `Event: ${type}\nUser: ${user?.email ?? "system"}\nExpense: ${expense?._id ?? ""}\nMessage: ${message ?? ""}`;
  logger.info("notify", { type, user: user?.email, expenseId: expense?._id, message });
  await postSlack(text);
  // Email placeholder: integrate nodemailer or SES/SendGrid here using env.email* settings.
};
