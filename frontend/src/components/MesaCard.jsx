import { memo } from "react";

function MesaCard({ mesa, onEditar, onEliminar }) {
  return (
    <article className="mesa-card">
      <div className="mesa-icono" aria-hidden="true">{mesa.capacidad}</div>
      <h3>{mesa.nombre}</h3>
      <p className="muted">Capacidad: {mesa.capacidad} personas</p>
      <div className="acciones">
        <button className="secondary small" onClick={() => onEditar(mesa)}>Editar</button>
        <button className="danger" onClick={() => onEliminar(mesa)}>Eliminar</button>
      </div>
    </article>
  );
}
export default memo(MesaCard);
