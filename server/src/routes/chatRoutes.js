import { Router } from "express";
import { requireAuth } from "../middleware/auth.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { chat } from "../controllers/chatController.js";

const router = Router();

router.use(requireAuth);
router.post("/", asyncHandler(chat));

export default router;
