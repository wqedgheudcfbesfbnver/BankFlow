import { Router } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import "dotenv/config";

import { pool } from "../db.js";
import { requireAuth } from "../middleware/auth.js";

const router = Router();
const JWT_SECRET = process.env.JWT_SECRET;
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || "2h";
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const LOGIN_ERROR = "Email sau parolă incorectă";

function utilizatorPublic(utilizator) {
  return { id: utilizator.id, name: utilizator.name, email: utilizator.email };
}

function valideazaDateInregistrare(body) {
  if (!body || typeof body !== "object" || Array.isArray(body)) return "Date invalide";
  if (Object.keys(body).some((cheie) => !["nume", "email", "parola"].includes(cheie))) return "Date invalide";
  const { nume, email, parola } = body;
  if (typeof nume !== "string" || nume.trim().length < 2 || nume.trim().length > 100) {
    return "Numele trebuie să aibă între 2 și 100 de caractere";
  }
  if (typeof email !== "string" || !EMAIL_REGEX.test(email.trim())) return "Email invalid";
  if (typeof parola !== "string" || parola.length < 8) return "Parola trebuie să aibă minimum 8 caractere";
  if (Buffer.byteLength(parola, "utf8") > 72) return "Parola depășește limita de 72 bytes";
  return null;
}

function emiteToken(utilizator) {
  return jwt.sign({ sub: String(utilizator.id) }, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN });
}

router.post("/register", async (req, res) => {
  const eroare = valideazaDateInregistrare(req.body);
  if (eroare) return res.status(400).json({ error: eroare });

  const nume = req.body.nume.trim();
  const email = req.body.email.trim().toLowerCase();
  const parolaHash = await bcrypt.hash(req.body.parola, 10);

  try {
    const [rezultat] = await pool.query(
      "INSERT INTO users (name, email, parola_hash) VALUES (?, ?, ?)",
      [nume, email, parolaHash]
    );
    const utilizator = { id: rezultat.insertId, name: nume, email };
    res.status(201).json({ user: utilizatorPublic(utilizator), token: emiteToken(utilizator) });
  } catch (eroareDb) {
    if (eroareDb.code === "ER_DUP_ENTRY") return res.status(409).json({ error: "Emailul este deja utilizat" });
    throw eroareDb;
  }
});

router.post("/login", async (req, res) => {
  const email = typeof req.body?.email === "string" ? req.body.email.trim().toLowerCase() : "";
  const parola = req.body?.parola;
  if (!email || typeof parola !== "string") return res.status(401).json({ error: LOGIN_ERROR });

  const [randuri] = await pool.query(
    "SELECT id, name, email, parola_hash FROM users WHERE email = ?", [email]
  );
  const utilizator = randuri[0];
  const parolaCorecta = utilizator ? await bcrypt.compare(parola, utilizator.parola_hash) : false;
  if (!utilizator || !parolaCorecta) return res.status(401).json({ error: LOGIN_ERROR });

  res.json({ user: utilizatorPublic(utilizator), token: emiteToken(utilizator) });
});

router.get("/me", requireAuth, async (req, res) => {
  const [randuri] = await pool.query("SELECT id, name, email FROM users WHERE id = ?", [req.user.id]);
  if (!randuri[0]) return res.status(401).json({ error: "Sesiune invalida" });
  res.json({ user: utilizatorPublic(randuri[0]) });
});

export default router;
