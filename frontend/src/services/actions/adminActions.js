import { redirect } from "react-router-dom";
import { login } from "../auth.service";
import { cancelar } from "../reservas.service";
import { requireAdmin } from "../loaders/adminLoaders";
import { clearSession } from "../session.service";

export async function loginAction({ request }) {
  const f = await request.formData();
  try {
    await login(String(f.get("usuario") || ""), String(f.get("password") || ""));
    return redirect("/admin");
  } catch (e) {
    if (e.status === 401) return { error: "Usuario o contraseña incorrectos." };
    throw e;
  }
}
export async function adminAction({ request }) {
  requireAdmin();
  const f = await request.formData();
  if (f.get("intent") === "cancelar") {
    try {
      await cancelar(String(f.get("id")));
      return { ok: true, mensaje: "Reserva cancelada" };
    } catch (e) {
      if (e.status === 401) {
        clearSession();
        return redirect("/admin/login");
      }
      return { ok: false, mensaje: e.message };
    }
  }
  return null;
}
