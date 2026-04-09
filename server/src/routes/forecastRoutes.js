import { Router } from "express";
import { requireAuth, requireRole } from "../middleware/auth.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { getForecast } from "../controllers/forecastController.js";

const router = Router();

router.get("/", requireAuth, requireRole("Admin", "Manager"), asyncHandler(getForecast));

export default router;
