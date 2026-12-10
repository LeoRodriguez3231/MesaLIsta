import { useEffect, useState, useCallback, useMemo } from "react";
import { CITY, obtenerPronostico } from "../services/clima.service";

export default function useWeather(city = CITY, refreshMs = 10 * 60 * 1000) {
  const [state, setState] = useState({ status: "loading", days: {}, updatedAt: null });
  const load = useCallback(async (signal) => {
    setState((s) => ({ ...s, status: s.updatedAt ? "refreshing" : "loading" }));
    try {
      const days = await obtenerPronostico(city, signal);
      const updatedAt = new Date().toLocaleTimeString("es-PE", { hour: "2-digit", minute: "2-digit" });
      setState({ status: "ready", days, updatedAt });
    } catch (e) {
      if (signal?.aborted) return;
      console.warn("Clima no disponible:", e.message);
      setState((s) => ({ ...s, status: "error" }));
    }
  }, [city]);
  useEffect(() => {
    const ctrl = new AbortController();
    load(ctrl.signal);
    const id = setInterval(() => load(ctrl.signal), refreshMs);
    return () => { ctrl.abort(); clearInterval(id); };
  }, [load, refreshMs]);
  const refresh = useCallback(() => load(), [load]);
  return useMemo(() => ({ ...state, refresh }), [state, refresh]);
}
