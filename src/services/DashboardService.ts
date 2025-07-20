import { API_URL } from "@env";
import AsyncStorage from "@react-native-async-storage/async-storage";
import axios from "axios";

export async function getSummaryAnalytics(filters: { category?: string; from?: Date; to?: Date }) {
  const params = new URLSearchParams();
  const token = await AsyncStorage.getItem("access_token");
  if (filters.category) params.append("category", filters.category);
  if (filters.from) params.append("from", filters.from.toISOString());
  if (filters.to) params.append("to", filters.to.toISOString());
  console.log("a");
  console.log(API_URL);
  const response = await axios.get(`${API_URL}/transactions/summary`, {
    params: filters,
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  console.log(response.data);
  return response.data.data;
}
