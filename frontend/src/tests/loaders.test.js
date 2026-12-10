import { disponibilidadLoader, reservaLoader } from "../services/loaders/clienteLoaders";
import { adminGuardLoader, adminReservasLoader, loginLoader } from "../services/loaders/adminLoaders";
import { setSession } from "../services/session.service";
import * as reservasService from "../services/reservas.service";
import * as mesasService from "../services/mesas.service";

jest.mock("../services/reservas.service");
jest.mock("../services/mesas.service");

const mesas = [{ id: 1, nombre: "Mesa 1", capacidad: 2 }];
beforeEach(() => { jest.resetAllMocks(); mesasService.listar.mockResolvedValue(mesas); });

describe("loaders del cliente", () => {
  test("disponibilidadLoader usa la fecha de la URL y pide el mes", async () => {
    reservasService.disponibilidadMes.mockResolvedValue([]);
    const data = await disponibilidadLoader({ request: { url: "http://x/?fecha=2026-10-20" } });
    expect(reservasService.disponibilidadMes).toHaveBeenCalledWith("2026-10");
    expect(data).toEqual({ fecha: "2026-10-20", reservas: [], mesas });
  });
  test("reservaLoader devuelve la reserva con su mesa", async () => {
    reservasService.obtener.mockResolvedValue({ id: "a", mesaId: 1 });
    const data = await reservaLoader({ params: { id: "a" } });
    expect(data.mesa).toEqual(mesas[0]);
  });
  test("reservaLoader lanza 404 si no existe", async () => {
    reservasService.obtener.mockRejectedValue(Object.assign(new Error("no"), { status: 404 }));
    await expect(reservaLoader({ params: { id: "zzz" } })).rejects.toMatchObject({ status: 404 });
  });
});

describe("loaders del administrador", () => {
  test("sin sesión redirige al login", async () => {
    await expect(adminGuardLoader()).rejects.toMatchObject({ status: 302 });
    await expect(adminReservasLoader({ request: { url: "http://x/admin" } })).rejects.toMatchObject({ status: 302 });
  });
  test("con sesión carga las reservas del día", async () => {
    setSession({ token: "t", usuario: "admin" });
    reservasService.listarPorFecha.mockResolvedValue([{ id: "a" }]);
    const data = await adminReservasLoader({ request: { url: "http://x/admin?fecha=2026-10-20" } });
    expect(data.reservas).toEqual([{ id: "a" }]);
  });
  test("si el servidor responde 401 limpia la sesión y redirige", async () => {
    setSession({ token: "vencido", usuario: "admin" });
    reservasService.listarPorFecha.mockRejectedValue(Object.assign(new Error("401"), { status: 401 }));
    await expect(adminReservasLoader({ request: { url: "http://x/admin" } })).rejects.toMatchObject({ status: 302 });
    expect(sessionStorage.getItem("mesalista:token")).toBeNull();
  });
  test("loginLoader redirige al panel si ya hay sesión", async () => {
    expect(await loginLoader()).toBeNull();
    setSession({ token: "t", usuario: "admin" });
    const r = await loginLoader();
    expect(r.headers.get("Location")).toBe("/admin");
  });
});
