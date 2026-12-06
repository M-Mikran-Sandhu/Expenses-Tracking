
export type Transaction = {
  id: number;
  title: string;
  date: string;
  category: string;
  amount: number;
  type: "income" | "expense";
};
