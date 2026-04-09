import { env } from "../config/env.js";
import { Expense } from "../models/Expense.js";
import { appendAuditLog } from "./auditService.js";
import { notifyEvent } from "./notificationService.js";

const hoursSince = (date) => (Date.now() - new Date(date).getTime()) / 36e5;

const handleAutoApprove = async (expense) => {
  expense.status = "Approved";
  expense.approvalFlow.currentStep = expense.approvalFlow.steps.length - 1;
  expense.approvalFlow.steps = expense.approvalFlow.steps.map((step) => ({
    ...step,
    decision: "Approved",
    approvedAt: new Date()
  }));
  await expense.save();
  await appendAuditLog({
    userId: expense.userId,
    action: "SLA_AUTO_APPROVE",
    entity: "Expense",
    entityId: expense._id.toString(),
    before: null,
    after: expense.toJSON()
  });
  await notifyEvent({ type: "sla_auto_approve", expense, message: "Auto-approved after SLA window" });
};

const handleEscalate = async (expense) => {
  // Move to Admin step if exists
  const adminStepIndex = expense.approvalFlow.steps.findIndex((s) => s.role === "Admin");
  if (adminStepIndex !== -1) {
    expense.approvalFlow.currentStep = adminStepIndex;
    await expense.save();
    await notifyEvent({ type: "sla_escalate", expense, message: "Escalated to Admin due to SLA" });
  }
};

const processPending = async () => {
  const pending = await Expense.find({ status: "Pending" })
    .populate("userId", "email role")
    .select("+amountEncrypted +descriptionEncrypted")
    .limit(500);

  for (const expense of pending) {
    const ageHours = hoursSince(expense.timestamp);

    if (env.slaAutoApproveHours && env.slaAutoApproveRisk && expense.riskScore <= env.slaAutoApproveRisk && ageHours >= env.slaAutoApproveHours) {
      await handleAutoApprove(expense);
      continue;
    }

    const currentStep = expense.approvalFlow.steps[expense.approvalFlow.currentStep];
    if (!currentStep) continue;

    if (currentStep.role === "Manager" && ageHours >= env.slaManagerHours) {
      await handleEscalate(expense);
    } else if (currentStep.role === "Admin" && ageHours >= env.slaAdminHours) {
      await notifyEvent({ type: "sla_admin_overdue", expense, message: "Admin approval overdue" });
    }
  }
};

export const startSlaMonitor = () => {
  if (!env.slaEnabled) return;
  // run every 5 minutes
  setInterval(() => {
    processPending().catch((err) => console.error("SLA monitor error", err));
  }, 5 * 60 * 1000);
};
