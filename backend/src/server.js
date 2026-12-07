import app from "./app.js";
import "dotenv/config";
import { verificaConexiunea, pool } from "./db.js";

const PORT = Number(process.env.PORT) || 3001;

verificaConexiunea()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`BankFlow API pornit pe http://localhost:${PORT}`);
    });
  })
  .catch((eroare) => {
    console.error("Conexiunea la MariaDB a esuat.", eroare.message);
    pool.end();
    process.exitCode = 1;
  });
