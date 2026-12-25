import { useEffect, useState } from "react";
import { FLEET } from "../data/fleet.js";
import { getCars } from "../services/api.js";

// Affiche tout de suite les voitures locales (fleet.js),
// puis les remplace par celles de la base de données dès que l'API répond.
export default function useCars() {
  const [cars, setCars] = useState(FLEET);
  const [source, setSource] = useState("local");

  useEffect(() => {
    let alive = true;
    getCars()
      .then((data) => {
        if (alive && Array.isArray(data) && data.length) {
          setCars(data);
          setSource("api");
        }
      })
      .catch(() => {}); // backend éteint: on garde les données locales
    return () => {
      alive = false;
    };
  }, []);

  return { cars, source };
}