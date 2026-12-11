import { useEffect } from "react";
import { Form } from "react-router-dom";
import { SLOTS } from "../utils/reservas";

/** Ventana para crear una reserva manual o editar una existente (CRUD del administrador) */
export default function ModalReservaManual({ reserva, fecha, mesas, error, enviando, onClose }) {
  const editar = Boolean(reserva);
  useEffect(() => {
    const h = (e) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", h);
    return () => document.removeEventListener("keydown", h);
  }, [onClose]);
  return (
    <div className="overlay" onClick={onClose}>
      <div className="dialog modal-form" role="dialog" aria-modal="true" aria-labelledby="mr-titulo" onClick={(e) => e.stopPropagation()}>
        <h3 id="mr-titulo">{editar ? "Editar reserva" : "Nueva reserva manual"}</h3>
        <Form method="post" className="form" noValidate>
          <input type="hidden" name="intent" value={editar ? "editar" : "crear"} />
          {editar && <input type="hidden" name="id" value={reserva.id} />}
          <label>Nombre<input name="nombre" defaultValue={reserva?.nombre ?? ""} autoFocus /></label>
          <label>Celular<input name="telefono" inputMode="numeric" maxLength={9} defaultValue={reserva?.telefono ?? ""} /></label>
          <div className="row">
            <label>Fecha<input type="date" name="fecha" defaultValue={reserva?.fecha ?? fecha} /></label>
            <label>Hora
              <select name="hora" defaultValue={reserva?.hora ?? "20:00"}>
                {SLOTS.map((s) => <option key={s}>{s}</option>)}
              </select>
            </label>
          </div>
          <div className="row">
            <label>Personas<input type="number" name="personas" min="1" max="8" defaultValue={reserva?.personas ?? 2} /></label>
            <label>Mesa
              <select name="mesaId" defaultValue={reserva?.mesaId ?? mesas[0]?.id}>
                {mesas.map((m) => <option key={m.id} value={m.id}>{m.nombre} ({m.capacidad} pers.)</option>)}
              </select>
            </label>
          </div>
          {error && <p className="error" role="alert">{error}</p>}
          <div className="modal-acciones">
            <button type="button" className="secondary" onClick={onClose}>Volver</button>
            <button className="primary" type="submit" disabled={enviando}>
              {enviando ? "Guardando…" : editar ? "Guardar cambios" : "Crear reserva"}
            </button>
          </div>
        </Form>
      </div>
    </div>
  );
}
