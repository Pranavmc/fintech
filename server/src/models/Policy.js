import mongoose from "mongoose";

const policySchema = new mongoose.Schema(
  {
    category: { type: String, required: true, unique: true, trim: true },
    managerLimit: { type: Number, default: 5000 },
    adminLimit: { type: Number, default: 20000 },
    autoApproveUnder: { type: Number, default: 0 },
    requireReceipt: { type: Boolean, default: false }
  },
  { timestamps: true }
);

export const Policy = mongoose.model("Policy", policySchema);
