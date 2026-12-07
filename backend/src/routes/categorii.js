import { Router } from "express";
import { pool } from "../db.js";

const router = Router();

router.get("/", async (req, res) => {
  const [categorii] = await pool.query(
    "SELECT id, name FROM categorii ORDER BY id"
  );
  res.json(categorii);
});

export default router;
