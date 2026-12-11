import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { randomUUID } from "node:crypto";
import * as mesasService from "./mesas.service.js";
import { ErrorApp } from "../utils/errores.utils.js";
import { hayConflicto } from "../utils/conflictos.utils.js";
import { emitir } from "./tiempoReal.service.js";

const ARCHIVO = path.join(path.dirname(fileURLToPath(import.meta.url)), "../data/reservas.json");
const persistir = () => process.env.PERSISTIR !== "false";
let reservas = [];
if (persistir() && fs.existsSync(ARCHIVO)) {
  try { reservas = JSON.parse(fs.readFileSync(ARCHIVO, "utf8")); } catch { reservas = []; }
}
const guardar = () => { if (persistir()) { try { fs.writeFileSync(ARCHIVO, JSON.stringify(reservas, null, 2)); } catch { /* disco de solo lectura */ } } };

export const listarPorFecha = (fecha) => reservas.filter((r) => r.fecha === fecha).sort((a, b) => a.hora.localeCompare(b.hora));
export const reservasPorMesa = (mesaId) => reservas.filter((r) => r.mesaId === Number(mesaId));
/** Datos mínimos y públicos (sin nombre ni teléfono) para el calendario y la disponibilidad */
export const disponibilidadMes = (mes) =>
  reservas.filter((r) => r.fecha.startsWith(mes)).map(({ id, fecha, hora, mesaId, personas }) => ({ id, fecha, hora, mesaId, personas }));
export function obtener(id) {
  const r = reservas.find((x) => x.id === id);
  if (!r) throw new ErrorApp(404, "Reserva no encontrada.");
  return r;
}
function validarMesa(datos) {
  const mesa = mesasService.listar().find((m) => m.id === datos.mesaId);
  if (!mesa) throw new ErrorApp(400, "La mesa no existe.");
  if (mesa.capacidad < datos.personas) throw new ErrorApp(400, `La ${mesa.nombre} admite hasta ${mesa.capacidad} personas.`);
}
export function crear(datos) {
  validarMesa(datos);
  if (hayConflicto(reservas, datos)) throw new ErrorApp(409, "Esa mesa ya fue reservada en ese horario.");
  const nueva = { id: randomUUID(), ...datos, creadaEn: new Date().toISOString() };
  reservas.push(nueva);
  guardar();
  emitir("reserva_creada", { fecha: nueva.fecha });
  return nueva;
}
export function actualizar(id, datos) {
  const i = reservas.findIndex((r) => r.id === id);
  if (i === -1) throw new ErrorApp(404, "Reserva no encontrada.");
  validarMesa(datos);
  if (hayConflicto(reservas, { ...datos, id })) throw new ErrorApp(409, "Esa mesa ya fue reservada en ese horario.");
  reservas[i] = { ...reservas[i], ...datos, id };
  guardar();
  emitir("reserva_actualizada", { fecha: datos.fecha });
  return reservas[i];
}
export function cancelar(id) {
  const i = reservas.findIndex((r) => r.id === id);
  if (i === -1) throw new ErrorApp(404, "Reserva no encontrada.");
  const [r] = reservas.splice(i, 1);
  guardar();
  emitir("reserva_cancelada", { fecha: r.fecha });
}
export const _reiniciar = (lista = []) => { reservas = lista; };
