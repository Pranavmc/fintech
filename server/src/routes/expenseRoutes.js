import { Router } from "express";
import { csrfProtection } from "../config/security.js";
import { requireAuth, requireRole } from "../middleware/auth.js";
import { receiptUpload } from "../middleware/upload.js";
import { validate } from "../middleware/validate.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import {
  approveExpense,
  createExpense,
  deleteExpense,
  listExpenses,
  rejectExpense,
  updateExpense
} from "../controllers/expenseController.js";
import { expenseCreateSchema, expenseIdSchema, expenseUpdateSchema } from "../validators/expenseSchemas.js";

const router = Router();

router.use(requireAuth);

router.get("/", asyncHandler(listExpenses));
router.post("/", csrfProtection, receiptUpload, validate(expenseCreateSchema), asyncHandler(createExpense));
router.put("/:id", csrfProtection, validate(expenseUpdateSchema), asyncHandler(updateExpense));
router.delete("/:id", csrfProtection, validate(expenseIdSchema), asyncHandler(deleteExpense));
router.post("/:id/approve", csrfProtection, requireRole("Manager", "Admin"), validate(expenseIdSchema), asyncHandler(approveExpense));
router.post("/:id/reject", csrfProtection, requireRole("Manager", "Admin"), validate(expenseIdSchema), asyncHandler(rejectExpense));

export default router;
