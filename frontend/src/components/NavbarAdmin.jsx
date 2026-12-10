import { Link, useNavigate } from "react-router-dom";
import { useCallback } from "react";
import useAuth from "../hooks/useAuth";
export default function NavbarAdmin() {
  const { usuario, logout } = useAuth();
  const navigate = useNavigate();
  const salir = useCallback(() => { logout(); navigate("/admin/login"); }, [logout, navigate]);
  return (
    <header className="topbar">
      <Link to="/admin" className="brand">MesaLista · Admin</Link>
      <nav aria-label="Administrador">
        <Link to="/" className="tab">Vista cliente</Link>
        <span className="muted">{usuario}</span>
        <button className="secondary small" onClick={salir}>Cerrar sesión</button>
      </nav>
    </header>
  );
}
