import { API_URL } from "../apiConfig";
import { getToken } from "./session.service";

export class HttpError extends Error {
  constructor(status, message, data) {
    super(message);
    this.status = status;
    this.data = data;
  }
}
/** Cliente HTTP único del frontend. auth:true agrega el token del administrador. */
export async function http(path, { method = "GET", body, auth = false, signal } = {}) {
  const headers = { "Content-Type": "application/json" };
  if (auth) {
    const token = getToken();
    if (token) headers.Authorization = `Bearer ${token}`;
  }
  const res = await fetch(`${API_URL}${path}`, { method, headers, body: body ? JSON.stringify(body) : undefined, signal });
  if (res.status === 204) return null;
  const data = await res.json().catch(() => null);
  if (!res.ok) throw new HttpError(res.status, data?.error || `Error ${res.status}`, data);
  return data;
}
