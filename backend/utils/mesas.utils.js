export const SLOTS = Array.from({ length: 21 }, (_, i) => {
  const m = 12 * 60 + i * 30;
  return `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;
});
/** Valida el cuerpo para crear o editar una mesa. Devuelve { errores, datos } */
export function validarMesa(body = {}) {
  const errores = [];
  const nombre = String(body.nombre ?? "").trim();
  const capacidad = Number(body.capacidad);
  if (nombre.length < 1 || nombre.length > 30) errores.push("El nombre debe tener entre 1 y 30 caracteres.");
  if (!Number.isInteger(capacidad) || capacidad < 1 || capacidad > 20) errores.push("La capacidad debe ser un número entre 1 y 20.");
  return { errores, datos: { nombre, capacidad } };
}
