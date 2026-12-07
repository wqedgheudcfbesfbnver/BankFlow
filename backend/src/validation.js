/* =========================
   BANKFLOW - ETAPA 9
   VALIDARE BACKEND
========================= */

export const TIPURI_CONT = [
  "Current",
  "Savings",
  "Deposit"
];

export const CATEGORII = [
  "Personal",
  "Salary",
  "Savings"
];

const NUME_MAX = 100;

export function valideazaCont(body, { partial = false } = {}) {
  const erori = [];
  const date = {};

  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return {
      erori: ["Date invalide"],
      date
    };
  }

  /* VALIDARE NUME CONT */

  if (!partial || body.accountName !== undefined) {
    if (
      typeof body.accountName !== "string" ||
      body.accountName.trim() === ""
    ) {
      erori.push("Numele contului este obligatoriu");
    } else if (body.accountName.trim().length > NUME_MAX) {
      erori.push("Numele poate avea maximum 100 de caractere");
    } else {
      date.accountName = body.accountName.trim();
    }
  }

  /* VALIDARE TIP CONT */

  if (!partial || body.accountType !== undefined) {
    const tip = body.accountType ?? "Current";

    if (!TIPURI_CONT.includes(tip)) {
      erori.push("Tipul contului este invalid");
    } else {
      date.accountType = tip;
    }
  }

  /* VALIDARE STARE CONT */

  if (body.active !== undefined) {
    if (typeof body.active !== "boolean") {
      erori.push("Active trebuie sa fie true sau false");
    } else {
      date.active = body.active;
    }
  } else if (!partial) {
    date.active = false;
  }

  /* VALIDARE CATEGORIE */

  if (!partial || body.category !== undefined) {
    const categorie = body.category === undefined ? "Personal" : body.category;

    if (categorie !== null && !CATEGORII.includes(categorie)) {
      erori.push("Categoria contului este invalida");
    } else {
      date.category = categorie;
    }
  }

  /* VALIDARE PROPRIETAR */

  if (!partial || body.user !== undefined) {
    const user = body.user ?? "Ana";

    if (typeof user !== "string" || user.trim() === "") {
      erori.push("Proprietarul contului este invalid");
    } else {
      date.user = user.trim();
    }
  }

  return { erori, date };
}

/* =========================
   VALIDARE ID
========================= */

export function parseId(value) {
  const id = Number(value);

  return Number.isSafeInteger(id) && id > 0
    ? id
    : null;
}