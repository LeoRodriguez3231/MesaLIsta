import { hayConflicto, mesasLibres, diaMasOcupado, groupByDate, SLOTS } from "../utils/reservas";

const mesas = [
  { id: 1, nombre: "Mesa 1", capacidad: 2 }, { id: 2, nombre: "Mesa 2", capacidad: 2 },
  { id: 3, nombre: "Mesa 3", capacidad: 4 }, { id: 4, nombre: "Mesa 4", capacidad: 4 },
];
const base = [{ id: "1", fecha: "2026-10-20", hora: "20:00", mesaId: 1 }];

describe("reglas de reservas (frontend)", () => {
  test("detecta traslape en la misma mesa", () =>
    expect(hayConflicto(base, { fecha: "2026-10-20", hora: "20:30", mesaId: 1 })).toBe(true));
  test("permite la misma mesa fuera de 90 min", () => {
    expect(hayConflicto(base, { fecha: "2026-10-20", hora: "21:30", mesaId: 1 })).toBe(false);
    expect(hayConflicto(base, { fecha: "2026-10-20", hora: "18:30", mesaId: 1 })).toBe(false);
  });
  test("permite otra mesa u otra fecha", () => {
    expect(hayConflicto(base, { fecha: "2026-10-20", hora: "20:00", mesaId: 2 })).toBe(false);
    expect(hayConflicto(base, { fecha: "2026-10-21", hora: "20:00", mesaId: 1 })).toBe(false);
  });
  test("mesasLibres filtra por capacidad y ocupación", () => {
    expect(mesasLibres(mesas, base, "2026-10-20", "20:00", 3).map((m) => m.id)).toEqual([3, 4]);
    expect(mesasLibres(mesas, base, "2026-10-20", "20:00", 2).map((m) => m.id)).toEqual([2, 3, 4]);
  });
  test("SLOTS va de 12:00 a 22:00", () => {
    expect(SLOTS[0]).toBe("12:00");
    expect(SLOTS[SLOTS.length - 1]).toBe("22:00");
  });
  test("diaMasOcupado devuelve el día con más reservas", () => {
    const items = [
      { id: "1", fecha: "2026-10-23" }, { id: "2", fecha: "2026-10-23" }, { id: "3", fecha: "2026-10-05" },
    ];
    expect(diaMasOcupado(groupByDate(items), 2026, 9)).toEqual({ day: 23, count: 2 });
    expect(diaMasOcupado({}, 2026, 9)).toBeNull();
  });
});
