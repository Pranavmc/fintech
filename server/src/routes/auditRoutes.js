import { Router } from "express";
import { requireAuth, requireRole } from "../middleware/auth.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { exportAudit, listAuditLogs, verifyAuditChain } from "../controllers/auditController.js";

const router = Router();

router.get("/", requireAuth, requireRole("Admin"), asyncHandler(listAuditLogs));
router.get("/export", requireAuth, requireRole("Admin"), asyncHandler(exportAudit));
router.get("/verify", requireAuth, requireRole("Admin"), asyncHandler(verifyAuditChain));

export default router;
