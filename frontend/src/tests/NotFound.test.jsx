import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import NotFound from "../pages/NotFound";

test("muestra el 404 y un enlace para volver", () => {
  render(<MemoryRouter><NotFound /></MemoryRouter>);
  expect(screen.getByRole("heading", { name: "404" })).toBeInTheDocument();
  expect(screen.getByRole("link", { name: /volver al inicio/i })).toHaveAttribute("href", "/");
});
