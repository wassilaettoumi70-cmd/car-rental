import crypto from "node:crypto";
import mongoose from "mongoose";
import Car from "../models/Car.js";
import Reservation from "../models/Reservation.js";
import Inspection from "../models/Inspection.js";

const phoneOk = (v) => /^(\+212|0)[5-7]\d{8}$/.test(String(v || "").replace(/[\s.-]/g, ""));
const emailOk = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(v || ""));
const cinOk = (v) => /^[A-Za-z]{1,2}\d{5,6}$/.test(String(v || "").replace(/\s/g, ""));
const toDate = (s) => (/^\d{4}-\d{2}-\d{2}$/.test(String(s)) ? new Date(`${s}T00:00:00.000Z`) : null);
const iso = (d) => d.toISOString().slice(0, 10);

const serialize = (r) => ({
  id: String(r._id),
  reference: r.reference,
  carId: r.carSlug,
  client: r.client,
  pickupDate: iso(r.pickupDate),
  returnDate: iso(r.returnDate),
  days: r.days,
  pricePerDay: r.pricePerDay,
  total: r.total,
  status: r.status,
});

export async function createReservation(req, res, next) {
  try {
    const { carId, client = {}, pickupDate, returnDate } = req.body || {};
    const errors = {};

    if (String(client.fullName || "").trim().length < 3) errors.fullName = "Nom complet invalide.";
    if (!cinOk(client.cin)) errors.cin = "CIN invalide (ex: AB123456).";
    if (String(client.licence || "").trim().length < 5) errors.licence = "Numéro de permis invalide.";
    if (!phoneOk(client.phone)) errors.phone = "Téléphone invalide.";
    if (!phoneOk(client.whatsapp)) errors.whatsapp = "Numéro WhatsApp invalide.";
    if (!emailOk(client.email)) errors.email = "Email invalide.";

    const start = toDate(pickupDate);
    const end = toDate(returnDate);
    const today = new Date();
    today.setUTCHours(0, 0, 0, 0);
    if (!start) errors.pickupDate = "Date de départ invalide.";
    else if (start < today) errors.pickupDate = "La date de départ est déjà passée.";
    if (!end) errors.returnDate = "Date de retour invalide.";
    else if (start && end <= start) errors.returnDate = "Le retour doit être après le départ.";

    if (Object.keys(errors).length) {
      return res.status(400).json({ message: "Données invalides.", errors });
    }

    const car = await Car.findOne({ slug: carId });
    if (!car) return res.status(404).json({ message: "Voiture introuvable." });
    if (!car.rental?.available) return res.status(409).json({ message: "Cette voiture n'est pas disponible." });

    // Chevauchement avec une autre réservation active
    const clash = await Reservation.findOne({
      car: car._id,
      status: { $ne: "cancelled" },
      pickupDate: { $lt: end },
      returnDate: { $gt: start },
    });
    if (clash) {
      return res.status(409).json({ message: "Cette voiture est déjà réservée sur ces dates." });
    }

    const days = Math.round((end - start) / 86400000);
    const stamp = iso(new Date()).replaceAll("-", "");
    const reference = `AT-${stamp}-${crypto.randomBytes(2).toString("hex").toUpperCase()}`;

    const reservation = await Reservation.create({
      reference,
      car: car._id,
      carSlug: car.slug,
      client: {
        fullName: String(client.fullName).trim(),
        cin: String(client.cin).replace(/\s/g, "").toUpperCase(),
        licence: String(client.licence).trim(),
        phone: String(client.phone).replace(/[\s.-]/g, ""),
        whatsapp: String(client.whatsapp).replace(/[\s.-]/g, ""),
        email: String(client.email).trim().toLowerCase(),
      },
      pickupDate: start,
      returnDate: end,
      days,
      pricePerDay: car.price,
      total: days * car.price, // calculé côté serveur, jamais fourni par le client
    });

    res.status(201).json(serialize(reservation));
  } catch (err) {
    next(err);
  }
}

export async function getReservation(req, res, next) {
  try {
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) return res.status(404).json({ message: "Réservation introuvable." });

    const reservation = await Reservation.findById(id);
    if (!reservation) return res.status(404).json({ message: "Réservation introuvable." });

    const inspections = await Inspection.find({ reservation: id });
    res.json({ ...serialize(reservation), inspections });
  } catch (err) {
    next(err);
  }
}