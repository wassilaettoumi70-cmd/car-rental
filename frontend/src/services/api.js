import axios from "axios";
import { mockCars } from "../data/mockCars.js";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api",
  timeout: 8000,
});

// Si le backend n'est pas lancé, on utilise mockCars
export async function getCars() {
  try {
    const { data } = await api.get("/cars");
    return data;
  } catch {
    return mockCars;
  }
}

export async function getCarById(id) {
  try {
    const { data } = await api.get(`/cars/${id}`);
    return data;
  } catch {
    return mockCars.find((c) => c._id === id) || null;
  }
}

export default api;