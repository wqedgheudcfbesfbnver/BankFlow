import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import { useAuth } from "../auth/useAuth.js";
import styles from "./AuthForm.module.css";

export default function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [values, setValues] = useState({ nume: "", email: "", parola: "", confirmare: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  function update(camp, valoare) {
    setValues((prev) => ({ ...prev, [camp]: valoare }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (values.parola !== values.confirmare) {
      setError("Parolele nu coincid");
      return;
    }
    setError("");
    setLoading(true);
    try {
      await register({ nume: values.nume, email: values.email, parola: values.parola });
      navigate("/", { replace: true });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className={`panel ${styles.page}`}>
      <h2>Creează cont</h2>
      <form className={styles.form} onSubmit={handleSubmit} noValidate>
        <label htmlFor="register-name">Nume<input id="register-name" value={values.nume} onChange={(event) => update("nume", event.target.value)} /></label>
        <label htmlFor="register-email">Email<input id="register-email" type="email" value={values.email} onChange={(event) => update("email", event.target.value)} /></label>
        <label htmlFor="register-password">Parolă<input id="register-password" type="password" value={values.parola} onChange={(event) => update("parola", event.target.value)} /></label>
        <label htmlFor="register-confirm">Confirmă parola<input id="register-confirm" type="password" value={values.confirmare} onChange={(event) => update("confirmare", event.target.value)} /></label>
        {error && <p className="error" role="alert">{error}</p>}
        <button className={`btn ${styles.submit}`} type="submit" disabled={loading}>{loading ? "Se creează..." : "Creează cont"}</button>
      </form>
      <p>Ai deja cont? <Link className={styles.link} to="/login">Intră în cont</Link></p>
    </section>
  );
}
