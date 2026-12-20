import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function VehicleModal({ car, onClose }) {
  const navigate = useNavigate();

  // Fermer avec la touche Échap + bloquer le scroll de la page
  useEffect(() => {
    if (!car) return;
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [car, onClose]);

  if (!car) return null;

  const specs = [
    { label: "POWER", value: car.power, mono: true },
    { label: "TRANSMISSION", value: car.transmission },
    { label: "POWERTRAIN", value: car.fuel },
    { label: "CAPACITY", value: car.seats },
  ];

  const goReserve = () => {
    onClose();
    navigate(`/reservation/${car.id}`);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-deep-black/80 backdrop-blur-sm p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`${car.brand} ${car.name}`}
    >
      <div
        className="relative w-full max-w-2xl overflow-hidden rounded-xl border border-dark-outline-variant bg-dark-charcoal text-pure-white"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Fermer"
          className="absolute top-4 right-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-deep-black/80 hover:bg-primary-red transition-colors"
        >
          <span className="material-symbols-outlined text-[22px]">close</span>
        </button>

        <div className="aspect-video w-full bg-deep-black">
          <img
            src={car.img}
            alt={`${car.brand} ${car.name}`}
            className="h-full w-full object-cover"
          />
        </div>

        <div className="p-6 flex flex-col gap-5">
          <div className="flex items-start justify-between gap-4">
            <div>
              <span className="font-label text-label-sm text-soft-red uppercase tracking-widest">
                {car.category}
              </span>
              <h3 className="font-headline text-headline-md mt-1">
                {car.brand} {car.name}
              </h3>
            </div>
            <div className="text-right">
              <span className="font-title text-title-lg tabular-nums">${car.price}</span>
              <span className="font-body text-body-sm text-dark-on-surface-variant block">/ day</span>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 border-y border-dark-outline-variant py-4">
            {specs.map((s) => (
              <div key={s.label}>
                <span className="font-label text-label-sm text-dark-on-surface-variant block">
                  {s.label}
                </span>
                <span
                  className={`${s.mono ? "font-mono" : "font-body"} text-body-sm text-pure-white tabular-nums`}
                >
                  {s.value}
                </span>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={goReserve}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-primary-red px-7 py-3 text-on-primary-red hover:bg-soft-red transition-colors"
            >
              <span className="font-label text-label-lg">Reserve this car</span>
              <span className="material-symbols-outlined text-[20px]">arrow_forward</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center justify-center rounded-full border border-dark-outline-variant px-6 py-3 hover:border-primary-red transition-colors"
            >
              <span className="font-label text-label-lg">Close</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}