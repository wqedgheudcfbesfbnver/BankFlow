import { useEffect, useMemo, useState } from "react";

import ContList from "../components/ContList.jsx";
import ContForm from "../components/ContForm.jsx";
import { createCont, deleteCont, fetchCategorii, fetchConturi, updateCont } from "../api.js";
import { TIPURI_INTERFATA } from "../constants.js";

import styles from "./ConturiPage.module.css";

function adapteazaCont(cont) {
  return {
    ...cont,
    nume: cont.accountName ?? cont.nume,
    activ: cont.active ?? cont.activ ?? false,
    tip: TIPURI_INTERFATA[cont.accountType] ?? cont.tip
  };
}

export default function ConturiPage() {
  const [conturi, setConturi] = useState([]);
  const [categories, setCategories] = useState([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [sort, setSort] = useState("id");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let ignore = false;
    Promise.all([fetchConturi(), fetchCategorii()])
      .then(([accounts, categoryList]) => {
        if (!ignore) {
          setConturi(accounts.map(adapteazaCont));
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
  }, []);

  async function handleAdd(data) {
    const creat = await createCont(data);
    setConturi((prev) => [...prev, adapteazaCont(creat)]);
    setError(null);
  }

  async function handleToggle(id) {
    const cont = conturi.find((item) => item.id === id);
    if (!cont) return;
    try {
      const actualizat = await updateCont(id, { active: !cont.activ });
      setConturi((prev) => prev.map((item) => item.id === id ? adapteazaCont(actualizat) : item));
      setError(null);
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleDelete(id) {
    if (!window.confirm("Sigur vrei să ștergi acest cont?")) return;
    try {
      await deleteCont(id);
      setConturi((prev) => prev.filter((item) => item.id !== id));
      setError(null);
    } catch (err) {
      setError(err.message);
    }
  }

  const conturiAfisate = useMemo(() => {
    const filtrate = conturi.filter((cont) => {
      const cautare = cont.nume.toLowerCase().includes(search.toLowerCase());
      const stare = filter === "all" || (filter === "active" ? cont.activ : !cont.activ);
      return cautare && stare;
    });
    return filtrate.sort((a, b) => sort === "name"
      ? a.nume.localeCompare(b.nume)
      : a.id - b.id);
  }, [conturi, search, filter, sort]);

  const active = conturi.filter((cont) => cont.activ).length;

  return (
    <div className={styles.grid}>
      <section className="panel">
        <h2>Adaugă cont bancar</h2>
        <ContForm onAdd={handleAdd} categories={categories} />
      </section>

      <section className="panel">
        <h2>Conturile mele</h2>
        <p className={styles.summary}>{conturi.length} conturi bancare, dintre care {active} active</p>

        <div className={styles.controls}>
          <label htmlFor="search-account">Caută<input id="search-account" value={search} onChange={(event) => setSearch(event.target.value)} /></label>
          <label htmlFor="filter-account">Filtru<select id="filter-account" value={filter} onChange={(event) => setFilter(event.target.value)}><option value="all">Toate</option><option value="active">Active</option><option value="inactive">Inactive</option></select></label>
          <label htmlFor="sort-account">Sortare<select id="sort-account" value={sort} onChange={(event) => setSort(event.target.value)}><option value="id">ID</option><option value="name">Nume</option></select></label>
        </div>

        {loading && <p className="info" data-testid="loading">Se încarcă conturile bancare...</p>}
        {error && <p className="error" role="alert" data-testid="error">Eroare: {error}</p>}
        {!loading && <ContList conturi={conturiAfisate} onToggle={handleToggle} onDelete={handleDelete} />}
      </section>
    </div>
  );
}
