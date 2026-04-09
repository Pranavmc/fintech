import mongoose from "mongoose";
import { decryptField, encryptField } from "../utils/crypto.js";

const approvalStepSchema = new mongoose.Schema(
  {
    role: { type: String, enum: ["Manager", "Admin"], required: true },
    approvedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", default: null },
    approvedAt: { type: Date, default: null },
    decision: { type: String, enum: ["Pending", "Approved", "Rejected"], default: "Pending" }
  },
  { _id: false }
);

const expenseSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    amountEncrypted: { type: String, required: true, select: false },
    descriptionEncrypted: { type: String, required: true, select: false },
    category: { type: String, required: true, trim: true, index: true },
    timestamp: { type: Date, required: true },
    status: { type: String, enum: ["Pending", "Approved", "Rejected"], default: "Pending", index: true },
    riskScore: { type: Number, default: 0 },
    receiptUrl: { type: String, default: null },
    receiptHash: { type: String, default: null, index: true },
    possibleDuplicate: { type: Boolean, default: false },
    duplicateOf: { type: mongoose.Schema.Types.ObjectId, ref: "Expense", default: null },
    approvalFlow: {
      currentStep: { type: Number, default: 0 },
      steps: { type: [approvalStepSchema], default: [] }
    }
  },
  { timestamps: true, toJSON: { virtuals: true }, toObject: { virtuals: true } }
);

expenseSchema.virtual("amount")
  .get(function getAmount() {
    const decrypted = decryptField(this.amountEncrypted);
    return decrypted ? Number(decrypted) : null;
  })
  .set(function setAmount(value) {
    this.amountEncrypted = encryptField(String(value));
  });

expenseSchema.virtual("description")
  .get(function getDescription() {
    return decryptField(this.descriptionEncrypted);
  })
  .set(function setDescription(value) {
    this.descriptionEncrypted = encryptField(value);
  });

expenseSchema.set("toJSON", {
  transform: (_doc, ret) => {
    ret.id = ret._id;
    delete ret._id;
    delete ret.__v;
    delete ret.amountEncrypted;
    delete ret.descriptionEncrypted;
    ret.amount = ret.amount ?? null;
    ret.description = ret.description ?? null;
    return ret;
  },
  virtuals: true
});

export const Expense = mongoose.model("Expense", expenseSchema);
