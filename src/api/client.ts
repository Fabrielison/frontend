import { getToken, clearSession } from "../lib/session";

const BASE_URL = process.env.NEXT_PUBLIC_API_URL!;

export async function http<T>(
  path: string,
  init: RequestInit = {},
): Promise<T> {
  const token = getToken();
  const res = await fetch(`${BASE_URL}${path}`, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      ...(token && { Authorization: `Bearer ${token}` }),
      ...init.headers,
    },
  });

  if (res.status === 401 && token) {
    clearSession();
    window.location.href = "/login?expired=1";
    throw new Error("Sessão expirada");
  }
  if (!res.ok) throw new Error("Erro na requisição");
  return res.status === 204 ? (undefined as T) : res.json();
}
