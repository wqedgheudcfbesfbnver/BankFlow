/* =========================
   BANKFLOW - ETAPA 9
   RUTE REST
========================= */

import { Router } from "express";
import { parseId, valideazaCont } from "../validation.js";

const router = Router();

/* =========================
   DATE STOCATE IN MEMORIE
========================= */

let conturi = [
  {
    id: 1,
    accountName: "Cont curent",
    active: true,
    accountType: "Current",
    category: "Personal",
    user: "Ana"
  },
  {
    id: 2,
    accountName: "Cont economii",
    active: true,
    accountType: "Savings",
    category: "Savings",
    user: "Ana"
  },
  {
    id: 3,
    accountName: "Depozit vacanta",
    active: false,
    accountType: "Deposit",
    category: "Savings",
    user: "Ana"
  },
  {
    id: 4,
    accountName: "Cont salariu",
    active: true,
    accountType: "Current",
    category: "Salary",
    user: "Ana"
  },
  {
    id: 5,
    accountName: "Depozit pentru masina",
    active: false,
    accountType: "Deposit",
    category: "Personal",
    user: "Ana"
  },
  {
    id: 6,
    accountName: "Cont test etapa 7",
    active: false,
    accountType: "Savings",
    category: "Personal",
    user: "Ana"
  }
];

let nextId = 7;

/* =========================
   CAUTARE CONT DUPA ID
========================= */

function gasesteIndex(req, res) {
  const id = parseId(req.params.id);

  if (!id) {
    res.status(400).json({
      error: "Id invalid"
    });
    return -1;
  }

  const index = conturi.findIndex(
    (cont) => cont.id === id
  );

  if (index === -1) {
    res.status(404).json({
      error: "Contul nu exista"
    });
  }

  return index;
}

/* =========================
   GET - TOATE CONTURILE
========================= */

router.get("/", (req, res) => {
  res.status(200).json(conturi);
});

/* =========================
   GET - UN SINGUR CONT
========================= */

router.get("/:id", (req, res) => {
  const index = gasesteIndex(req, res);

  if (index === -1) return;

  res.status(200).json(conturi[index]);
});

/* =========================
   POST - ADAUGARE CONT
========================= */

router.post("/", (req, res) => {
  const { erori, date } = valideazaCont(
    req.body ?? {}
  );

  if (erori.length > 0) {
    return res.status(400).json({
      error: erori.join("; ")
    });
  }

  const cont = {
    id: nextId++,
    ...date
  };

  conturi.push(cont);

  res.status(201).json(cont);
});

/* =========================
   PATCH - MODIFICARE CONT
========================= */

router.patch("/:id", (req, res) => {
  const index = gasesteIndex(req, res);

  if (index === -1) return;

  const { erori, date } = valideazaCont(
    req.body ?? {},
    { partial: true }
  );

  if (erori.length > 0) {
    return res.status(400).json({
      error: erori.join("; ")
    });
  }

  conturi[index] = {
    ...conturi[index],
    ...date
  };

  res.status(200).json(conturi[index]);
});

/* =========================
   DELETE - STERGERE CONT
========================= */

router.delete("/:id", (req, res) => {
  const index = gasesteIndex(req, res);

  if (index === -1) return;

  conturi.splice(index, 1);

  res.status(204).end();
});

export default router;