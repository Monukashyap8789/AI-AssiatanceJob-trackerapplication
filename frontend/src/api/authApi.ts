import { api } from "./client";
import { AuthResponse, User } from "../types";

export async function register(payload: { email: string; password: string }): Promise<AuthResponse> {
  const response = await api.post<AuthResponse>("/auth/register", payload);
  return response.data;
}

export async function login(payload: { email: string; password: string }): Promise<AuthResponse> {
  const response = await api.post<AuthResponse>("/auth/login", payload);
  return response.data;
}

export async function fetchMe(): Promise<{ user: User }> {
  const response = await api.get<{ user: User }>("/auth/me");
  return response.data;
}
