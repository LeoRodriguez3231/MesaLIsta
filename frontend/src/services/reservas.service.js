import { http } from "./http";
export const disponibilidadMes = (mes) => http(`/api/reservas/disponibilidad?mes=${mes}`);
export const crear = (datos) => http("/api/reservas", { method: "POST", body: datos });
export const obtener = (id) => http(`/api/reservas/${id}`);
export const listarPorFecha = (fecha) => http(`/api/reservas?fecha=${fecha}`, { auth: true });
export const cancelar = (id) => http(`/api/reservas/${id}`, { method: "DELETE", auth: true });
export const actualizar = (id, datos) => http(`/api/reservas/${id}`, { method: "PUT", body: datos, auth: true });
