import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";

import { useAuth } from "../auth/useAuth.js";
import styles from "./AuthForm.module.css";

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [email, setEmail] = useState("");
  const [parola, setParola] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setLoading(true);
    try {
      await login({ email, parola });
      navigate(location.state?.from?.pathname || "/", { replace: true });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className={`panel ${styles.page}`}>
      <h2>Intră în cont</h2>
      <form className={styles.form} onSubmit={handleSubmit} noValidate>
        <label htmlFor="login-email">Email<input id="login-email" type="email" value={email} onChange={(event) => setEmail(event.target.value)} data-testid="login-email" /></label>
        <label htmlFor="login-password">Parolă<input id="login-password" type="password" value={parola} onChange={(event) => setParola(event.target.value)} data-testid="login-password" /></label>
        {error && <p className="error" role="alert" data-testid="login-error">{error}</p>}
        <button className={`btn ${styles.submit}`} type="submit" disabled={loading} data-testid="login-submit">{loading ? "Se verifică..." : "Intră în cont"}</button>
      </form>
      <p className={styles.demo}>Demo: ana@bankflow.local / parola123</p>
      <p>Nu ai cont? <Link className={styles.link} to="/register">Creează cont</Link></p>
    </section>
  );
}
