import { Router } from "express";
import { inTranzactie, pool } from "../db.js";
import { parseId, valideazaCont } from "../validation.js";

const router = Router();

const SELECT_CONT = `
  SELECT c.id, c.user_id, c.categorie_id, c.accountName,
         c.active, c.accountType, c.created_at,
         cat.name AS category, u.name AS user
  FROM conturi AS c
  JOIN users AS u ON u.id = c.user_id
  LEFT JOIN categorii AS cat ON cat.id = c.categorie_id
`;

function serializeazaCont(cont) {
  return { ...cont, active: Boolean(cont.active) };
}

async function citesteCont(executor, id, userId) {
  const [randuri] = await executor.query(
    `${SELECT_CONT} WHERE c.id = ? AND c.user_id = ?`,
    [id, userId]
  );

  return randuri[0] ? serializeazaCont(randuri[0]) : null;
}

async function gasesteCategorie(conexiune, category) {
  if (category === null) return null;

  const [randuri] = await conexiune.query(
    "SELECT id FROM categorii WHERE name = ?",
    [category]
  );

  if (!randuri[0]) {
    throw Object.assign(
      new Error("Categoria contului este invalida"),
      { status: 400 }
    );
  }

  return randuri[0].id;
}

router.param("id", (req, res, next, value) => {
  const id = parseId(value);
  if (!id) return res.status(400).json({ error: "Id invalid" });

  req.contId = id;
  next();
});

router.get("/", async (req, res) => {
  const [randuri] = await pool.query(
    `${SELECT_CONT} WHERE c.user_id = ? ORDER BY c.id`,
    [req.user.id]
  );

  res.json(randuri.map(serializeazaCont));
});

router.get("/:id", async (req, res) => {
  const cont = await citesteCont(pool, req.contId, req.user.id);
  if (!cont) return res.status(404).json({ error: "Contul nu exista" });

  res.json(cont);
});

router.post("/", async (req, res) => {
  const { erori, date } = valideazaCont(req.body ?? {});
  if (erori.length) return res.status(400).json({ error: erori.join("; ") });

  const cont = await inTranzactie(async (conexiune) => {
    const categorieId = await gasesteCategorie(conexiune, date.category);
    const [rezultat] = await conexiune.query(
      `INSERT INTO conturi
       (user_id, categorie_id, accountName, active, accountType)
       VALUES (?, ?, ?, ?, ?)`,
      [req.user.id, categorieId, date.accountName, date.active, date.accountType]
    );

    return citesteCont(conexiune, rezultat.insertId, req.user.id);
  });

  res.status(201).json(cont);
});

router.patch("/:id", async (req, res) => {
  const cont = await inTranzactie(async (conexiune) => {
    const [randuri] = await conexiune.query(
      `SELECT id, categorie_id, accountName, active, accountType
       FROM conturi WHERE id = ? AND user_id = ? FOR UPDATE`,
      [req.contId, req.user.id]
    );
    const existent = randuri[0];

    if (!existent) return null;

    const { erori, date } = valideazaCont(req.body ?? {}, { partial: true });
    if (erori.length) {
      throw Object.assign(new Error(erori.join("; ")), { status: 400 });
    }

    const categorieId = date.category === undefined
      ? existent.categorie_id
      : await gasesteCategorie(conexiune, date.category);
    const coloanePermise = [
      "categorie_id", "accountName", "active", "accountType"
    ];
    const valori = {
      categorie_id: categorieId,
      accountName: date.accountName ?? existent.accountName,
      active: date.active ?? existent.active,
      accountType: date.accountType ?? existent.accountType
    };

    await conexiune.query(
      `UPDATE conturi SET ${coloanePermise.map((coloana) => `${coloana} = ?`).join(", ")}
       WHERE id = ? AND user_id = ?`,
      [...coloanePermise.map((coloana) => valori[coloana]), req.contId, req.user.id]
    );

    return citesteCont(conexiune, req.contId, req.user.id);
  });

  if (!cont) return res.status(404).json({ error: "Contul nu exista" });
  res.json(cont);
});

router.delete("/:id", async (req, res) => {
  const [rezultat] = await pool.query(
    "DELETE FROM conturi WHERE id = ? AND user_id = ?",
    [req.contId, req.user.id]
  );

  if (!rezultat.affectedRows) {
    return res.status(404).json({ error: "Contul nu exista" });
  }

  res.status(204).end();
});

export default router;
