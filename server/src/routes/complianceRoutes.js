import { Router } from "express";
import { requireAuth, requireRole } from "../middleware/auth.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { listSodViolations } from "../controllers/complianceController.js";

const router = Router();

router.get("/sod", requireAuth, requireRole("Admin"), asyncHandler(listSodViolations));

export default router;
