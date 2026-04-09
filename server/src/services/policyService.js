import { env } from "../config/env.js";
import { Policy } from "../models/Policy.js";

export const simulatePolicy = async ({ amount, category }) => {
  const policy = await Policy.findOne({ category }).lean();
  const managerLimit = policy?.managerLimit ?? env.managerApprovalLimit;
  const adminLimit = policy?.adminLimit ?? env.adminApprovalLimit;

  const steps = [];
  if (amount > adminLimit) {
    steps.push({ role: "Manager", decision: "Pending" });
    steps.push({ role: "Admin", decision: "Pending" });
  } else if (amount > managerLimit) {
    steps.push({ role: "Manager", decision: "Pending" });
  } else {
    steps.push({ role: "Manager", decision: "Pending" });
  }

  return {
    steps,
    autoApprove: policy?.autoApproveUnder && amount <= policy.autoApproveUnder,
    requireReceipt: Boolean(policy?.requireReceipt)
  };
};
