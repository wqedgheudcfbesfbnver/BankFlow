import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";

import ContForm from "../components/ContForm.jsx";
import { deleteCont, fetchCategorii, fetchCont, updateCont } from "../api.js";
import { ETICHETE_TIP, TIPURI_INTERFATA } from "../constants.js";

import styles from "./ContDetaliuPage.module.css";

function formatData(data) {
  if (!data) return "Nespecificată";
  return new Intl.DateTimeFormat("ro-RO", {
    dateStyle: "medium",
    timeStyle: "short"
  }).format(new Date(data));
}

export default function ContDetaliuPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [cont, setCont] = useState(null);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [editare, setEditare] = useState(false);

  useEffect(() => {
    let ignore = false;
    Promise.all([fetchCont(id), fetchCategorii()])
      .then(([account, categoryList]) => {
        if (!ignore) {
          setCont(account);
          setCategories(categoryList);
          setError(null);
        }
      })
      .catch((err) => {
        if (!ignore) setError(err.message);
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });
    return () => { ignore = true; };
  }, [id]);

  if (loading) return <p className="info" data-testid="loading">Se încarcă detaliile contului...</p>;

  if (error || !cont) {
    return (
      <section className="panel">
        <p className="error" data-testid="error">Contul bancar nu a putut fi încărcat: {error || "Cont inexistent."}</p>
        <Link to="/" className={styles.back}>Înapoi la conturi</Link>
      </section>
    );
  }

  async function salveaza(date) {
    const actualizat = await updateCont(id, date);
    setCont(actualizat);
    setEditare(false);
  }

  async function sterge() {
    if (!window.confirm("Sigur vrei să ștergi acest cont?")) return;
    try {
      await deleteCont(id);
      navigate("/");
    } catch (err) {
      setError(err.message);
    }
  }

  const tip = TIPURI_INTERFATA[cont.accountType] ?? cont.tip ?? "necunoscut";
  const etichetaTip = ETICHETE_TIP[tip] ?? tip;

  return (
    <section className={`panel ${styles.detail}`} data-testid="detail">
      <Link to="/" className={styles.back}>Înapoi la conturi</Link>

      {editare ? (
        <>
          <h2 className={styles.title}>Editează contul</h2>
          <ContForm initialCont={cont} categories={categories} onSubmit={salveaza} submitLabel="Salvează" />
          <button type="button" className={styles.cancel} onClick={() => setEditare(false)}>Renunță</button>
        </>
      ) : (
        <>
          <h2 className={styles.title} data-testid="detail-title">{cont.accountName}</h2>
          <p className={styles.subtitle}>Informațiile contului bancar</p>
          <dl className={styles.fields}>
            <dt>Numele contului</dt><dd>{cont.accountName}</dd>
            <dt>Tipul contului</dt><dd><span className={`badge badge-${tip}`}>{etichetaTip}</span></dd>
            <dt>Stare</dt><dd className={cont.active ? styles.active : styles.inactive}>{cont.active ? "Activ" : "Inactiv"}</dd>
            <dt>Categorie</dt><dd>{cont.category ?? "Fără categorie"}</dd>
            <dt>Utilizator</dt><dd>{cont.user ?? "Nespecificat"}</dd>
            <dt>Creat la</dt><dd>{formatData(cont.created_at)}</dd>
            <dt>ID cont</dt><dd>{cont.id}</dd>
          </dl>
          <div className={styles.actions}>
            <button type="button" className="btn" onClick={() => setEditare(true)} data-testid="detail-edit">Editează</button>
            <button type="button" className="btn-danger" onClick={sterge} data-testid="detail-delete">Șterge</button>
          </div>
        </>
      )}
    </section>
  );
}
