import { Link, NavLink } from "react-router-dom";
export default function NavbarCliente() {
  const clase = ({ isActive }) => (isActive ? "tab active" : "tab");
  return (
    <header className="topbar">
      <Link to="/" className="brand">MesaLista</Link>
      <nav aria-label="Principal">
        <NavLink to="/" end className={clase}>Reservar</NavLink>
        <NavLink to="/admin" className={clase}>Administrador</NavLink>
      </nav>
    </header>
  );
}
