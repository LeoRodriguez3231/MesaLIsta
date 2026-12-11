import { useState, useMemo, useCallback, useEffect } from "react";
import { useLoaderData, useActionData, useSubmit, useSearchParams, useNavigation } from "react-router-dom";
import ConfirmDialog from "../../components/ConfirmDialog";
import ModalReservaManual from "../../components/ModalReservaManual";

/** Administrador · Reservas (CRUD): crear manual, ver, editar y cancelar */
export default function DashboardAdmin() {
  const { fecha, reservas, mesas } = useLoaderData();
  const resultado = useActionData();
  const navigation = useNavigation();
  const submit = useSubmit();
  const [, setSearchParams] = useSearchParams();
  const [modal, setModal] = useState(null); // null | { reserva?: objeto }
  const [pendiente, setPendiente] = useState(null);
  const [aviso, setAviso] = useState("");

  const ordenadas = useMemo(() => [...reservas].sort((a, b) => a.hora.localeCompare(b.hora)), [reservas]);
  const resumen = useMemo(
    () => ({ total: reservas.length, personas: reservas.reduce((s, r) => s + r.personas, 0) }),
    [reservas]
  );
  const nombreMesa = useCallback((id) => mesas.find((m) => m.id === id)?.nombre ?? `Mesa ${id}`, [mesas]);
  const cambiarFecha = useCallback((e) => e.target.value && setSearchParams({ fecha: e.target.value }), [setSearchParams]);
  const abrirNueva = useCallback(() => setModal({}), []);
  const abrirEditar = useCallback((reserva) => setModal({ reserva }), []);
  const cerrarModal = useCallback(() => setModal(null), []);
  const cerrarAviso = useCallback(() => setPendiente(null), []);
  const confirmarCancelar = useCallback(() => {
    submit({ intent: "cancelar", id: pendiente.id }, { method: "post" });
    setPendiente(null);
  }, [submit, pendiente]);

  // Cuando el action termina bien: se cierra la ventana y se muestra un aviso
  useEffect(() => {
    if (!resultado?.ok) return undefined;
    setModal(null);
    setAviso(resultado.mensaje);
    const id = setTimeout(() => setAviso(""), 3000);
    return () => clearTimeout(id);
  }, [resultado]);

  return (
    <section className="card wide">
      <div className="admin-head">
        <h2>Reservas</h2>
        <div className="admin-tools">
          <label className="inline">Fecha <input type="date" value={fecha} onChange={cambiarFecha} /></label>
          <button className="primary nuevo" onClick={abrirNueva}>+ Nueva reserva</button>
        </div>
      </div>
      <div className="kpis">
        <div><b>{resumen.total}</b><span>Reservas</span></div>
        <div><b>{resumen.personas}</b><span>Personas esperadas</span></div>
        <div><b>{mesas.length}</b><span>Mesas</span></div>
      </div>
      {resultado && !resultado.ok && resultado.intent === "cancelar" && (
        <p className="error" role="alert">{resultado.error}</p>
      )}
      {ordenadas.length === 0 ? (
        <p className="muted">No hay reservas para este día. Crea una con «Nueva reserva».</p>
      ) : (
        <div className="tabla-scroll">
          <table className="tabla">
            <thead>
              <tr><th>Hora</th><th>Cliente</th><th>Personas</th><th>Mesa</th><th>Celular</th><th>Acciones</th></tr>
            </thead>
            <tbody>
              {ordenadas.map((r) => (
                <tr key={r.id}>
                  <td><b>{r.hora}</b></td>
                  <td>{r.nombre}</td>
                  <td>{r.personas}</td>
                  <td>{nombreMesa(r.mesaId)}</td>
                  <td>{r.telefono}</td>
                  <td className="acciones">
                    <button className="secondary small" onClick={() => abrirEditar(r)}>Editar</button>
                    <button className="danger" onClick={() => setPendiente(r)}>Cancelar</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {modal && (
        <ModalReservaManual key={modal.reserva?.id ?? "nueva"} reserva={modal.reserva} fecha={fecha} mesas={mesas}
          error={resultado && !resultado.ok && resultado.intent !== "cancelar" ? resultado.error : null}
          enviando={navigation.state === "submitting"} onClose={cerrarModal} />
      )}
      {pendiente && (
        <ConfirmDialog title="¿Cancelar esta reserva?" confirmLabel="Sí, cancelar" onConfirm={confirmarCancelar} onCancel={cerrarAviso}
          message={`${pendiente.nombre} · ${pendiente.hora}. La mesa quedará libre para otros clientes.`} />
      )}
      {aviso && <div className="toast" role="status">{aviso}</div>}
    </section>
  );
}
