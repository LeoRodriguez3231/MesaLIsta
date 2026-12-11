import test, { before, after } from "node:test";
import assert from "node:assert/strict";

process.env.PERSISTIR = "false";
process.env.JWT_SECRET = "secreto-de-prueba";
process.env.ADMIN_USER = "admin";
process.env.ADMIN_PASSWORD = "clave-prueba";
const { default: app } = await import("../app.js");

let servidor, base, auth;
const pedir = (ruta, opciones = {}) =>
  fetch(base + ruta, { ...opciones, headers: { "Content-Type": "application/json", ...(opciones.headers || {}) } });
const json = (o) => JSON.stringify(o);
before(async () => {
  await new Promise((ok) => { servidor = app.listen(0, () => { base = `http://127.0.0.1:${servidor.address().port}`; ok(); }); });
  const r = await pedir("/api/auth/login", { method: "POST", body: json({ usuario: "admin", password: "clave-prueba" }) });
  auth = { Authorization: `Bearer ${(await r.json()).token}` };
});
after(() => new Promise((ok) => servidor.close(ok)));

test("CRUD de mesas: crear, editar, listar y eliminar", async () => {
  assert.equal((await pedir("/api/mesas", { method: "POST", body: json({ nombre: "X", capacidad: 4 }) })).status, 401);
  const c = await pedir("/api/mesas", { method: "POST", headers: auth, body: json({ nombre: "Terraza 1", capacidad: 10 }) });
  assert.equal(c.status, 201);
  const mesa = await c.json();
  const u = await pedir(`/api/mesas/${mesa.id}`, { method: "PUT", headers: auth, body: json({ nombre: "Terraza 1", capacidad: 12 }) });
  assert.equal((await u.json()).capacidad, 12);
  const lista = await (await pedir("/api/mesas")).json();
  assert.ok(lista.some((m) => m.id === mesa.id && m.capacidad === 12));
  assert.equal((await pedir(`/api/mesas/${mesa.id}`, { method: "DELETE", headers: auth })).status, 204);
  assert.equal((await pedir(`/api/mesas/${mesa.id}`, { method: "DELETE", headers: auth })).status, 404);
});
test("mesas: valida datos y rechaza nombres repetidos", async () => {
  assert.equal((await pedir("/api/mesas", { method: "POST", headers: auth, body: json({ nombre: "", capacidad: 99 }) })).status, 400);
  assert.equal((await pedir("/api/mesas", { method: "POST", headers: auth, body: json({ nombre: "Mesa 1", capacidad: 2 }) })).status, 409);
});
test("no se puede eliminar una mesa con reservas", async () => {
  const mesa = await (await pedir("/api/mesas", { method: "POST", headers: auth, body: json({ nombre: "Barra", capacidad: 4 }) })).json();
  const r = await pedir("/api/reservas", { method: "POST", body: json({ nombre: "Ana", telefono: "999888777", fecha: "2026-11-10", hora: "20:00", personas: 2, mesaId: mesa.id }) });
  assert.equal(r.status, 201);
  assert.equal((await pedir(`/api/mesas/${mesa.id}`, { method: "DELETE", headers: auth })).status, 409);
  const baja = await pedir(`/api/mesas/${mesa.id}`, { method: "PUT", headers: auth, body: json({ nombre: "Barra", capacidad: 1 }) });
  assert.equal(baja.status, 409); // hay una reserva de 2 personas
});
test("editar reservas: solo administrador, valida conflictos", async () => {
  const datos = { nombre: "Luis", telefono: "988777666", fecha: "2026-11-11", hora: "20:00", personas: 4, mesaId: 3 };
  const a = await (await pedir("/api/reservas", { method: "POST", body: json(datos) })).json();
  const b = await (await pedir("/api/reservas", { method: "POST", body: json({ ...datos, nombre: "Eva", hora: "22:00" }) })).json();
  assert.equal((await pedir(`/api/reservas/${b.id}`, { method: "PUT", body: json(datos) })).status, 401);
  const choque = await pedir(`/api/reservas/${b.id}`, { method: "PUT", headers: auth, body: json({ ...datos, nombre: "Eva", hora: "20:30" }) });
  assert.equal(choque.status, 409);
  const ok = await pedir(`/api/reservas/${b.id}`, { method: "PUT", headers: auth, body: json({ ...datos, nombre: "Eva", hora: "12:00" }) });
  assert.equal(ok.status, 200);
  assert.equal((await ok.json()).hora, "12:00");
  assert.equal((await pedir(`/api/reservas/${a.id}`)).status, 200);
});
