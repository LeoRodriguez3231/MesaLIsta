import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { MESAS as SEMILLA } from "../data/mesas.js";
import { ErrorApp } from "../utils/errores.utils.js";
import { emitir } from "./tiempoReal.service.js";

const ARCHIVO = path.join(path.dirname(fileURLToPath(import.meta.url)), "../data/mesas.json");
const persistir = () => process.env.PERSISTIR !== "false";
let mesas = SEMILLA.map((m) => ({ ...m }));
if (persistir() && fs.existsSync(ARCHIVO)) {
  try {
    const guardadas = JSON.parse(fs.readFileSync(ARCHIVO, "utf8"));
    if (Array.isArray(guardadas) && guardadas.length) mesas = guardadas;
  } catch { /* se usan las mesas de ejemplo */ }
}
const guardar = () => { if (persistir()) { try { fs.writeFileSync(ARCHIVO, JSON.stringify(mesas, null, 2)); } catch { /* disco de solo lectura */ } } };
const mismoNombre = (nombre, exceptoId) => mesas.some((m) => m.id !== exceptoId && m.nombre.toLowerCase() === nombre.toLowerCase());

export const listar = () => [...mesas].sort((a, b) => a.id - b.id);
export function obtener(id) {
  const m = mesas.find((x) => x.id === Number(id));
  if (!m) throw new ErrorApp(404, "La mesa no existe.");
  return m;
}
export function crear({ nombre, capacidad }) {
  if (mismoNombre(nombre)) throw new ErrorApp(409, "Ya existe una mesa con ese nombre.");
  const nueva = { id: mesas.reduce((mx, m) => Math.max(mx, m.id), 0) + 1, nombre, capacidad };
  mesas.push(nueva);
  guardar();
  emitir("mesa_creada");
  return nueva;
}
/** reservasDeLaMesa: reservas que usan esta mesa (para no dejar reservas con más personas que la capacidad) */
export function actualizar(id, { nombre, capacidad }, reservasDeLaMesa = []) {
  const m = obtener(id);
  if (mismoNombre(nombre, m.id)) throw new ErrorApp(409, "Ya existe una mesa con ese nombre.");
  if (reservasDeLaMesa.some((r) => r.personas > capacidad))
    throw new ErrorApp(409, "Hay reservas con más personas que la nueva capacidad.");
  m.nombre = nombre;
  m.capacidad = capacidad;
  guardar();
  emitir("mesa_actualizada");
  return m;
}
export function eliminar(id, reservasDeLaMesa = []) {
  const m = obtener(id);
  if (reservasDeLaMesa.length) throw new ErrorApp(409, "La mesa tiene reservas. Cancélalas o muévelas primero.");
  mesas = mesas.filter((x) => x.id !== m.id);
  guardar();
  emitir("mesa_eliminada");
}
