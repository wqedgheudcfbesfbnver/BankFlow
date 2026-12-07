/* =========================
   BANKFLOW - ETAPA 9
   CONFIGURARE EXPRESS
========================= */

import express from "express";
import cors from "cors";
import conturiRouter from "./routes/conturi.js";
import categoriiRouter from "./routes/categorii.js";

const app = express();

/* =========================
   CONFIGURARE CORS
========================= */

app.use(cors({
  origin: process.env.CORS_ORIGIN || "http://localhost:5173"
}));

/* =========================
   MIDDLEWARE JSON
========================= */

app.use(express.json());

/* =========================
   VERIFICARE SERVER
========================= */

app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

/* =========================
   RUTE BANKFLOW
========================= */

app.use("/conturi", conturiRouter);
app.use("/categorii", categoriiRouter);

/* =========================
   EROARE 404
========================= */

app.use((req, res) => {
  res.status(404).json({
    error: "Ruta nu exista"
  });
});

/* =========================
   TRATAREA ERORILOR
========================= */

app.use((err, req, res, next) => {
  console.error(err);

  const status = err.status || 500;

  res.status(status).json({
    error: status === 500
      ? "Eroare interna"
      : err.message
  });
});

export default app;
