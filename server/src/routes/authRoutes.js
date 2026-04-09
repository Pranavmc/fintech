import { Router } from "express";
import { csrfProtection } from "../config/security.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { validate } from "../middleware/validate.js";
import { loginSchema, registerSchema } from "../validators/authSchemas.js";
import { getCsrfToken, login, logout, refresh, register } from "../controllers/authController.js";

const router = Router();

router.get("/csrf-token", asyncHandler(getCsrfToken));
router.post("/register", validate(registerSchema), asyncHandler(register));
router.post("/login", validate(loginSchema), asyncHandler(login));
router.post("/refresh", csrfProtection, asyncHandler(refresh));
router.post("/logout", csrfProtection, asyncHandler(logout));

export default router;

