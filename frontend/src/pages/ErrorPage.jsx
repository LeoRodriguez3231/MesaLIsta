import { Link, useRouteError, isRouteErrorResponse } from "react-router-dom";
export default function ErrorPage() {
  const error = useRouteError();
  const mensaje = isRouteErrorResponse(error)
    ? `${error.status} · ${typeof error.data === "string" ? error.data : error.statusText}`
    : error?.message || "Ocurrió un error inesperado.";
  return (
    <div className="auth-page">
      <section className="card auth-card center" role="alert">
        <h1>Algo salió mal</h1>
        <p className="muted">{mensaje}</p>
        <Link to="/" className="primary linkbtn">Volver al inicio</Link>
      </section>
    </div>
  );
}
