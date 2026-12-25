import mongoose from "mongoose";

const reservationSchema = new mongoose.Schema(
  {
    reference: { type: String, required: true, unique: true }, // ex: AT-20261225-3F9A
    car: { type: mongoose.Schema.Types.ObjectId, ref: "Car", required: true },
    carSlug: { type: String, required: true },

    client: {
      fullName: { type: String, required: true },
      cin: { type: String, required: true },
      licence: { type: String, required: true },
      phone: { type: String, required: true },
      whatsapp: { type: String, required: true },
      email: { type: String, required: true },
    },

    pickupDate: { type: Date, required: true },
    returnDate: { type: Date, required: true },
    days: { type: Number, required: true },
    pricePerDay: { type: Number, required: true },
    total: { type: Number, required: true },

    status: { type: String, enum: ["confirmed", "cancelled", "completed"], default: "confirmed" },
  },
  { timestamps: true }
);

reservationSchema.index({ car: 1, pickupDate: 1, returnDate: 1 });

export default mongoose.model("Reservation", reservationSchema);