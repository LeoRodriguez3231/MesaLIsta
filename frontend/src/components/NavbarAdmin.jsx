import { Link, NavLink, useNavigate } from "react-router-dom";
import { useCallback } from "react";
import useAuth from "../hooks/useAuth";

export default function NavbarAdmin() {
  const { usuario, logout } = useAuth();
  const navigate = useNavigate();
  const salir = useCallback(() => { logout(); navigate("/admin/login"); }, [logout, navigate]);
  const clase = ({ isActive }) => (isActive ? "tab active" : "tab");
  return (
    <header className="topbar">
      <Link to="/admin" className="brand">MesaLista · Admin</Link>
      <nav aria-label="Administrador">
        <NavLink to="/admin" end className={clase}>Reservas</NavLink>
        <NavLink to="/admin/mesas" className={clase}>Mesas</NavLink>
        <Link to="/" className="tab">Vista cliente</Link>
        <span className="muted">{usuario}</span>
        <button className="secondary small" onClick={salir}>Cerrar sesión</button>
      </nav>
    </header>
  );
}
