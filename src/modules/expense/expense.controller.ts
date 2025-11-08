import { NextFunction, Request, Response } from "express";
import { catchAsync } from "../../utils/catchAsync";
import { sendResponse } from "../../utils/sendResponse";
import { ExpenseService } from "./expense.service";

const createExpense = catchAsync(
  async (req: Request & { user?: any }, res: Response, next: NextFunction) => {
    const user = req.user;
    const result = await ExpenseService.createExpense(user, req.body);
    sendResponse(res, {
      statusCode: 200,
      success: true,
      message: "Created expense",
      data: result,
    });
  }
);

const getExpense = catchAsync(
  async (req: Request & { user?: any }, res: Response, next: NextFunction) => {
    const user = req.user;
    const result = await ExpenseService.getExpense(user);
    sendResponse(res, {
      statusCode: 200,
      success: true,
      message: "Retrieved expense",
      data: result,
    });
  }
);

const editExpense = catchAsync(
  async (req: Request & { user?: any }, res: Response, next: NextFunction) => {
    const result = await ExpenseService.editExpense(req.params.id, req.body);
    sendResponse(res, {
      statusCode: 200,
      success: true,
      message: "Updated expense",
      data: result,
    });
  }
);
export const ExpenseController = {
  createExpense,
  getExpense,
  editExpense,
};
