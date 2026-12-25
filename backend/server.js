import "dotenv/config";
import app from "./src/app.js";
import { connectDB } from "./src/config/db.js";

const PORT = process.env.PORT || 5000;

connectDB()
  .then(() => {
    app.listen(PORT, () => console.log(`API prête sur http://localhost:${PORT}`));
  })
  .catch((err) => {
    console.error("Échec de connexion MongoDB:", err.message);
    process.exit(1);
  });