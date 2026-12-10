import { disponibilidadMes, obtener } from "../reservas.service";
import { listar } from "../mesas.service";
import { hoyISO } from "../../utils/reservas";

/** Carga las reservas del mes y las mesas. La fecha viene de la URL (?fecha=AAAA-MM-DD) */
export async function disponibilidadLoader({ request }) {
  const fecha = new URL(request.url).searchParams.get("fecha") || hoyISO();
  const [reservas, mesas] = await Promise.all([disponibilidadMes(fecha.slice(0, 7)), listar()]);
  return { fecha, reservas, mesas };
}
export async function reservaLoader({ params }) {
  try {
    const [reserva, mesas] = await Promise.all([obtener(params.id), listar()]);
    return { reserva, mesa: mesas.find((m) => m.id === reserva.mesaId) };
  } catch (e) {
    if (e.status === 404) throw new Response("No encontramos esa reserva.", { status: 404, statusText: "No encontrada" });
    throw e;
  }
}
