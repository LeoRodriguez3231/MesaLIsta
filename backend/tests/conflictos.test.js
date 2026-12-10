import test from "node:test";
import assert from "node:assert/strict";
import { hayConflicto, mesasLibres } from "../utils/conflictos.utils.js";
import { validarNuevaReserva } from "../utils/reservas.utils.js";
import { MESAS } from "../data/mesas.js";

const base = [{ id: "1", fecha: "2026-10-20", hora: "20:00", mesaId: 1 }];
test("detecta traslape en la misma mesa", () =>
  assert.equal(hayConflicto(base, { fecha: "2026-10-20", hora: "20:30", mesaId: 1 }), true));
test("permite la misma mesa fuera de 90 minutos", () => {
  assert.equal(hayConflicto(base, { fecha: "2026-10-20", hora: "21:30", mesaId: 1 }), false);
  assert.equal(hayConflicto(base, { fecha: "2026-10-20", hora: "18:30", mesaId: 1 }), false);
});
test("permite otra mesa u otra fecha", () => {
  assert.equal(hayConflicto(base, { fecha: "2026-10-20", hora: "20:00", mesaId: 2 }), false);
  assert.equal(hayConflicto(base, { fecha: "2026-10-21", hora: "20:00", mesaId: 1 }), false);
});
test("mesasLibres filtra por capacidad y ocupación", () => {
  assert.deepEqual(mesasLibres(MESAS, base, "2026-10-20", "20:00", 3).map((m) => m.id), [3, 4, 5, 6]);
});
test("validarNuevaReserva detecta datos inválidos", () => {
  const { errores } = validarNuevaReserva({ nombre: "A", telefono: "12", fecha: "x", hora: "99:99", personas: 20, mesaId: 0 });
  assert.equal(errores.length, 6);
});
test("validarNuevaReserva acepta datos correctos", () => {
  const { errores, datos } = validarNuevaReserva({ nombre: "Ana", telefono: "999888777", fecha: "2026-10-20", hora: "20:00", personas: 4, mesaId: 3 });
  assert.equal(errores.length, 0);
  assert.equal(datos.mesaId, 3);
});
