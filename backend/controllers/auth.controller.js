import { firmarToken } from "../utils/auth.utils.js";
export function login(req, res) {
  const { usuario, password } = req.body || {};
  const okUsuario = usuario === (process.env.ADMIN_USER || "admin");
  const okPassword = password === (process.env.ADMIN_PASSWORD || "admin123");
  if (!okUsuario || !okPassword) return res.status(401).json({ error: "Usuario o contraseña incorrectos." });
  res.json({ token: firmarToken(usuario), usuario });
}
