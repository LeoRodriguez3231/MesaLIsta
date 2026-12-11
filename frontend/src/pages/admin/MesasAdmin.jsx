import { useState, useMemo, useCallback, useEffect } from "react";
import { useLoaderData, useActionData, useSubmit, useNavigation } from "react-router-dom";
import ConfirmDialog from "../../components/ConfirmDialog";
import ModalMesa from "../../components/ModalMesa";
import MesaCard from "../../components/MesaCard";

/** Administrador · Mesas (CRUD): crear, ver, editar y eliminar */
export default function MesasAdmin() {
  const { mesas } = useLoaderData();
  const resultado = useActionData();
  const navigation = useNavigation();
  const submit = useSubmit();
  const [modal, setModal] = useState(null); // null | { mesa?: objeto }
  const [pendiente, setPendiente] = useState(null);
  const [aviso, setAviso] = useState("");

  const capacidadTotal = useMemo(() => mesas.reduce((s, m) => s + m.capacidad, 0), [mesas]);
  const abrirNueva = useCallback(() => setModal({}), []);
  const abrirEditar = useCallback((mesa) => setModal({ mesa }), []);
  const cerrarModal = useCallback(() => setModal(null), []);
  const pedirEliminar = useCallback((mesa) => setPendiente(mesa), []);
  const cerrarConfirmacion = useCallback(() => setPendiente(null), []);
  const confirmarEliminar = useCallback(() => {
    submit({ intent: "eliminar", id: pendiente.id }, { method: "post" });
    setPendiente(null);
  }, [submit, pendiente]);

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
        <h2>Mesas</h2>
        <button className="primary nuevo" onClick={abrirNueva}>+ Nueva mesa</button>
      </div>
      <div className="kpis">
        <div><b>{mesas.length}</b><span>Mesas</span></div>
        <div><b>{capacidadTotal}</b><span>Capacidad total</span></div>
        <div><b>{mesas.length ? Math.max(...mesas.map((m) => m.capacidad)) : 0}</b><span>Mesa más grande</span></div>
      </div>
      {resultado && !resultado.ok && resultado.intent === "eliminar" && (
        <p className="error" role="alert">{resultado.error}</p>
      )}
      {mesas.length === 0 ? (
        <p className="muted">No hay mesas. Crea la primera con «Nueva mesa».</p>
      ) : (
        <div className="mesa-grid">
          {mesas.map((m) => <MesaCard key={m.id} mesa={m} onEditar={abrirEditar} onEliminar={pedirEliminar} />)}
        </div>
      )}
      {modal && (
        <ModalMesa key={modal.mesa?.id ?? "nueva"} mesa={modal.mesa}
          error={resultado && !resultado.ok && resultado.intent !== "eliminar" ? resultado.error : null}
          enviando={navigation.state === "submitting"} onClose={cerrarModal} />
      )}
      {pendiente && (
        <ConfirmDialog title="¿Eliminar esta mesa?" confirmLabel="Sí, eliminar" onConfirm={confirmarEliminar} onCancel={cerrarConfirmacion}
          message={`${pendiente.nombre} (${pendiente.capacidad} personas). Solo se puede eliminar si no tiene reservas.`} />
      )}
      {aviso && <div className="toast" role="status">{aviso}</div>}
    </section>
  );
}
