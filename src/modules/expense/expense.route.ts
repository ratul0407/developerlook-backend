import { Router } from "express";
import { ExpenseController } from "./expense.controller";
import { auth } from "../../middlewares/auth";

const router = Router();

router.get("/", auth(), ExpenseController.getExpense);
router.post("/", auth(), ExpenseController.createExpense);
router.patch("/:id", auth(), ExpenseController.editExpense);
export const ExpenseRoutes = router;
