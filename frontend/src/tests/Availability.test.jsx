import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Availability from "../components/Availability";

const mesas = [{ id: 1, nombre: "Mesa 1", capacidad: 2 }, { id: 2, nombre: "Mesa 2", capacidad: 2 }];
const props = (over = {}) => ({ mesas, dayList: [], fecha: "2026-10-20", personas: 2, selectedTime: "", onPick: jest.fn(), ...over });

test("muestra las mesas libres por franja y permite elegir", async () => {
  const p = props();
  render(<Availability {...p} />);
  const franja = screen.getByRole("button", { name: /^20:00/ });
  expect(franja).toHaveTextContent("2 libres");
  await userEvent.click(franja);
  expect(p.onPick).toHaveBeenCalledWith("20:00");
});
test("bloquea la franja cuando está llena", () => {
  const llena = mesas.map((m) => ({ id: `r${m.id}`, fecha: "2026-10-20", hora: "20:00", mesaId: m.id }));
  render(<Availability {...props({ dayList: llena })} />);
  expect(screen.getByRole("button", { name: /^20:00/ })).toBeDisabled();
});
