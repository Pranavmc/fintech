import { Router } from "express";
import { requireAuth, requireRole } from "../middleware/auth.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { listPolicies, simulate, upsertPolicy } from "../controllers/policyController.js";

const router = Router();

router.use(requireAuth, requireRole("Admin"));

router.get("/", asyncHandler(listPolicies));
router.post("/", asyncHandler(upsertPolicy));
router.post("/simulate", asyncHandler(simulate));

export default router;
