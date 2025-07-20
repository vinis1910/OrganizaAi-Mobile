import { API_URL } from "@env";
import { Transaction, TransactionQuery } from "../types/Transaction";
import AsyncStorage from "@react-native-async-storage/async-storage";

type TransactionResponse = {
  data: Transaction[];
  meta: {
    page: number;
    limit: number;
    totalItems: number;
    totalPages: number;
  };
};

export async function getTransactions(query: TransactionQuery): Promise<TransactionResponse> {
  const params = new URLSearchParams();

  Object.entries(query).forEach(([key, value]) => {
    if (Array.isArray(value)) {
      value.forEach((v) => params.append(key, v));
    } else if (value !== undefined && value !== null) {
      params.append(key, value.toString());
    }
  });

  const token = await AsyncStorage.getItem("token");
  const res = await fetch(`${API_URL}/transactions?${params.toString()}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  const json = await res.json();
  return json.data;
}
