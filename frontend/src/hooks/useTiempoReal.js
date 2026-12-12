import { useEffect, useRef, useCallback } from "react";
import { useRevalidator } from "react-router-dom";
import { API_URL } from "../apiConfig";

/** Escucha los eventos del servidor (SSE) y vuelve a ejecutar los loaders cuando cambian las reservas */
export default function useTiempoReal() {
  const revalidator = useRevalidator();
  const ref = useRef(revalidator);
  ref.current = revalidator;
  const alCambiar = useCallback(() => {
    if (ref.current.state === "idle") ref.current.revalidate();
  }, []);
  useEffect(() => {
    if (typeof EventSource === "undefined") return undefined;
    const es = new EventSource(`${API_URL}/api/eventos`);
    es.onmessage = alCambiar;
    return () => es.close();
  }, [alCambiar]);
}
