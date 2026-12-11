import { useEffect } from "react";
import { Form } from "react-router-dom";

/** Ventana para crear o editar una mesa */
export default function ModalMesa({ mesa, error, enviando, onClose }) {
  const editar = Boolean(mesa);
  useEffect(() => {
    const h = (e) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", h);
    return () => document.removeEventListener("keydown", h);
  }, [onClose]);
  return (
    <div className="overlay" onClick={onClose}>
      <div className="dialog modal-form" role="dialog" aria-modal="true" aria-labelledby="mm-titulo" onClick={(e) => e.stopPropagation()}>
        <h3 id="mm-titulo">{editar ? "Editar mesa" : "Nueva mesa"}</h3>
        <Form method="post" className="form" noValidate>
          <input type="hidden" name="intent" value={editar ? "editar" : "crear"} />
          {editar && <input type="hidden" name="id" value={mesa.id} />}
          <label>Nombre<input name="nombre" defaultValue={mesa?.nombre ?? ""} autoFocus /></label>
          <label>Capacidad (personas)<input type="number" name="capacidad" min="1" max="20" defaultValue={mesa?.capacidad ?? 4} /></label>
          {error && <p className="error" role="alert">{error}</p>}
          <div className="modal-acciones">
            <button type="button" className="secondary" onClick={onClose}>Volver</button>
            <button className="primary" type="submit" disabled={enviando}>
              {enviando ? "Guardando…" : editar ? "Guardar cambios" : "Crear mesa"}
            </button>
          </div>
        </Form>
      </div>
    </div>
  );
}
