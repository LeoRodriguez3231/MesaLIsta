import { createBrowserRouter } from "react-router-dom";
import Layout from "../components/Layout";
import HomeCliente from "../pages/clientes/HomeCliente";
import Confirmacion from "../pages/clientes/Confirmacion";
import LoginAdmin from "../pages/admin/LoginAdmin";
import DashboardAdmin from "../pages/admin/DashboardAdmin";
import MesasAdmin from "../pages/admin/MesasAdmin";
import NotFound from "../pages/NotFound";
import ErrorPage from "../pages/ErrorPage";
import { disponibilidadLoader, reservaLoader } from "../services/loaders/clienteLoaders";
import { adminGuardLoader, adminReservasLoader, adminMesasLoader, loginLoader } from "../services/loaders/adminLoaders";
import { crearReservaAction } from "../services/actions/clienteActions";
import { loginAction, adminAction, adminMesasAction } from "../services/actions/adminActions";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    errorElement: <ErrorPage />,
    children: [
      { index: true, element: <HomeCliente />, loader: disponibilidadLoader, action: crearReservaAction },
      { path: "confirmacion/:id", element: <Confirmacion />, loader: reservaLoader },
    ],
  },
  { path: "/admin/login", element: <LoginAdmin />, loader: loginLoader, action: loginAction, errorElement: <ErrorPage /> },
  {
    path: "/admin",
    element: <Layout variant="admin" />,
    loader: adminGuardLoader,
    errorElement: <ErrorPage />,
    children: [
      { index: true, element: <DashboardAdmin />, loader: adminReservasLoader, action: adminAction },
      { path: "mesas", element: <MesasAdmin />, loader: adminMesasLoader, action: adminMesasAction },
    ],
  },
  { path: "*", element: <NotFound /> },
]);
export default router;
