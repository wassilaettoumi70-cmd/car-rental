import { createContext, useContext, useState } from "react";

const BookingContext = createContext(null);

export function BookingProvider({ children }) {
  const [reservation, setReservation] = useState(null);
  const [inspections, setInspections] = useState({ depart: [], retour: [] });

  const saveInspection = (type, photos) =>
    setInspections((prev) => ({ ...prev, [type]: photos }));

  return (
    <BookingContext.Provider
      value={{ reservation, setReservation, inspections, saveInspection }}
    >
      {children}
    </BookingContext.Provider>
  );
}

export function useBooking() {
  const ctx = useContext(BookingContext);
  if (!ctx) throw new Error("useBooking doit être utilisé dans <BookingProvider>");
  return ctx;
}