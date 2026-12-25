import express from "express";
import cors from "cors";
import carsRoutes from "./routes/cars.routes.js";

const app = express();

app.use(
  cors({
    origin: (process.env.CLIENT_URL || "http://localhost:5173").split(","),
  })
);
app.use(express.json({ limit: "1mb" }));

app.get("/api/health", (_req, res) => res.json({ status: "ok" }));
app.use("/api/cars", carsRoutes);

// 404
app.use((_req, res) => res.status(404).json({ message: "Route introuvable" }));

// Erreurs
app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(500).json({ message: "Erreur serveur" });
});

export default app;