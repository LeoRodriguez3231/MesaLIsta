import { renderHook, act } from "@testing-library/react";
import AuthProvider from "../contexts/AuthProvider";
import useAuth from "../hooks/useAuth";
import { setSession } from "../services/session.service";

test("el contexto se sincroniza cuando cambia la sesión", () => {
  const { result } = renderHook(() => useAuth(), { wrapper: AuthProvider });
  expect(result.current.autenticado).toBe(false);
  act(() => setSession({ token: "t", usuario: "admin" }));
  expect(result.current.usuario).toBe("admin");
  act(() => result.current.logout());
  expect(result.current.autenticado).toBe(false);
});
test("useAuth falla fuera del AuthProvider", () => {
  jest.spyOn(console, "error").mockImplementation(() => {});
  expect(() => renderHook(() => useAuth())).toThrow(/AuthProvider/);
});
