import { Link } from "react-router-dom";
export default function NotFound() {
  return (
    <div className="auth-page">
      <section className="card auth-card center">
        <h1>404</h1>
        <p>La página que buscas no existe.</p>
        <Link to="/" className="primary linkbtn">Volver al inicio</Link>
      </section>
    </div>
  );
}
