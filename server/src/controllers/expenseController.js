import { Expense } from "../models/Expense.js";
import { persistReceipt } from "../middleware/upload.js";
import { appendAuditLog } from "../services/auditService.js";
import {
  createExpenseRecord,
  listExpensesForUser,
  processExpenseDecision,
  updateExpenseRecord
} from "../services/expenseService.js";
import { notifyEvent } from "../services/notificationService.js";

const getExpenseOrThrow = async (id) => {
  const expense = await Expense.findById(id)
    .select("+amountEncrypted +descriptionEncrypted")
    .populate("userId", "name email role");

  if (!expense) {
    const error = new Error("Expense not found");
    error.statusCode = 404;
    throw error;
  }

  return expense;
};

export const createExpense = async (req, res) => {
  const receipt = await persistReceipt(req.file);
  const { expense, budget, duplicate, suggestedCategory } = await createExpenseRecord({
    payload: req.body,
    userId: req.user._id,
    receiptUrl: receipt
  });

  await appendAuditLog({
    userId: req.user._id,
    action: "EXPENSE_CREATE",
    entity: "Expense",
    entityId: expense._id.toString(),
    before: null,
    after: expense.toJSON()
  });
  await notifyEvent({ type: "expense_created", user: req.user, expense, message: "New expense submitted" });

  res.status(201).json({ ...expense.toJSON(), budget, possibleDuplicate: duplicate, suggestedCategory });
};

export const listExpenses = async (req, res) => {
  const expenses = await listExpensesForUser(req.user);
  res.json(expenses.map((expense) => expense.toJSON()));
};

export const updateExpense = async (req, res) => {
  const expense = await getExpenseOrThrow(req.params.id);
  if (req.user.role === "Employee" && expense.userId._id.toString() !== req.user._id.toString()) {
    return res.status(403).json({ message: "Forbidden" });
  }
  if (expense.status === "Approved") {
    return res.status(400).json({ message: "Approved expense cannot be modified" });
  }

  const before = expense.toJSON();
  const { expense: updated, budget } = await updateExpenseRecord({ expense, updates: req.body });

  await appendAuditLog({
    userId: req.user._id,
    action: "EXPENSE_UPDATE",
    entity: "Expense",
    entityId: updated._id.toString(),
    before,
    after: updated.toJSON()
  });
  await notifyEvent({ type: "expense_updated", user: req.user, expense: updated, message: "Expense updated" });

  res.json({ ...updated.toJSON(), budget });
};

export const deleteExpense = async (req, res) => {
  const expense = await getExpenseOrThrow(req.params.id);
  if (req.user.role === "Employee" && expense.userId._id.toString() !== req.user._id.toString()) {
    return res.status(403).json({ message: "Forbidden" });
  }
  if (expense.status === "Approved") {
    return res.status(400).json({ message: "Approved expense cannot be deleted" });
  }

  const before = expense.toJSON();
  await expense.deleteOne();

  await appendAuditLog({
    userId: req.user._id,
    action: "EXPENSE_DELETE",
    entity: "Expense",
    entityId: req.params.id,
    before,
    after: null
  });
  await notifyEvent({ type: "expense_deleted", user: req.user, expense, message: "Expense deleted" });

  res.status(204).send();
};

export const approveExpense = async (req, res) => {
  const expense = await getExpenseOrThrow(req.params.id);
  const before = expense.toJSON();
  const updated = await processExpenseDecision({ expense, reviewer: req.user, approve: true });

  await appendAuditLog({
    userId: req.user._id,
    action: "EXPENSE_APPROVE",
    entity: "Expense",
    entityId: updated._id.toString(),
    before,
    after: updated.toJSON()
  });
  await notifyEvent({ type: "expense_approved", user: req.user, expense: updated, message: "Expense approved" });

  res.json(updated.toJSON());
};

export const rejectExpense = async (req, res) => {
  const expense = await getExpenseOrThrow(req.params.id);
  const before = expense.toJSON();
  const updated = await processExpenseDecision({ expense, reviewer: req.user, approve: false });

  await appendAuditLog({
    userId: req.user._id,
    action: "EXPENSE_REJECT",
    entity: "Expense",
    entityId: updated._id.toString(),
    before,
    after: updated.toJSON()
  });
  await notifyEvent({ type: "expense_rejected", user: req.user, expense: updated, message: "Expense rejected" });

  res.json(updated.toJSON());
};
