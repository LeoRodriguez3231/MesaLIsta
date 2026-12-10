import { renderHook, waitFor } from "@testing-library/react";
import useWeather from "../hooks/useWeather";

afterEach(() => { delete global.fetch; });
test("carga y transforma el pronóstico de la API externa", async () => {
  global.fetch = jest.fn().mockResolvedValue({
    ok: true,
    json: async () => ({ daily: { time: ["2026-10-20"], temperature_2m_max: [24.1], precipitation_probability_max: [10] } }),
  });
  const { result } = renderHook(() => useWeather());
  await waitFor(() => expect(result.current.status).toBe("ready"));
  expect(result.current.days["2026-10-20"]).toEqual({ max: 24.1, rain: 10 });
});
test("maneja errores de red", async () => {
  jest.spyOn(console, "warn").mockImplementation(() => {});
  global.fetch = jest.fn().mockRejectedValue(new Error("sin red"));
  const { result } = renderHook(() => useWeather());
  await waitFor(() => expect(result.current.status).toBe("error"));
});
