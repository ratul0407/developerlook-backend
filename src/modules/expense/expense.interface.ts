export enum Category {
  FOOD = "FOOD",
  TRANSPORT = "TRANSPORT",
  UTILITIES = "UTILITIES",
  OTHER = "OTHER",
}
export interface IExpense {
  userId: string;
  title: string;
  category: Category;
  amount: number;
  date: string;
}
