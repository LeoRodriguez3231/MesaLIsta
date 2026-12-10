import { http } from "./http";

export const listar = () => http("/api/mesas");
