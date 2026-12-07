import jwt from "jsonwebtoken";
import "dotenv/config";

const JWT_SECRET = process.env.JWT_SECRET;

export function requireAuth(req, res, next) {
  const header = req.get("Authorization") ?? "";
  const [schema, token] = header.split(" ");

  if (schema !== "Bearer" || !token) {
    return res.status(401).json({ error: "Autentificare necesara" });
  }

  try {
    const payload = jwt.verify(token, JWT_SECRET);
    const id = Number(payload.sub);

    if (!Number.isSafeInteger(id) || id < 1) throw new Error("Subiect JWT invalid");
    req.user = { id };
    return next();
  } catch {
    return res.status(401).json({ error: "Token invalid sau expirat" });
  }
}
