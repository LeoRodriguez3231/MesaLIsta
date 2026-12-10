export const DURACION = 90; // minutos que ocupa una reserva
export const aMinutos = (h) => { const [hh, mm] = h.split(":").map(Number); return hh * 60 + mm; };
export const seTraslapan = (a, b) =>
  aMinutos(a.hora) < aMinutos(b.hora) + DURACION && aMinutos(b.hora) < aMinutos(a.hora) + DURACION;
/** true si ya existe una reserva de la misma mesa y fecha que se traslape con r */
export const hayConflicto = (lista, r) =>
  lista.some((x) => x.fecha === r.fecha && x.mesaId === r.mesaId && x.id !== r.id && seTraslapan(x, r));
export const mesasLibres = (mesas, lista, fecha, hora, personas) =>
  mesas.filter((m) => m.capacidad >= personas && !hayConflicto(lista, { fecha, hora, mesaId: m.id }));
