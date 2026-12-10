import test, { before, after } from "node:test";
import assert from "node:assert/strict";

process.env.PERSISTIR = "false";
process.env.JWT_SECRET = "secreto-de-prueba";
process.env.ADMIN_USER = "admin";
process.env.ADMIN_PASSWORD = "clave-prueba";
const { default: app } = await import("../app.js");
const { _reiniciar } = await import("../services/reservas.service.js");

let servidor, base;
before(() => new Promise((ok) => { servidor = app.listen(0, () => { base = `http://127.0.0.1:${servidor.address().port}`; ok(); }); }));
after(() => new Promise((ok) => servidor.close(ok)));
const pedir = (ruta, opciones = {}) =>
  fetch(base + ruta, { ...opciones, headers: { "Content-Type": "application/json", ...(opciones.headers || {}) } });
const reserva = { nombre: "Ana", telefono: "999888777", fecha: "2026-10-20", hora: "20:00", personas: 4, mesaId: 3 };

test("GET /api/mesas devuelve las mesas", async () => {
  const r = await pedir("/api/mesas");
  assert.equal(r.status, 200);
  assert.equal((await r.json()).length, 6);
});
test("crea una reserva y rechaza el duplicado con 409", async () => {
  _reiniciar([]);
  const a = await pedir("/api/reservas", { method: "POST", body: JSON.stringify(reserva) });
  assert.equal(a.status, 201);
  const b = await pedir("/api/reservas", { method: "POST", body: JSON.stringify({ ...reserva, hora: "20:30", nombre: "Beto" }) });
  assert.equal(b.status, 409);
});
test("rechaza datos inválidos con 400", async () => {
  const r = await pedir("/api/reservas", { method: "POST", body: JSON.stringify({ ...reserva, telefono: "1" }) });
  assert.equal(r.status, 400);
});
test("la disponibilidad pública no expone datos personales", async () => {
  const r = await pedir("/api/reservas/disponibilidad?mes=2026-10");
  const lista = await r.json();
  assert.ok(lista.length >= 1);
  assert.equal("nombre" in lista[0], false);
  assert.equal("telefono" in lista[0], false);
});
test("listar y cancelar exigen sesión de administrador", async () => {
  assert.equal((await pedir("/api/reservas?fecha=2026-10-20")).status, 401);
  const mal = await pedir("/api/auth/login", { method: "POST", body: JSON.stringify({ usuario: "admin", password: "x" }) });
  assert.equal(mal.status, 401);
  const ok = await pedir("/api/auth/login", { method: "POST", body: JSON.stringify({ usuario: "admin", password: "clave-prueba" }) });
  const { token } = await ok.json();
  const auth = { Authorization: `Bearer ${token}` };
  const lista = await (await pedir("/api/reservas?fecha=2026-10-20", { headers: auth })).json();
  assert.equal(lista.length, 1);
  const del = await pedir(`/api/reservas/${lista[0].id}`, { method: "DELETE", headers: auth });
  assert.equal(del.status, 204);
});
