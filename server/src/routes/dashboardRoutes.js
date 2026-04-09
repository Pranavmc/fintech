import { Router } from "express";
import { requireAuth } from "../middleware/auth.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { getDashboardSummary } from "../controllers/dashboardController.js";

const router = Router();

router.get("/summary", requireAuth, asyncHandler(getDashboardSummary));

export default router;
