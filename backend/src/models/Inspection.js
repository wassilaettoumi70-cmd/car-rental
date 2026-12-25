import mongoose from "mongoose";

const inspectionSchema = new mongoose.Schema(
  {
    reservation: { type: mongoose.Schema.Types.ObjectId, ref: "Reservation", required: true },
    type: { type: String, enum: ["depart", "retour"], required: true },

    photos: [{ zoneId: String, label: String, url: String }],

    // Rempli par l'IA (Partie 8)
    aiStatus: { type: String, enum: ["pending", "done", "failed"], default: "pending" },
    damages: [{ zone: String, kind: String, severity: String, note: String }],

    takenAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

// Une seule inspection "depart" et une seule "retour" par réservation
inspectionSchema.index({ reservation: 1, type: 1 }, { unique: true });

export default mongoose.model("Inspection", inspectionSchema);