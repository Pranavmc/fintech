import { env } from "../config/env.js";
import { Expense } from "../models/Expense.js";
import { Policy } from "../models/Policy.js";
import { scoreExpenseRisk } from "./fraudService.js";

const buildApprovalSteps = (amount, policy) => {
  const managerLimit = policy?.managerLimit ?? env.managerApprovalLimit;
  const adminLimit = policy?.adminLimit ?? env.adminApprovalLimit;

  if (amount > adminLimit) {
    return [
      { role: "Manager", decision: "Pending" },
      { role: "Admin", decision: "Pending" }
    ];
  }

  if (amount > managerLimit) {
    return [{ role: "Manager", decision: "Pending" }];
  }

  return [{ role: "Manager", decision: "Pending" }];
};

const computeUserStats = async (userId, category) => {
  const since = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
  const [recentCount, peerAvg] = await Promise.all([
    Expense.countDocuments({ userId, timestamp: { $gte: since } }),
    Expense.aggregate([
      { $match: { category } },
      { $group: { _id: null, avg: { $avg: "$amountEncrypted" } } }
    ])
  ]);

  return {
    frequency7d: recentCount,
    peerAverage: peerAvg[0]?.avg ? Number(peerAvg[0].avg) : null
  };
};

const budgetLimitForRole = (role) => {
  switch (role) {
    case "Admin":
      return Number(process.env.BUDGET_ADMIN ?? 50000);
    case "Manager":
      return Number(process.env.BUDGET_MANAGER ?? 20000);
    default:
      return Number(process.env.BUDGET_EMPLOYEE ?? 10000);
  }
};

const checkBudget = async (user, amount, timestamp) => {
  const start = new Date(timestamp);
  start.setDate(1);
  start.setHours(0, 0, 0, 0);
  const end = new Date(start);
  end.setMonth(end.getMonth() + 1);

  const spent = await Expense.aggregate([
    { $match: { userId: user._id, timestamp: { $gte: start, $lt: end } } },
    { $group: { _id: null, total: { $sum: "$amountEncrypted" } } }
  ]);

  const currentTotal = spent[0]?.total ? Number(spent[0].total) : 0;
  const limit = budgetLimitForRole(user.role);
  const overBudget = currentTotal + amount > limit;
  return { overBudget, limit, currentTotal, projected: currentTotal + amount, windowStart: start, windowEnd: end };
};

const suggestCategory = (description, fallback) => {
  const text = (description || "").toLowerCase();
  if (text.includes("flight") || text.includes("air") || text.includes("travel")) return "Travel";
  if (text.includes("hotel") || text.includes("lodging")) return "Lodging";
  if (text.includes("meal") || text.includes("food") || text.includes("dinner")) return "Meals";
  if (text.includes("software") || text.includes("license") || text.includes("saas")) return "Software";
  if (text.includes("hardware") || text.includes("laptop") || text.includes("device")) return "Hardware";
  if (text.includes("training") || text.includes("course") || text.includes("cert")) return "Training";
  if (text.includes("marketing") || text.includes("ads") || text.includes("campaign")) return "Marketing";
  return fallback ?? "Operations";
};

export const createExpenseRecord = async ({ payload, userId, receiptUrl }) => {
  const policy = await Policy.findOne({ category: payload.category });
  const approvalSteps = buildApprovalSteps(payload.amount, policy);
  const stats = await computeUserStats(userId, payload.category);
  const riskResult = await scoreExpenseRisk({ ...payload, ...stats });
  const duplicate = receiptUrl?.hash
    ? await Expense.findOne({ receiptHash: receiptUrl.hash }).select("_id")
    : null;

  if (duplicate && env.receiptBlockDuplicates) {
    const error = new Error("Duplicate receipt detected");
    error.statusCode = 409;
    throw error;
  }

  const expense = new Expense({
    userId,
    category: payload.category,
    timestamp: payload.timestamp,
    status: "Pending",
    receiptUrl: receiptUrl?.url ?? receiptUrl ?? null,
    receiptHash: receiptUrl?.hash ?? null,
    possibleDuplicate: Boolean(duplicate),
    duplicateOf: duplicate?._id ?? null,
    riskScore: riskResult.riskScore,
    approvalFlow: { currentStep: 0, steps: approvalSteps }
  });

  expense.amount = payload.amount;
  expense.description = payload.description;

  await expense.populate("userId", "name email role");
  const budget = await checkBudget(expense.userId, expense.amount, expense.timestamp);
  if (budget.overBudget) {
    expense.status = "Pending";
  }

  await expense.save();
  const suggestedCategory = suggestCategory(payload.description, payload.category);
  return { expense, budget, duplicate: expense.possibleDuplicate, suggestedCategory };
};

export const listExpensesForUser = async (user) => {
  const filter = user.role === "Employee" ? { userId: user._id } : {};
  return Expense.find(filter)
    .select("+amountEncrypted +descriptionEncrypted")
    .populate("userId", "name email role")
    .sort({ createdAt: -1 });
};

export const updateExpenseRecord = async ({ expense, updates }) => {
  if (updates.amount !== undefined) {
    expense.amount = updates.amount;
  }
  if (updates.description !== undefined) {
    expense.description = updates.description;
  }
  if (updates.category !== undefined) {
    expense.category = updates.category;
  }
  if (updates.timestamp !== undefined) {
    expense.timestamp = updates.timestamp;
  }

  const stats = await computeUserStats(expense.userId, expense.category);
  const riskResult = await scoreExpenseRisk({
    amount: expense.amount,
    category: expense.category,
    timestamp: expense.timestamp,
    description: expense.description,
    ...stats
  });

  expense.riskScore = riskResult.riskScore;
  expense.status = "Pending";
  expense.approvalFlow = {
    currentStep: 0,
    steps: buildApprovalSteps(expense.amount)
  };

  const budget = await checkBudget(expense.userId, expense.amount, expense.timestamp);
  if (budget.overBudget) {
    expense.status = "Pending";
  }

  await expense.save();
  return { expense, budget };
};

export const processExpenseDecision = async ({ expense, reviewer, approve }) => {
  if (expense.status !== "Pending") {
    const error = new Error("Expense is already finalized");
    error.statusCode = 400;
    throw error;
  }

  if (expense.userId.toString() === reviewer._id.toString()) {
    const error = new Error("Segregation of duties: submitter cannot approve their own expense");
    error.statusCode = 403;
    throw error;
  }

  const currentStep = expense.approvalFlow.steps[expense.approvalFlow.currentStep];
  if (!currentStep) {
    const error = new Error("Approval flow is misconfigured");
    error.statusCode = 500;
    throw error;
  }

  const authorized = reviewer.role === "Admin" || reviewer.role === currentStep.role;
  if (!authorized) {
    const error = new Error("Reviewer is not authorized for the current approval step");
    error.statusCode = 403;
    throw error;
  }

  currentStep.approvedBy = reviewer._id;
  currentStep.approvedAt = new Date();
  currentStep.decision = approve ? "Approved" : "Rejected";

  if (!approve) {
    expense.status = "Rejected";
    await expense.save();
    return expense;
  }

  const isLastStep = expense.approvalFlow.currentStep >= expense.approvalFlow.steps.length - 1;
  if (isLastStep) {
    expense.status = "Approved";
  } else {
    expense.approvalFlow.currentStep += 1;
  }

  await expense.save();
  return expense;
};
