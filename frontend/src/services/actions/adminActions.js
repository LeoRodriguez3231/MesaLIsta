import { redirect } from "react-router-dom";
import { login } from "../auth.service";
import * as reservasService from "../reservas.service";
import * as mesasService from "../mesas.service";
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

const datosReserva = (f) => ({
  nombre: String(f.get("nombre") || "").trim(),
  telefono: String(f.get("telefono") || "").trim(),
  fecha: String(f.get("fecha") || ""),
  hora: String(f.get("hora") || ""),
  personas: Number(f.get("personas")),
  mesaId: Number(f.get("mesaId")),
});
const errorReserva = (d) => {
  if (!d.nombre || !/^\d{9}$/.test(d.telefono)) return "Ingresa el nombre y un celular de 9 dígitos.";
  if (!d.fecha || !d.hora || !d.mesaId) return "Completa la fecha, la hora y la mesa.";
  return null;
};
// Si el servidor responde 401 (sesión vencida) se cierra la sesión y se vuelve al login
const falloAdmin = (e, intent) => {
  if (e.status === 401) {
    clearSession();
    return redirect("/admin/login");
  }
  return { ok: false, error: e.message, intent };
};

/** CRUD de reservas: crear, editar y cancelar (intent viene en el formulario) */
export async function adminAction({ request }) {
  requireAdmin();
  const f = await request.formData();
  const intent = String(f.get("intent") || "");
  try {
    if (intent === "cancelar") {
      await reservasService.cancelar(String(f.get("id")));
      return { ok: true, mensaje: "Reserva cancelada" };
    }
    if (intent === "crear" || intent === "editar") {
      const datos = datosReserva(f);
      const error = errorReserva(datos);
      if (error) return { ok: false, error, intent };
      if (intent === "crear") {
        await reservasService.crear(datos);
        return { ok: true, mensaje: "Reserva creada" };
      }
      await reservasService.actualizar(String(f.get("id")), datos);
      return { ok: true, mensaje: "Reserva actualizada" };
    }
  } catch (e) {
    return falloAdmin(e, intent);
  }
  return null;
}

/** CRUD de mesas: crear, editar y eliminar */
export async function adminMesasAction({ request }) {
  requireAdmin();
  const f = await request.formData();
  const intent = String(f.get("intent") || "");
  try {
    if (intent === "eliminar") {
      await mesasService.eliminar(String(f.get("id")));
      return { ok: true, mensaje: "Mesa eliminada" };
    }
    if (intent === "crear" || intent === "editar") {
      const datos = { nombre: String(f.get("nombre") || "").trim(), capacidad: Number(f.get("capacidad")) };
      if (!datos.nombre || !Number.isInteger(datos.capacidad) || datos.capacidad < 1 || datos.capacidad > 20)
        return { ok: false, error: "Indica un nombre y una capacidad entre 1 y 20.", intent };
      if (intent === "crear") {
        await mesasService.crear(datos);
        return { ok: true, mensaje: "Mesa creada" };
      }
      await mesasService.actualizar(String(f.get("id")), datos);
      return { ok: true, mensaje: "Mesa actualizada" };
    }
  } catch (e) {
    return falloAdmin(e, intent);
  }
  return null;
}
