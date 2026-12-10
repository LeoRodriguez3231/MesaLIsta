export const DURACION = 90; // minutos que ocupa una reserva
export const SLOTS = Array.from({ length: 21 }, (_, i) => {
  const m = 12 * 60 + i * 30;
  return `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;
});
export const aMinutos = (h) => { const [hh, mm] = h.split(":").map(Number); return hh * 60 + mm; };
export const seTraslapan = (a, b) =>
  aMinutos(a.hora) < aMinutos(b.hora) + DURACION && aMinutos(b.hora) < aMinutos(a.hora) + DURACION;
export const hayConflicto = (lista, r) =>
  lista.some((x) => x.fecha === r.fecha && x.mesaId === r.mesaId && x.id !== r.id && seTraslapan(x, r));
export const mesasLibres = (mesas, lista, fecha, hora, personas) =>
  mesas.filter((m) => m.capacidad >= personas && !hayConflicto(lista, { fecha, hora, mesaId: m.id }));
export const isoDate = (d) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
export const hoyISO = () => isoDate(new Date());
export const groupByDate = (items) =>
  items.reduce((m, r) => { (m[r.fecha] = m[r.fecha] || []).push(r); return m; }, {});
/** Día del mes con más reservas (null si no hay ninguna) */
export const diaMasOcupado = (byDate, year, month) => {
  let best = null;
  const total = new Date(year, month + 1, 0).getDate();
  for (let n = 1; n <= total; n++) {
    const c = (byDate[isoDate(new Date(year, month, n))] || []).length;
    if (c > 0 && (!best || c > best.count)) best = { day: n, count: c };
  }
  return best;
};
