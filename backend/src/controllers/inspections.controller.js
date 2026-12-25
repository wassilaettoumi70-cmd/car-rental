import fs from "node:fs/promises";
import path from "node:path";
import mongoose from "mongoose";
import Reservation from "../models/Reservation.js";
import Inspection from "../models/Inspection.js";

// Les 9 zones attendues (liste blanche: protège contre les noms de fichiers dangereux)
const ZONES = [
  "front",
  "front-left",
  "left",
  "rear-left",
  "rear",
  "rear-right",
  "right",
  "front-right",
  "dashboard",
];
const MAX_PHOTO_BYTES = 4 * 1024 * 1024; // 4 Mo par photo
export const UPLOAD_DIR = path.join(process.cwd(), "uploads");

export async function saveInspection(req, res, next) {
  try {
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) return res.status(404).json({ message: "Réservation introuvable." });

    const reservation = await Reservation.findById(id);
    if (!reservation) return res.status(404).json({ message: "Réservation introuvable." });

    const { type, photos } = req.body || {};
    if (!["depart", "retour"].includes(type)) {
      return res.status(400).json({ message: "Type d'inspection invalide (depart ou retour)." });
    }
    if (!Array.isArray(photos)) {
      return res.status(400).json({ message: "Liste de photos manquante." });
    }
    if (type === "retour") {
      const depart = await Inspection.findOne({ reservation: id, type: "depart" });
      if (!depart) return res.status(409).json({ message: "Faites d'abord l'inspection de départ." });
    }

    // Vérifier toutes les photos AVANT d'écrire quoi que ce soit
    const decoded = [];
    for (const zoneId of ZONES) {
      const p = photos.find((x) => x?.zoneId === zoneId);
      const m = /^data:image\/(jpeg|png|webp);base64,([A-Za-z0-9+/=]+)$/.exec(p?.dataUrl || "");
      if (!m) return res.status(400).json({ message: `Photo manquante ou invalide: ${zoneId}.` });

      const buffer = Buffer.from(m[2], "base64");
      if (buffer.length > MAX_PHOTO_BYTES) {
        return res.status(413).json({ message: `Photo trop lourde: ${zoneId} (max 4 Mo).` });
      }
      decoded.push({
        zoneId,
        label: String(p.label || zoneId).slice(0, 60),
        buffer,
        ext: m[1] === "jpeg" ? "jpg" : m[1],
      });
    }

    const dir = path.join(UPLOAD_DIR, id, type);
    await fs.rm(dir, { recursive: true, force: true }); // remplace une inspection précédente
    await fs.mkdir(dir, { recursive: true });

    const saved = [];
    for (const d of decoded) {
      const file = `${d.zoneId}.${d.ext}`;
      await fs.writeFile(path.join(dir, file), d.buffer);
      saved.push({ zoneId: d.zoneId, label: d.label, url: `/uploads/${id}/${type}/${file}` });
    }

    const inspection = await Inspection.findOneAndUpdate(
      { reservation: id, type },
      { reservation: id, type, photos: saved, aiStatus: "pending", damages: [], takenAt: new Date() },
      { upsert: true, new: true, setDefaultsOnInsert: true }
    );

    res.status(201).json(inspection);
  } catch (err) {
    next(err);
  }
}

export async function listInspections(req, res, next) {
  try {
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) return res.status(404).json({ message: "Réservation introuvable." });
    res.json(await Inspection.find({ reservation: id }));
  } catch (err) {
    next(err);
  }
}