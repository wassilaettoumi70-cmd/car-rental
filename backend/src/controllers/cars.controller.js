import Car from "../models/Car.js";

export async function listCars(req, res, next) {
  try {
    const filter = {};
    if (req.query.category) filter.category = req.query.category;
    if (req.query.available === "true") filter["rental.available"] = true;

    const cars = await Car.find(filter).sort({ order: 1 });
    res.json(cars);
  } catch (err) {
    next(err);
  }
}

export async function getCar(req, res, next) {
  try {
    const car = await Car.findOne({ slug: req.params.id });
    if (!car) return res.status(404).json({ message: "Voiture introuvable" });
    res.json(car);
  } catch (err) {
    next(err);
  }
}