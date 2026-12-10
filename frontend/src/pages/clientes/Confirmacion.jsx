import { Link, useLoaderData } from "react-router-dom";
export default function Confirmacion() {
  const { reserva, mesa } = useLoaderData();
  return (
    <section className="card center">
      <div className="check" aria-hidden="true">✓</div>
      <h2>Reserva confirmada</h2>
      <p className="muted">Te esperamos. Guarda este resumen.</p>
      <dl className="resumen-lista">
        <dt>Nombre</dt><dd>{reserva.nombre}</dd>
        <dt>Fecha</dt><dd>{reserva.fecha}</dd>
        <dt>Hora</dt><dd>{reserva.hora}</dd>
        <dt>Mesa</dt><dd>{mesa ? `${mesa.nombre} · ${mesa.capacidad} pers.` : `Mesa ${reserva.mesaId}`}</dd>
        <dt>Personas</dt><dd>{reserva.personas}</dd>
      </dl>
      <Link to="/" className="primary linkbtn">Hacer otra reserva</Link>
    </section>
  );
}
