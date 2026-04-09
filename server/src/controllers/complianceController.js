import { Expense } from "../models/Expense.js";

export const listSodViolations = async (_req, res) => {
  const violations = await Expense.find({
    status: "Approved",
    $expr: { $in: ["$userId", "$approvalFlow.steps.approvedBy"] }
  })
    .select("userId approvalFlow status category amountEncrypted timestamp")
    .populate("userId", "email name role")
    .limit(200)
    .lean();

  res.json({
    count: violations.length,
    violations
  });
};
