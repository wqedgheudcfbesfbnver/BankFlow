import mysql from "mysql2/promise";
import "dotenv/config";

export const pool = mysql.createPool({
  host: process.env.DB_HOST || "127.0.0.1",
  port: Number(process.env.DB_PORT || 3310),
  database: process.env.DB_NAME || "bankflow",
  user: process.env.DB_USER || "bankflow_app",
  password: process.env.DB_PASSWORD
});

export async function verificaConexiunea() {
  const conexiune = await pool.getConnection();

  try {
    await conexiune.query("SELECT 1");
  } finally {
    conexiune.release();
  }
}

export async function inTranzactie(operatie) {
  const conexiune = await pool.getConnection();

  try {
    await conexiune.beginTransaction();
    const rezultat = await operatie(conexiune);
    await conexiune.commit();
    return rezultat;
  } catch (eroare) {
    await conexiune.rollback();
    throw eroare;
  } finally {
    conexiune.release();
  }
}
