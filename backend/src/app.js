import path from "node:path";
import express from "express";
import cors from "cors";
import carsRoutes from "./routes/cars.routes.js";
import reservationsRoutes from "./routes/reservations.routes.js";

const app = express();

app.use(
  cors({
    origin: (process.env.CLIENT_URL || "http://localhost:5173").split(","),
  })
);
// 30 Mo: les 9 photos de l'inspection arrivent en base64 dans un seul envoi
app.use(express.json({ limit: "30mb" }));

// Photos enregistrées
app.use("/uploads", express.static(path.join(process.cwd(), "uploads")));

app.get("/", (_req, res) =>
  res.json({ name: "AutoTrust API", status: "ok", docs: ["/api/health", "/api/cars"] })
);
app.get("/api/health", (_req, res) => res.json({ status: "ok" }));
app.use("/api/cars", carsRoutes);
app.use("/api/reservations", reservationsRoutes);

// 404
app.use((_req, res) => res.status(404).json({ message: "Route introuvable" }));

// Erreurs
app.use((err, _req, res, _next) => {
  if (err.type === "entity.too.large") return res.status(413).json({ message: "Envoi trop volumineux." });
  if (err.type === "entity.parse.failed") return res.status(400).json({ message: "JSON invalide." });
  console.error(err);
  res.status(500).json({ message: "Erreur serveur" });
});

export default app;