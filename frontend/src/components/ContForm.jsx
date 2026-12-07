import { useRef, useState } from "react";

import { TIPURI_CONT } from "../constants.js";

import styles from "./ContForm.module.css";

const NUME_MAX = 100;

function valoriInitiale(cont, categories) {
  return {
    accountName: cont?.accountName ?? cont?.nume ?? "",
    accountType: cont?.accountType ?? "Current",
    active: cont?.active ?? cont?.activ ?? true,
    category: cont?.category === undefined
      ? (categories[0]?.name ?? "Personal")
      : cont.category
  };
}

export default function ContForm({
  onAdd,
  onSubmit,
  initialCont = null,
  categories = [],
  submitLabel
}) {
  const [values, setValues] = useState(() => valoriInitiale(initialCont, categories));
  const [eroare, setEroare] = useState("");
  const [trimite, setTrimite] = useState(false);
  const trimitereInCurs = useRef(false);
  const editare = Boolean(initialCont);

  function actualizeaza(camp, valoare) {
    setValues((prev) => ({ ...prev, [camp]: valoare }));
    setEroare("");
  }

  function valideaza() {
    if (values.accountName.trim() === "") return "Numele contului este obligatoriu.";
    if (values.accountName.trim().length > NUME_MAX) {
      return `Numele poate avea maximum ${NUME_MAX} de caractere.`;
    }
    if (!TIPURI_CONT.some((tip) => tip.value === values.accountType)) {
      return "Selectează un tip de cont valid.";
    }
    return "";
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (trimitereInCurs.current) return;

    const mesaj = valideaza();
    if (mesaj) {
      setEroare(mesaj);
      return;
    }

    setTrimite(true);
    trimitereInCurs.current = true;

    try {
      const salvare = onSubmit ?? onAdd;
      await salvare({
        accountName: values.accountName.trim(),
        accountType: values.accountType,
        active: values.active,
        category: values.category === "" ? null : values.category
      });

      if (!editare) {
        setValues(valoriInitiale(null, categories));
      }
      setEroare("");
    } catch (err) {
      setEroare(err.message);
    } finally {
      setTrimite(false);
      trimitereInCurs.current = false;
    }
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate data-testid="form">
      <label htmlFor="account-name">
        Numele contului
        <input
          id="account-name"
          type="text"
          value={values.accountName}
          onChange={(event) => actualizeaza("accountName", event.target.value)}
          placeholder="Ex: Cont salariu"
          maxLength={NUME_MAX}
          aria-invalid={Boolean(eroare)}
          data-testid="form-title"
        />
      </label>

      <label htmlFor="account-type">
        Tipul contului
        <select
          id="account-type"
          value={values.accountType}
          onChange={(event) => actualizeaza("accountType", event.target.value)}
          data-testid="form-accountType"
        >
          {TIPURI_CONT.map((tip) => (
            <option key={tip.value} value={tip.value}>{tip.label}</option>
          ))}
        </select>
      </label>

      <label htmlFor="account-category">
        Categoria
        <select
          id="account-category"
          value={values.category ?? ""}
          onChange={(event) => actualizeaza("category", event.target.value)}
          data-testid="form-category"
        >
          <option value="">Fără categorie</option>
          {categories.map((category) => (
            <option key={category.id} value={category.name}>{category.name}</option>
          ))}
        </select>
      </label>

      <label htmlFor="account-active" className={styles.checkboxLabel}>
        <input
          id="account-active"
          type="checkbox"
          checked={Boolean(values.active)}
          onChange={(event) => actualizeaza("active", event.target.checked)}
          data-testid="form-active"
        />
        Cont activ
      </label>

      {eroare && <p className="error" role="alert" data-testid="form-error">{eroare}</p>}

      <button type="submit" className={`btn ${styles.submit}`} disabled={trimite} data-testid="form-submit">
        {trimite ? "Se salvează..." : (submitLabel ?? (editare ? "Salvează" : "Adaugă cont"))}
      </button>
    </form>
  );
}
