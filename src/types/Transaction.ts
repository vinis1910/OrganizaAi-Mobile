export type Transaction = {
  id: string;
  title: string;
  amount: number;
  categoryId: number;
  type: "income" | "expense";
  createdAt: string;
  description: string;
};

export type TransactionQuery = {
  page?: number;
  limit?: number;
  type?: "income" | "expense";
  categoriesIds?: string[];
  tagsIds?: string[];
  from?: string;
  to?: string;
};
