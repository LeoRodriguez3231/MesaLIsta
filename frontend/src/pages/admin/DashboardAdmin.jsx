import { useState, useMemo, useCallback, useEffect } from "react";
import { useLoaderData, useActionData, useSubmit, useSearchParams } from "react-router-dom";
import ConfirmDialog from "../../components/ConfirmDialog";

export default function DashboardAdmin() {
  const { fecha, reservas, mesas } = useLoaderData();
  const resultado = useActionData();
  const submit = useSubmit();
  const [, setSearchParams] = useSearchParams();
  const [pendiente, setPendiente] = useState(null);
  const [aviso, setAviso] = useState("");

  const ordenadas = useMemo(() => [...reservas].sort((a, b) => a.hora.localeCompare(b.hora)), [reservas]);
  const resumen = useMemo(
    () => ({ total: reservas.length, personas: reservas.reduce((s, r) => s + r.personas, 0) }),
    [reservas]
  );
  const nombreMesa = useCallback((id) => mesas.find((m) => m.id === id)?.nombre ?? `Mesa ${id}`, [mesas]);
  const cambiarFecha = useCallback((e) => e.target.value && setSearchParams({ fecha: e.target.value }), [setSearchParams]);
  const cerrar = useCallback(() => setPendiente(null), []);
  const confirmar = useCallback(() => {
    submit({ intent: "cancelar", id: pendiente.id }, { method: "post" });
    setPendiente(null);
  }, [submit, pendiente]);

  useEffect(() => {
    if (!resultado?.mensaje) return undefined;
    setAviso(resultado.mensaje);
    const id = setTimeout(() => setAviso(""), 3000);
    return () => clearTimeout(id);
  }, [resultado]);

  return (
    <section className="card wide">
      <div className="admin-head">
        <h2>Reservas del día</h2>
        <label className="inline">Fecha <input type="date" value={fecha} onChange={cambiarFecha} /></label>
      </div>
      <div className="kpis">
        <div><b>{resumen.total}</b><span>Reservas</span></div>
        <div><b>{resumen.personas}</b><span>Personas esperadas</span></div>
        <div><b>{mesas.length}</b><span>Mesas</span></div>
      </div>
      {ordenadas.length === 0 ? (
        <p className="muted">No hay reservas para este día.</p>
      ) : (
        <ul className="list">
          {ordenadas.map((r) => (
            <li key={r.id}>
              <b>{r.hora}</b> · {r.nombre} · {r.personas} pers. · {nombreMesa(r.mesaId)}
              <span className="muted"> · {r.telefono}</span>
              <button className="danger" onClick={() => setPendiente(r)}>Cancelar</button>
            </li>
          ))}
        </ul>
      )}
      {pendiente && (
        <ConfirmDialog title="¿Cancelar esta reserva?" confirmLabel="Sí, cancelar" onConfirm={confirmar} onCancel={cerrar}
          message={`${pendiente.nombre} · ${pendiente.hora}. La mesa quedará libre para otros clientes.`} />
      )}
      {aviso && <div className="toast" role="status">{aviso}</div>}
    </section>
  );
}
