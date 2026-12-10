import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Calendar from "../components/Calendar";

const byDate = { "2026-10-23": [{ id: 1 }, { id: 2 }], "2026-10-05": [{ id: 3 }] };

test("selecciona un día", async () => {
  const onSelect = jest.fn();
  render(<Calendar byDate={byDate} selected="2026-10-20" onSelect={onSelect} />);
  await userEvent.click(screen.getByRole("button", { name: /^21 de .+: 0 reservas$/ }));
  expect(onSelect).toHaveBeenCalledWith("2026-10-21");
});
test("indica el día más ocupado", () => {
  render(<Calendar byDate={byDate} selected="2026-10-20" onSelect={() => {}} />);
  expect(screen.getByText(/día más ocupado: día 23 \(2 reservas\)/i)).toBeInTheDocument();
});
test("navega al mes siguiente", async () => {
  render(<Calendar byDate={byDate} selected="2026-10-20" onSelect={() => {}} />);
  await userEvent.click(screen.getByLabelText(/mes siguiente/i));
  expect(screen.getByText(/aún no hay reservas este mes/i)).toBeInTheDocument();
});
