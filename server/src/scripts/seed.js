import mongoose from "mongoose";
import "../models/AuditLog.js";
import { connectDb } from "../config/db.js";
import { Expense } from "../models/Expense.js";
import { User } from "../models/User.js";
import { appendAuditLog } from "../services/auditService.js";
import { env } from "../config/env.js";

const categories = [
  "Travel",
  "Meals",
  "Software",
  "Hardware",
  "Training",
  "Lodging",
  "Operations",
  "Marketing"
];

const descriptions = [
  "Client site visit and local transport",
  "Cloud tooling subscription renewal",
  "Laptop accessories procurement",
  "Team meal during audit review",
  "Conference registration and certification",
  "Hotel booking for regional office travel",
  "Campaign analytics platform invoice",
  "Operations vendor reconciliation"
];

const pick = (items) => items[Math.floor(Math.random() * items.length)];

const randomAmount = () => {
  const bands = [
    () => Number((Math.random() * 450 + 50).toFixed(2)),
    () => Number((Math.random() * 3500 + 500).toFixed(2)),
    () => Number((Math.random() * 12000 + 4000).toFixed(2)),
    () => Number((Math.random() * 18000 + 12000).toFixed(2))
  ];

  const bandIndex = Math.random() < 0.55 ? 0 : Math.random() < 0.8 ? 1 : Math.random() < 0.95 ? 2 : 3;
  return bands[bandIndex]();
};

const randomTimestamp = () => {
  const now = Date.now();
  const daysBack = 180;
  const offsetMs = Math.floor(Math.random() * daysBack * 24 * 60 * 60 * 1000);
  return new Date(now - offsetMs);
};

const buildApprovalFlow = (amount, managerId, adminId, status) => {
  const managerStep = {
    role: "Manager",
    decision: status === "Pending" ? "Pending" : "Approved",
    approvedBy: status === "Pending" ? null : managerId,
    approvedAt: status === "Pending" ? null : new Date()
  };

  if (amount > env.adminApprovalLimit) {
    return {
      currentStep: status === "Pending" ? 0 : 1,
      steps: [
        managerStep,
        {
          role: "Admin",
          decision:
            status === "Approved" ? "Approved" : status === "Rejected" ? "Rejected" : "Pending",
          approvedBy: status === "Pending" ? null : adminId,
          approvedAt: status === "Pending" ? null : new Date()
        }
      ]
    };
  }

  if (status === "Rejected") {
    managerStep.decision = "Rejected";
  }

  return {
    currentStep: 0,
    steps: [managerStep]
  };
};

const seed = async () => {
  await connectDb();

  await Promise.all([User.deleteMany({}), Expense.deleteMany({}), mongoose.connection.collection("auditlogs").deleteMany({})]);

  const users = await Promise.all([
    User.create({
      name: "Platform Admin",
      email: "admin@securefintech.com",
      passwordHash: await User.hashPassword("Admin@12345"),
      role: "Admin"
    }),
    User.create({
      name: "Finance Manager",
      email: "manager@securefintech.com",
      passwordHash: await User.hashPassword("Manager@12345"),
      role: "Manager"
    }),
    User.create({
      name: "Operations Employee",
      email: "employee@securefintech.com",
      passwordHash: await User.hashPassword("Employee@12345"),
      role: "Employee"
    })
  ]);

  const [adminUser, managerUser, employeeUser] = users;
  const bulkExpenses = [];

  for (let index = 0; index < 1000; index += 1) {
    const amount = randomAmount();
    const statusRoll = Math.random();
    const status = statusRoll < 0.62 ? "Approved" : statusRoll < 0.84 ? "Pending" : "Rejected";
    const riskScore = Math.min(
      100,
      Math.round(
        (amount > env.adminApprovalLimit ? 35 : amount > env.managerApprovalLimit ? 18 : 5) +
          Math.random() * 45 +
          (Math.random() < 0.08 ? 25 : 0)
      )
    );

    const expense = new Expense({
      userId: employeeUser._id,
      category: pick(categories),
      timestamp: randomTimestamp(),
      status,
      riskScore,
      approvalFlow: buildApprovalFlow(amount, managerUser._id, adminUser._id, status)
    });

    expense.amount = amount;
    expense.description = `${pick(descriptions)} #${index + 1}`;
    bulkExpenses.push(expense);
  }

  await Expense.insertMany(bulkExpenses);

  for (const expense of bulkExpenses) {
    await appendAuditLog({
      userId: adminUser._id,
      action: "SYSTEM_SEED",
      entity: "Expense",
      entityId: expense._id.toString(),
      before: null,
      after: expense.toJSON()
    });
  }

  console.log("Seed complete with 1000 expense records");
  await mongoose.connection.close();
};

seed().catch(async (error) => {
  console.error(error);
  await mongoose.connection.close();
  process.exit(1);
});
