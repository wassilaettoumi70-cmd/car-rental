import mongoose from "mongoose";

const carSchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true, trim: true }, // ex: "gt3rs" (utilisé dans les URLs)
    order: { type: Number, default: 0 },

    brand: { type: String, required: true },
    carModel: { type: String, required: true }, // renvoyé au frontend sous le nom "model"
    name: { type: String, required: true },
    category: { type: String, required: true },
    trim: String,
    price: { type: Number, required: true, min: 0 },

    img: { type: String, required: true },
    w: Number,
    h: Number,
    showroom: String,
    interior: String,
    model3d: String,

    power: String,
    sprint: String,
    engine: String,
    note: String,

    info: {
      year: String,
      color: String,
      doors: String,
      seats: String,
      mileage: String,
      cv: String,
    },
    tech: {
      transmission: String,
      fuel: String,
      consumption: String,
      ac: Boolean,
      gps: Boolean,
      bluetooth: Boolean,
      rearCamera: Boolean,
      parkingSensors: Boolean,
      drive: String,
    },
    rental: {
      available: { type: Boolean, default: true },
      deposit: Number,
      insurance: String,
      kmPerDay: String,
      extraKm: Number,
      minDays: String,
      pickup: String,
      delivery: String,
      luggage: String,
    },
    trust: {
      aiStatus: { type: String, enum: ["verified", "pending"], default: "pending" },
      exterior: String,
      interior: String,
      photos: String,
      lastInspection: String,
      damages: [
        {
          zone: String,
          type: { type: String }, // "type" doit être déclaré ainsi dans Mongoose
          severity: String,
        },
      ],
    },
  },
  { timestamps: true }
);

// Format renvoyé par l'API = format attendu par le frontend (id, model)
carSchema.set("toJSON", {
  versionKey: false,
  transform: (_doc, ret) => {
    ret.id = ret.slug;
    ret.model = ret.carModel;
    delete ret._id;
    delete ret.slug;
    delete ret.carModel;
    delete ret.order;
    return ret;
  },
});

export default mongoose.model("Car", carSchema);