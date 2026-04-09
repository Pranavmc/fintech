import { Expense } from "../models/Expense.js";
import { User } from "../models/User.js";

export const getDashboardSummary = async (req, res) => {
  const expenseFilter = req.user.role === "Employee" ? { userId: req.user._id } : {};
  const [usersCount, expenses, trends, categoryDistribution] = await Promise.all([
    req.user.role === "Employee" ? 1 : User.countDocuments(),
    Expense.find(expenseFilter).select("+amountEncrypted +descriptionEncrypted"),
    Expense.aggregate([
      { $match: expenseFilter },
      {
        $group: {
          _id: { year: { $year: "$timestamp" }, month: { $month: "$timestamp" } },
          count: { $sum: 1 },
          avgRisk: { $avg: "$riskScore" }
        }
      },
      { $sort: { "_id.year": 1, "_id.month": 1 } }
    ]),
    Expense.aggregate([
      { $match: expenseFilter },
      {
        $group: {
          _id: "$category",
          count: { $sum: 1 },
          avgRisk: { $avg: "$riskScore" }
        }
      },
      { $sort: { count: -1 } }
    ])
  ]);

  const totalSpend = expenses.reduce((sum, expense) => sum + (expense.amount ?? 0), 0);
  const pendingApprovals = expenses.filter((expense) => expense.status === "Pending").length;
  const highRiskCount = expenses.filter((expense) => expense.riskScore >= 70).length;

  res.json({
    kpis: { usersCount, totalSpend, pendingApprovals, highRiskCount },
    trends: trends.map((item) => ({
      period: `${item._id.year}-${String(item._id.month).padStart(2, "0")}`,
      count: item.count,
      avgRisk: Number(item.avgRisk.toFixed(1))
    })),
    categoryDistribution: categoryDistribution.map((item) => ({
      category: item._id,
      count: item.count,
      avgRisk: Number(item.avgRisk.toFixed(1))
    }))
  });
};
