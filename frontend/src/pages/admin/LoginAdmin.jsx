import { Form, Link, useActionData, useNavigation } from "react-router-dom";
export default function LoginAdmin() {
  const actionData = useActionData();
  const navigation = useNavigation();
  const enviando = navigation.state === "submitting";
  return (
    <div className="auth-page">
      <section className="card auth-card">
        <h1>MesaLista · Administrador</h1>
        <Form method="post" className="form" noValidate>
          <label>Usuario<input name="usuario" autoComplete="username" /></label>
          <label>Contraseña<input name="password" type="password" autoComplete="current-password" /></label>
          {actionData?.error && <p className="error" role="alert">{actionData.error}</p>}
          <button className="primary" type="submit" disabled={enviando}>{enviando ? "Entrando…" : "Entrar"}</button>
        </Form>
        <Link to="/" className="muted">← Volver a la vista de cliente</Link>
      </section>
    </div>
  );
}
