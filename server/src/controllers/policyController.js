import { Policy } from "../models/Policy.js";
import { simulatePolicy } from "../services/policyService.js";

export const listPolicies = async (_req, res) => {
  const policies = await Policy.find().lean();
  res.json(policies);
};

export const upsertPolicy = async (req, res) => {
  const { category, managerLimit, adminLimit, autoApproveUnder, requireReceipt } = req.body;
  const policy = await Policy.findOneAndUpdate(
    { category },
    { managerLimit, adminLimit, autoApproveUnder, requireReceipt },
    { upsert: true, new: true }
  );
  res.status(201).json(policy);
};

export const simulate = async (req, res) => {
  const { amount, category } = req.body;
  if (!amount || !category) {
    return res.status(400).json({ message: "amount and category are required" });
  }
  const result = await simulatePolicy({ amount: Number(amount), category });
  res.json(result);
};
