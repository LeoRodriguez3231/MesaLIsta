import { redirect } from "react-router-dom";
import { listarPorFecha } from "../reservas.service";
import { listar } from "../mesas.service";
import { getToken, clearSession } from "../session.service";
import { hoyISO } from "../../utils/reservas";

/** Si no hay sesión, redirige al login (protege las rutas de administrador) */
export function requireAdmin() {
  if (!getToken()) throw redirect("/admin/login");
}
export async function adminGuardLoader() {
  requireAdmin();
  return null;
}
export async function loginLoader() {
  if (getToken()) return redirect("/admin");
  return null;
}
export async function adminReservasLoader({ request }) {
  requireAdmin();
  const fecha = new URL(request.url).searchParams.get("fecha") || hoyISO();
  try {
    const [reservas, mesas] = await Promise.all([listarPorFecha(fecha), listar()]);
    return { fecha, reservas, mesas };
  } catch (e) {
    if (e.status === 401) {
      clearSession();
      throw redirect("/admin/login");
    }
    throw e;
  }
}

export async function adminMesasLoader() {
  requireAdmin();
  try {
    return { mesas: await listar() };
  } catch (e) {
    if (e.status === 401) {
      clearSession();
      throw redirect("/admin/login");
    }
    throw e;
  }
}
