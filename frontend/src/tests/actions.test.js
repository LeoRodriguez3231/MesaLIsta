import { crearReservaAction } from "../services/actions/clienteActions";
import { loginAction, adminAction } from "../services/actions/adminActions";
import { setSession } from "../services/session.service";
import * as reservasService from "../services/reservas.service";
import * as authService from "../services/auth.service";

jest.mock("../services/reservas.service");
jest.mock("../services/auth.service");

const peticion = (campos) => ({
  formData: async () => { const f = new FormData(); Object.entries(campos).forEach(([k, v]) => f.append(k, v)); return f; },
});
const valido = { nombre: "Ana", telefono: "999888777", fecha: "2026-10-20", hora: "20:00", personas: "4", mesaId: "3" };
beforeEach(() => jest.resetAllMocks());

describe("crearReservaAction", () => {
  test("rechaza un celular inválido sin llamar al servidor", async () => {
    const r = await crearReservaAction({ request: peticion({ ...valido, telefono: "12" }) });
    expect(r.error).toMatch(/9 dígitos/);
    expect(reservasService.crear).not.toHaveBeenCalled();
  });
  test("crea la reserva y redirige a la confirmación", async () => {
    reservasService.crear.mockResolvedValue({ id: "abc" });
    const r = await crearReservaAction({ request: peticion(valido) });
    expect(reservasService.crear).toHaveBeenCalledWith(expect.objectContaining({ nombre: "Ana", personas: 4, mesaId: 3 }));
    expect(r.status).toBe(302);
    expect(r.headers.get("Location")).toBe("/confirmacion/abc");
  });
  test("devuelve el error 409 del servidor para mostrarlo en el formulario", async () => {
    reservasService.crear.mockRejectedValue(Object.assign(new Error("Esa mesa ya fue reservada en ese horario."), { status: 409 }));
    const r = await crearReservaAction({ request: peticion(valido) });
    expect(r.error).toMatch(/ya fue reservada/);
  });
});

describe("acciones de administrador", () => {
  test("loginAction redirige al panel si las credenciales son correctas", async () => {
    authService.login.mockResolvedValue({ token: "t", usuario: "admin" });
    const r = await loginAction({ request: peticion({ usuario: "admin", password: "x" }) });
    expect(r.headers.get("Location")).toBe("/admin");
  });
  test("loginAction muestra error con credenciales incorrectas", async () => {
    authService.login.mockRejectedValue(Object.assign(new Error("401"), { status: 401 }));
    const r = await loginAction({ request: peticion({ usuario: "admin", password: "mal" }) });
    expect(r.error).toMatch(/incorrectos/);
  });
  test("adminAction cancela una reserva", async () => {
    setSession({ token: "t", usuario: "admin" });
    reservasService.cancelar.mockResolvedValue(null);
    const r = await adminAction({ request: peticion({ intent: "cancelar", id: "r1" }) });
    expect(reservasService.cancelar).toHaveBeenCalledWith("r1");
    expect(r).toEqual({ ok: true, mensaje: "Reserva cancelada" });
  });
});
