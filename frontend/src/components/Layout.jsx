import { Outlet, useNavigation } from "react-router-dom";
import NavbarCliente from "./NavbarCliente";
import NavbarAdmin from "./NavbarAdmin";
import useTiempoReal from "../hooks/useTiempoReal";

export default function Layout({ variant = "cliente" }) {
  useTiempoReal();
  const navigation = useNavigation();
  return (
    <div className="app">
      {variant === "admin" ? <NavbarAdmin /> : <NavbarCliente />}
      {navigation.state === "loading" && <div className="progress" role="progressbar" aria-label="Cargando" />}
      <main>
        <Outlet />
      </main>
    </div>
  );
}
