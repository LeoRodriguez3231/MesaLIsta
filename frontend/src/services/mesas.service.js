import { http } from "./http";
export const listar = () => http("/api/mesas");
export const crear = (datos) => http("/api/mesas", { method: "POST", body: datos, auth: true });
export const actualizar = (id, datos) => http(`/api/mesas/${id}`, { method: "PUT", body: datos, auth: true });
export const eliminar = (id) => http(`/api/mesas/${id}`, { method: "DELETE", auth: true });
