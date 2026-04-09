import { AuditLog } from "../models/AuditLog.js";
import { computeHash } from "../utils/hashChain.js";

export const appendAuditLog = async ({ userId, action, entity, entityId, before, after }) => {
  const previousLog = await AuditLog.findOne().sort({ timestamp: -1 }).lean();
  const previousHash = previousLog?.hash ?? "GENESIS";
  const payload = { userId, action, entity, entityId, before, after };
  const hash = computeHash({ previousHash, payload });

  return AuditLog.create({
    userId,
    action,
    entity,
    entityId,
    before,
    after,
    hash,
    previousHash
  });
};

