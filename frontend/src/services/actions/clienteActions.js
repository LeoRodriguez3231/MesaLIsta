import { redirect } from "react-router-dom";
import { crear } from "../reservas.service";

/** Se ejecuta al enviar el formulario de reserva (<Form method="post">) */
export async function crearReservaAction({ request }) {
  const f = await request.formData();
  const datos = {
    nombre: String(f.get("nombre") || "").trim(),
    telefono: String(f.get("telefono") || "").trim(),
    fecha: String(f.get("fecha") || ""),
    hora: String(f.get("hora") || ""),
    personas: Number(f.get("personas")),
    mesaId: Number(f.get("mesaId")),
  };
  if (!datos.nombre || !/^\d{9}$/.test(datos.telefono)) return { error: "Ingresa tu nombre y un celular de 9 dígitos." };
  if (!datos.hora || !datos.mesaId) return { error: "Elige un horario con mesa disponible." };
  try {
    const r = await crear(datos);
    return redirect(`/confirmacion/${r.id}`);
  } catch (e) {
    if (e.status === 409 || e.status === 400) return { error: e.message };
    throw e;
  }
}
