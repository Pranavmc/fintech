import { Router } from "express";
import { requireAuth } from "../middleware/auth.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { getMe, updateMe } from "../controllers/userController.js";
import { avatarUpload } from "../middleware/upload.js";

const router = Router();

router.use(requireAuth);
router.get("/me", asyncHandler(getMe));
router.put("/me", avatarUpload, asyncHandler(updateMe));

export default router;
