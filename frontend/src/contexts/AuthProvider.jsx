import { useState, useEffect, useCallback, useMemo } from "react";
import { AuthContext } from "./AuthContext";
import { getUsuario, clearSession, SESSION_EVENT } from "../services/session.service";
import { login as loginService } from "../services/auth.service";

export default function AuthProvider({ children }) {
  const [usuario, setUsuario] = useState(() => getUsuario());
  // La sesión puede cambiar desde un action del router: escuchamos el evento para sincronizar
  useEffect(() => {
    const sync = () => setUsuario(getUsuario());
    window.addEventListener(SESSION_EVENT, sync);
    return () => window.removeEventListener(SESSION_EVENT, sync);
  }, []);
  const login = useCallback((u, p) => loginService(u, p), []);
  const logout = useCallback(() => clearSession(), []);
  const value = useMemo(() => ({ usuario, autenticado: Boolean(usuario), login, logout }), [usuario, login, logout]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
