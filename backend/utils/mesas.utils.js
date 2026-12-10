import { MESAS } from "../data/mesas.js";
export const SLOTS = Array.from({ length: 21 }, (_, i) => {
  const m = 12 * 60 + i * 30;
  return `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;
});
export const buscarMesa = (id) => MESAS.find((m) => m.id === Number(id));
