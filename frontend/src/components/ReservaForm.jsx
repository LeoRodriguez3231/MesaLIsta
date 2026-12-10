import { memo, useState, useEffect } from "react";
import { Form } from "react-router-dom";
import { SLOTS } from "../utils/reservas";

function ReservaForm({ fecha, hora, personas, disponibles, onPersonas, onHora, error, enviando }) {
  const [mesaId, setMesaId] = useState("");
  // Mantiene una mesa válida seleccionada cuando cambian las mesas disponibles
  useEffect(() => {
    setMesaId((cur) => (disponibles.some((m) => m.id === Number(cur)) ? cur : disponibles[0]?.id ?? ""));
  }, [disponibles]);
  const sinMesas = Boolean(hora) && disponibles.length === 0;
  return (
    <Form method="post" className="form" noValidate>
      <input type="hidden" name="fecha" value={fecha} />
      <input type="hidden" name="hora" value={hora} />
      <p className="resumen">Fecha elegida: <b>{fecha}</b></p>
      <label>Nombre<input name="nombre" autoComplete="name" /></label>
      <label>Celular<input name="telefono" inputMode="numeric" maxLength={9} /></label>
      <div className="row">
        <label>Personas
          <input type="number" name="personas" min="1" max="8" value={personas}
            onChange={(e) => onPersonas(Math.min(8, Math.max(1, Number(e.target.value) || 1)))} />
        </label>
        <label>Hora
          <select value={hora} onChange={(e) => onHora(e.target.value)}>
            <option value="">Elegir…</option>
            {SLOTS.map((s) => <option key={s}>{s}</option>)}
          </select>
        </label>
      </div>
      <label>Mesa
        <select name="mesaId" value={mesaId} onChange={(e) => setMesaId(e.target.value)} disabled={!disponibles.length}>
          {disponibles.map((m) => <option key={m.id} value={m.id}>{m.nombre} ({m.capacidad} pers.)</option>)}
        </select>
      </label>
      {sinMesas && <p className="error" role="alert">No hay mesas libres para ese horario. Prueba otro.</p>}
      {error && <p className="error" role="alert">{error}</p>}
      <button className="primary" type="submit" disabled={enviando}>{enviando ? "Reservando…" : "Confirmar reserva"}</button>
    </Form>
  );
}
export default memo(ReservaForm);
