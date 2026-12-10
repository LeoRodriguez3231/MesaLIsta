import { http } from "./http";
import { setSession } from "./session.service";
export async function login(usuario, password) {
  const data = await http("/api/auth/login", { method: "POST", body: { usuario, password } });
  setSession(data);
  return data;
}
