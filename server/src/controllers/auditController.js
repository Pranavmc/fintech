import { AuditLog } from "../models/AuditLog.js";
import { computeHash } from "../utils/hashChain.js";

export const listAuditLogs = async (_req, res) => {
  const logs = await AuditLog.find()
    .populate("userId", "name email role")
    .sort({ timestamp: -1 })
    .limit(500);

  res.json(logs);
};

export const exportAudit = async (_req, res) => {
  const logs = await AuditLog.find().sort({ timestamp: 1 }).lean();
  res.json({ count: logs.length, logs });
};

export const verifyAuditChain = async (_req, res) => {
  const logs = await AuditLog.find().sort({ timestamp: 1 }).lean();
  let previousHash = "GENESIS";
  for (const log of logs) {
    const expected = computeHash({ previousHash, payload: {
      userId: log.userId?.toString?.() ?? log.userId,
      action: log.action,
      entity: log.entity,
      entityId: log.entityId,
      before: log.before,
      after: log.after
    }});
    if (expected !== log.hash) {
      return res.status(400).json({ valid: false, failedAt: log._id, expected, actual: log.hash });
    }
    previousHash = log.hash;
  }
  res.json({ valid: true, records: logs.length, head: previousHash });
};
