import "dotenv/config";
import mongoose from "mongoose";
import { connectDB } from "./config/db.js";
import Car from "./models/Car.js";
import { cars } from "./data/cars.seed.js";

await connectDB();
await Car.deleteMany({});
await Car.insertMany(cars);
console.log(`${cars.length} voitures insérées`);
await mongoose.disconnect();