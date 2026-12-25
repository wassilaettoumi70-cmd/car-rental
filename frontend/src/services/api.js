import axios from "axios";

export const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";
const API_ORIGIN = API_URL.replace(/\/api\/?$/, "");

const api = axios.create({ baseURL: API_URL, timeout: 15000 });

// URL complète d'une photo enregistrée par le backend (ex: /uploads/...)
export const fileUrl = (p) => (!p ? "" : p.startsWith("http") ? p : `${API_ORIGIN}${p}`);

export const getCars = () => api.get("/cars").then((r) => r.data);

export const createReservation = (payload) => api.post("/reservations", payload).then((r) => r.data);

export const saveInspection = (reservationId, type, photos) =>
  api
    .post(`/reservations/${reservationId}/inspections`, { type, photos }, { timeout: 120000 })
    .then((r) => r.data);

// Message lisible pour l'utilisateur
export function apiError(err) {
  if (err.response?.data?.message) return err.response.data.message;
  if (err.code === "ERR_NETWORK") return "Serveur injoignable. Vérifiez que le backend est lancé.";
  if (err.code === "ECONNABORTED") return "Le serveur met trop de temps à répondre.";
  return "Une erreur est survenue.";
}