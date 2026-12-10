import { SLOTS } from "./mesas.utils.js";
const FECHA = /^\d{4}-\d{2}-\d{2}$/;
export const fechaValida = (f) => FECHA.test(f) && !Number.isNaN(Date.parse(`${f}T00:00:00Z`));
/** Valida el cuerpo de una nueva reserva. Devuelve { errores, datos } */
export function validarNuevaReserva(body = {}) {
  const errores = [];
  const nombre = String(body.nombre ?? "").trim();
  const telefono = String(body.telefono ?? "").trim();
  const fecha = String(body.fecha ?? "");
  const hora = String(body.hora ?? "");
  const personas = Number(body.personas);
  const mesaId = Number(body.mesaId);
  if (nombre.length < 2 || nombre.length > 60) errores.push("El nombre debe tener entre 2 y 60 caracteres.");
  if (!/^\d{9}$/.test(telefono)) errores.push("El celular debe tener 9 dígitos.");
  if (!fechaValida(fecha)) errores.push("La fecha no es válida (AAAA-MM-DD).");
  if (!SLOTS.includes(hora)) errores.push("La hora no es válida.");
  if (!Number.isInteger(personas) || personas < 1 || personas > 8) errores.push("Las personas deben ser entre 1 y 8.");
  if (!Number.isInteger(mesaId) || mesaId < 1) errores.push("Elige una mesa.");
  return { errores, datos: { nombre, telefono, fecha, hora, personas, mesaId } };
}
