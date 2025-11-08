import { JwtPayload } from "jsonwebtoken";
import { IExpense } from "./expense.interface";
import { Expense } from "./expense.model";

const createExpense = async (user: JwtPayload, expense: IExpense) => {
  const result = await Expense.create({ ...expense, userId: user.userId });
  return result;
};
const getExpense = async (user: JwtPayload) => {
  const result = await Expense.find({ userId: user.userId });
  console.log(result);
  return result;
};

const editExpense = async (id: string, expense: Partial<IExpense>) => {
  const result = await Expense.findOneAndUpdate(
    { _id: id },
    { $set: expense },
    { new: true }
  );
  return result;
};
export const ExpenseService = {
  createExpense,
  getExpense,
  editExpense,
};
