import mongoose from "mongoose";

const auditLogSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
  action: { type: String, required: true, trim: true },
  entity: { type: String, required: true, trim: true },
  entityId: { type: String, required: true, index: true },
  before: { type: mongoose.Schema.Types.Mixed, default: null },
  after: { type: mongoose.Schema.Types.Mixed, default: null },
  timestamp: { type: Date, default: Date.now, index: true },
  hash: { type: String, required: true, unique: true },
  previousHash: { type: String, default: "GENESIS" }
});

const lockAuditMutation = function lockAuditMutation(next) {
  next(new Error("Audit logs are append-only and cannot be modified"));
};

auditLogSchema.pre("findOneAndUpdate", lockAuditMutation);
auditLogSchema.pre("updateOne", lockAuditMutation);
auditLogSchema.pre("deleteOne", lockAuditMutation);
auditLogSchema.pre("deleteMany", lockAuditMutation);

export const AuditLog = mongoose.model("AuditLog", auditLogSchema);
