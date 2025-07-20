import axios from "axios";
import { API_URL } from "@env";

export async function loginRequest(email: string, password: string) {
  const response = await axios.post(`${API_URL}/auth/login`, { email, password });
  return response.data;
}

export async function registerRequest(data: { name: string; phone: string; email: string; password: string }) {
  const response = await axios.post(`${API_URL}/user`, data);
  return response.data;
}
