import { adminAction, adminMesasAction } from "../services/actions/adminActions";
import { adminMesasLoader } from "../services/loaders/adminLoaders";
import { setSession } from "../services/session.service";
import * as reservasService from "../services/reservas.service";
import * as mesasService from "../services/mesas.service";

jest.mock("../services/reservas.service");
jest.mock("../services/mesas.service");

const peticion = (campos) => ({
  formData: async () => { const f = new FormData(); Object.entries(campos).forEach(([k, v]) => f.append(k, v)); return f; },
});
const reserva = { nombre: "Ana", telefono: "999888777", fecha: "2026-10-20", hora: "20:00", personas: "4", mesaId: "3" };
beforeEach(() => { jest.resetAllMocks(); setSession({ token: "t", usuario: "admin" }); });

describe("CRUD de reservas (administrador)", () => {
  test("crea una reserva manual", async () => {
    reservasService.crear.mockResolvedValue({ id: "n1" });
    const r = await adminAction({ request: peticion({ intent: "crear", ...reserva }) });
    expect(reservasService.crear).toHaveBeenCalledWith(expect.objectContaining({ nombre: "Ana", personas: 4, mesaId: 3 }));
    expect(r).toEqual({ ok: true, mensaje: "Reserva creada" });
  });
  test("edita una reserva existente", async () => {
    reservasService.actualizar.mockResolvedValue({});
    const r = await adminAction({ request: peticion({ intent: "editar", id: "r1", ...reserva, hora: "21:00" }) });
    expect(reservasService.actualizar).toHaveBeenCalledWith("r1", expect.objectContaining({ hora: "21:00" }));
    expect(r.mensaje).toBe("Reserva actualizada");
  });
  test("valida los datos antes de llamar a la API", async () => {
    const r = await adminAction({ request: peticion({ intent: "crear", ...reserva, telefono: "1" }) });
    expect(r.ok).toBe(false);
    expect(reservasService.crear).not.toHaveBeenCalled();
  });
  test("devuelve el error del servidor (por ejemplo, mesa ocupada)", async () => {
    reservasService.crear.mockRejectedValue(Object.assign(new Error("Esa mesa ya fue reservada en ese horario."), { status: 409 }));
    const r = await adminAction({ request: peticion({ intent: "crear", ...reserva }) });
    expect(r).toMatchObject({ ok: false, intent: "crear" });
    expect(r.error).toMatch(/ya fue reservada/);
  });
});

describe("CRUD de mesas (administrador)", () => {
  test("crea, edita y elimina una mesa", async () => {
    mesasService.crear.mockResolvedValue({});
    mesasService.actualizar.mockResolvedValue({});
    mesasService.eliminar.mockResolvedValue(null);
    expect((await adminMesasAction({ request: peticion({ intent: "crear", nombre: "Terraza", capacidad: "6" }) })).mensaje).toBe("Mesa creada");
    expect(mesasService.crear).toHaveBeenCalledWith({ nombre: "Terraza", capacidad: 6 });
    expect((await adminMesasAction({ request: peticion({ intent: "editar", id: "7", nombre: "Terraza", capacidad: "8" }) })).mensaje).toBe("Mesa actualizada");
    expect(mesasService.actualizar).toHaveBeenCalledWith("7", { nombre: "Terraza", capacidad: 8 });
    expect((await adminMesasAction({ request: peticion({ intent: "eliminar", id: "7" }) })).mensaje).toBe("Mesa eliminada");
  });
  test("rechaza una capacidad inválida", async () => {
    const r = await adminMesasAction({ request: peticion({ intent: "crear", nombre: "X", capacidad: "50" }) });
    expect(r.ok).toBe(false);
    expect(mesasService.crear).not.toHaveBeenCalled();
  });
  test("muestra el error al eliminar una mesa con reservas", async () => {
    mesasService.eliminar.mockRejectedValue(Object.assign(new Error("La mesa tiene reservas."), { status: 409 }));
    const r = await adminMesasAction({ request: peticion({ intent: "eliminar", id: "3" }) });
    expect(r).toMatchObject({ ok: false, intent: "eliminar" });
  });
  test("adminMesasLoader carga las mesas y exige sesión", async () => {
    mesasService.listar.mockResolvedValue([{ id: 1 }]);
    expect(await adminMesasLoader()).toEqual({ mesas: [{ id: 1 }] });
    sessionStorage.clear();
    await expect(adminMesasLoader()).rejects.toMatchObject({ status: 302 });
  });
});
