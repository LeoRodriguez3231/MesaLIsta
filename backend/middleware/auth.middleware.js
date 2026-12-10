import { verificarToken } from "../utils/auth.utils.js";
export function requiereAdmin(req, res, next) {
  const [tipo, token] = (req.headers.authorization || "").split(" ");
  if (tipo !== "Bearer" || !token) return res.status(401).json({ error: "Falta iniciar sesión." });
  try {
    req.usuario = verificarToken(token);
    next();
  } catch {
    res.status(401).json({ error: "Sesión inválida o vencida." });
  }
}
