import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { formatPrice } from "../data/fleet.js";
import useCars from "../hook/useCars.js";

const paths = {
  car: "M5 17H3v-5l2-2 2-5h10l2 5 2 2v5h-2M5 17h14M5 17v3m14-3v3M5 10h14M7 14h1m8 0h1",
  calendar: "M4 6h16v15H4zM4 10h16M8 3v5m8-5v5m-8 5h1m6 0h1m-8 4h1m6 0h1",
  color: "M12 3c3 4 6 7 6 11a6 6 0 1 1-12 0c0-4 3-7 6-11z",
  users: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2m20 0v-2a4 4 0 0 0-3-4M13 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0zm3-4a4 4 0 0 1 0 8",
  gauge: "M4 19a9 9 0 1 1 16 0H4zm8-3 4-5M6 13h1m10 0h1m-6-6v1",
  power: "m13 2-9 12h7l-1 8 10-12h-7z",
  gear: "M12 8a4 4 0 1 1 0 8 4 4 0 0 1 0-8zm-2-5h4l.6 2.5 2 .9L19 5l2 3.5-1.9 1.8v3.4l1.9 1.8-2 3.5-2.4-1.4-2 .9L14 21h-4l-.6-2.5-2-.9L5 19l-2-3.5 1.9-1.8v-3.4L3 8.5 5 5l2.4 1.4 2-.9z",
  fuel: "M3 21h12M5 21V4h8v17M5 11h8m0 3h2l2 2v2a2 2 0 0 0 4 0v-7l-3-4m3 4h-2l-2-2",
  snow: "M12 2v20M3.3 7l17.4 10M3.3 17 20.7 7M9 4l3 3 3-3M9 20l3-3 3 3M4 10l4-1-1-4m10 14-1-4 4-1M4 14l4 1-1 4m10-14-1 4 4 1",
  pin: "M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0zm-5 0a2 2 0 1 0-4 0 2 2 0 0 0 4 0z",
  bluetooth: "m6 7 12 10-6 5V2l6 5L6 17",
  camera: "M3 7h4l2-3h6l2 3h4v13H3zM15 13a3 3 0 1 1-6 0 3 3 0 0 1 6 0z",
  sensor: "M5 5a10 10 0 0 0 0 14m14 0a10 10 0 0 0 0-14M8 8a6 6 0 0 0 0 8m8 0a6 6 0 0 0 0-8m-4 2v4",
  drive: "M7 4v16m10-16v16M7 12h10M4 4h6m4 0h6M4 20h6m4 0h6",
  tag: "M3 12 12 3h9v9l-9 9zM17 7h.01",
  shield: "M12 2 3.5 5.5v6.2c0 4.8 4 8.1 8.5 10.3 4.5-2.2 8.5-5.5 8.5-10.3V5.5z",
  truck: "M2 5h12v12H2zm12 4h4l4 4v4h-8M7 19a2 2 0 1 0-4 0 2 2 0 0 0 4 0zm14 0a2 2 0 1 0-4 0 2 2 0 0 0 4 0z",
  clock: "M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0zm-9-5v5l3 2",
  chevron: "m9 5 7 7-7 7",
};

const card =
  "rounded-[22px] border border-white/90 bg-[linear-gradient(140deg,#ffffffd9,#edf0f9bf)] shadow-[0_13px_30px_-21px_#343a59a0,inset_0_1px_0_#ffffff] backdrop-blur-sm";
const chipCard =
  "rounded-2xl border border-white/90 bg-[linear-gradient(140deg,#ffffffe6,#edf0f9cc)] shadow-[0_10px_24px_-18px_#343a59a0,inset_0_1px_0_#ffffff] backdrop-blur-sm";
const primary =
  "inline-flex min-h-12 items-center justify-center gap-2.5 rounded-xl bg-[linear-gradient(145deg,#ed0010,#ce000b)] px-4 font-bold text-white shadow-[0_6px_14px_-6px_#a00012] transition hover:brightness-90 disabled:cursor-not-allowed disabled:opacity-40";
const red = "text-[#d9000e]";

function Icon({ name, size = 20, className = "" }) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`shrink-0 ${className}`}
    >
      <path d={paths[name]} fill={name === "shield" || name === "tag" ? "currentColor" : "none"} />
      {name === "shield" && <path stroke="white" strokeWidth="2.4" d="m8 12 2.6 2.6 5.6-5.8" />}
      {name === "tag" && <circle cx="16.8" cy="7.3" r="1.4" stroke="none" fill="white" />}
    </svg>
  );
}

function Mercedes() {
  return (
    <svg aria-hidden="true" viewBox="0 0 70 70" className="h-[56px] w-[56px] shrink-0 sm:h-[62px] sm:w-[62px]">
      <defs>
        <linearGradient id="steel" x2="1" y2="1" gradientUnits="objectBoundingBox">
          <stop stopColor="#101827" />
          <stop offset=".4" stopColor="#8794a6" />
          <stop offset=".56" stopColor="#263141" />
          <stop offset="1" stopColor="#0b1424" />
        </linearGradient>
      </defs>
      <circle cx="35" cy="35" r="32" fill="none" stroke="url(#steel)" strokeWidth="2.3" />
      <circle cx="35" cy="35" r="29.1" fill="none" stroke="#738197" strokeWidth=".7" />
      <path fill="url(#steel)" d="M35 4l4 28 22 19-26-11L9 51l22-19z" />
      <path fill="none" d="m35 9 0 27 22 13M35 36 13 49" stroke="#f2f5fd" strokeWidth="1" />
    </svg>
  );
}

function BrandLogo({ brand }) {
  if (/mercedes/i.test(brand)) return <Mercedes />;
  return (
    <span className="grid size-[56px] shrink-0 place-items-center rounded-full border-2 border-[#738197] text-2xl font-extrabold text-[#263141] sm:size-[62px]">
      {brand.charAt(0)}
    </span>
  );
}

// Une information = une petite carte avec son propre logo
function Chip({ icon, label, value }) {
  return (
    <div className={`${chipCard} flex items-center gap-3 px-3.5 py-2.5`}>
      <span className="grid size-9 shrink-0 place-items-center rounded-full bg-[#eef0f7] text-[#d9000e]">
        <Icon name={icon} size={18} />
      </span>
      <p className="min-w-0 leading-tight">
        <span className="block text-[13px] text-[#4a5368]">{label}</span>
        <strong className="block text-[16px] font-bold text-[#141923]">{value}</strong>
      </p>
    </div>
  );
}

function Pic({ src, alt, className = "" }) {
  const [failed, setFailed] = useState(false);
  return failed ? (
    <div className={`grid place-items-center bg-[#dbe0ec] p-2 text-center text-sm text-[#343e50] ${className}`}>
      Image indisponible
    </div>
  ) : (
    <img src={src} alt={alt} onError={() => setFailed(true)} className={className} />
  );
}

const yn = (v) => (typeof v === "boolean" ? (v ? "Oui" : "Non") : v);

export default function CarDetails() {
  const { carId } = useParams();
  const navigate = useNavigate();
  const { cars } = useCars();
  const car = cars.find((c) => c.id === carId);

  if (!car) {
    return (
      <div className="min-h-screen bg-ink px-6 pt-36 text-center text-white">
        <h1 className="font-display text-5xl uppercase">Voiture introuvable</h1>
        <Link to="/#fleet" className="mt-6 inline-block bg-brand px-6 py-3 font-bold uppercase">
          Retour à la flotte
        </Link>
      </div>
    );
  }

  const { info, tech, rental } = car;

  const vehicle = [
    ["car", "Catégorie", car.category],
    ["calendar", "Année", info.year],
    ["color", "Couleur", info.color],
    ["car", "Portes", info.doors],
    ["users", "Places", info.seats],
    ["gauge", "Kilométrage", info.mileage],
    ["power", "Puissance", info.cv],
  ];
  const specs = [
    ["gear", "Boîte de vitesse", tech.transmission],
    ["fuel", "Carburant", tech.fuel],
    ["fuel", "Consommation", tech.consumption],
    ["snow", "Climatisation", yn(tech.ac)],
    ["pin", "GPS", yn(tech.gps)],
    ["bluetooth", "Bluetooth", yn(tech.bluetooth)],
    ["camera", "Caméra de recul", yn(tech.rearCamera)],
    ["sensor", "Capteurs", yn(tech.parkingSensors)],
    ["drive", "Traction", tech.drive],
  ];
  const rentalRows = [
    ["pin", "Lieu", rental.pickup],
    ["truck", "Livraison", rental.delivery],
    ["clock", "Durée minimale", rental.minDays],
    ["gauge", "Kilométrage/jour", rental.kmPerDay],
    ["tag", "Prix/km supp.", formatPrice(rental.extraKm)],
  ];

  return (
      <div className="relative isolate min-h-screen overflow-hidden bg-[radial-gradient(ellipse_at_46%_46%,#f9faff_0%,#e5e8f2_55%,#d4d9e8_100%)] pt-6 font-semi text-[#121722]">
      {/* Courbes décoratives */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1500 900"
        preserveAspectRatio="xMidYMid slice"
        className="pointer-events-none absolute inset-0 -z-10 h-full w-full"
      >
        <g fill="none" stroke="#fff">
          <path opacity=".64" strokeWidth="5" d="M-95 510C320-30 950-135 1540 180" />
          <path opacity=".51" strokeWidth="3" d="M-130 565C550-45 1010-55 1640 230" />
          <path opacity=".53" strokeWidth="8" d="M210 730Q690-115 1380 167" />
          <path opacity=".46" strokeWidth="4" d="M-50 590Q575 668 1555 527" />
          <path opacity=".54" strokeWidth="3" d="M-30 628Q615 717 1580 575" />
          <path opacity=".36" strokeWidth="2" d="M-25 690Q810 766 1530 637" />
        </g>
      </svg>

      <div className="mx-auto max-w-[1720px] px-4 pb-12 sm:px-7 lg:px-9">
        <Link
          to="/#fleet"
          className="mb-4 inline-flex min-h-11 items-center gap-2 text-[15px] font-semibold text-[#343e50] hover:text-[#d9000e]"
        >
          <span className="rotate-180">
            <Icon name="chevron" size={16} />
          </span>
          Retour à la flotte
        </Link>

        <div className="grid items-start gap-x-4 gap-y-4 lg:grid-cols-[minmax(230px,1fr)_minmax(0,2.3fr)_minmax(230px,1fr)]">
          {/* ---------- Marque + modèle ---------- */}
          <div className={`${card} z-10 flex items-center gap-3 border-l-2 border-l-[#e00010] p-4 xl:gap-4 xl:p-5 lg:col-start-1 lg:row-start-1`}>
            <BrandLogo brand={car.brand} />
            <h1 className="text-[25px] leading-[1.09] font-extrabold tracking-[-.04em] xl:text-[30px]">
              {car.brand}
              <br />
              {car.model}
            </h1>
          </div>

          {/* ---------- Prix / disponibilité / caution / assurance ---------- */}
          <section
            aria-label="Tarif et disponibilité"
            className={`${card} z-10 grid grid-cols-2 items-center gap-y-3 px-2 py-3 sm:grid-cols-4 lg:col-start-2 lg:row-start-1 lg:mx-1`}
          >
            <div className="flex min-h-11 items-center gap-2 px-2 sm:border-r sm:border-[#9ca4b4] xl:gap-3 xl:px-3">
              <Icon name="tag" size={27} className={red} />
              <div>
                <strong className="block whitespace-nowrap text-[25px] leading-none font-extrabold tracking-tight xl:text-[29px]">
                  {formatPrice(car.price)}
                </strong>
                <span className="text-sm font-medium">/ jour</span>
              </div>
            </div>
            <div className="flex min-h-11 items-start gap-2 border-l border-[#9ca4b4] px-2 sm:border-l-0 sm:border-r xl:gap-3 xl:px-3">
              <span
                className={`mt-1.5 size-2.5 shrink-0 rounded-full ring-[3px] ${
                  rental.available ? "bg-[#29943d] ring-[#dbefdf]" : "bg-[#c0392b] ring-[#f6dcd9]"
                }`}
              />
              <div>
                <strong className="block leading-tight font-bold">
                  {rental.available ? "Disponible" : "Indisponible"}
                </strong>
                <span className="text-sm text-[#394356]">{rental.available ? "En stock" : "Louée"}</span>
              </div>
            </div>
            <div className="flex min-h-11 items-center gap-2 px-2 sm:border-r sm:border-[#9ca4b4] xl:gap-3 xl:px-3">
              <Icon name="shield" size={27} className={red} />
              <div>
                <strong className="block leading-tight font-bold">Caution</strong>
                <span className="text-sm whitespace-nowrap text-[#394356]">{formatPrice(rental.deposit)}</span>
              </div>
            </div>
            <div className="flex min-h-11 items-center gap-2 border-l border-[#9ca4b4] px-2 sm:border-l-0 xl:gap-3 xl:px-3">
              <Icon name="shield" size={27} className={red} />
              <div>
                <strong className="block leading-tight font-bold">Assurance</strong>
                <span className="text-sm text-[#394356]">{rental.insurance}</span>
              </div>
            </div>
          </section>

          {/* ---------- Image showroom (centre) ---------- */}
          <div className="relative isolate order-first min-h-[215px] sm:min-h-[340px] lg:order-none lg:col-start-2 lg:row-span-2 lg:row-start-2 lg:self-stretch lg:min-h-[clamp(355px,31vw,495px)]">
            {car.showroom ? (
              <div className="absolute -inset-x-4 inset-y-[-4%] overflow-hidden sm:-inset-x-6 lg:-inset-x-[7%]">
                <Pic
                  src={car.showroom}
                  alt={`${car.name}, vue de trois quarts`}
                  className="h-full w-full object-cover object-center [mask-image:radial-gradient(ellipse_70%_69%_at_50%_51%,#000_58%,transparent_88%)]"
                />
              </div>
            ) : (
              /* Voiture détourée sur plateforme lumineuse qui tourne */
              <div className="absolute inset-0 grid place-items-center px-6 pb-16 sm:px-10">
                <div className="relative w-full max-w-[760px]">
                  {/* Plateforme */}
                  <div
                    aria-hidden="true"
                    className="absolute -right-[9%] -bottom-[16%] -left-[9%] aspect-[5.2/1] rounded-[50%] bg-[radial-gradient(ellipse_at_50%_38%,#ffffff_0%,#f1f3f8_52%,#d6dae4_100%)] shadow-[0_0_0_5px_#ffffffcc,0_0_38px_10px_#ffffffe6,0_36px_60px_-12px_#0000002e]"
                  />
                  {/* Anneau fixe */}
                  <div
                    aria-hidden="true"
                    className="absolute -right-[3%] -bottom-[10%] -left-[3%] aspect-[5.2/1] rounded-[50%] border-[3px] border-white shadow-[0_0_24px_5px_#ffffff,inset_0_0_28px_8px_#ffffffd9]"
                  />
                  {/* Lumière qui tourne autour de la plateforme */}
                  <div
                    aria-hidden="true"
                    className="absolute -right-[3%] -bottom-[10%] -left-[3%] aspect-[5.2/1]"
                  >
                    <div
                      className="absolute left-0 w-full aspect-square"
                      style={{ top: "50%", transform: "translateY(-50%) scaleY(0.1923)" }}
                    >
                      <div
                        className="platform-sweep h-full w-full rounded-full"
                        style={{
                          background:
                            "conic-gradient(from 0deg, rgba(229,9,26,0) 0deg, rgba(229,9,26,0) 230deg, rgba(229,9,26,0.9) 330deg, rgba(255,255,255,1) 352deg, rgba(255,255,255,0) 360deg)",
                          WebkitMaskImage: "radial-gradient(farthest-side, transparent 92%, #000 93%)",
                          maskImage: "radial-gradient(farthest-side, transparent 92%, #000 93%)",
                          filter: "drop-shadow(0 0 10px rgba(229,9,26,.7))",
                        }}
                      />
                    </div>
                  </div>
                  {/* Ombre */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-[10%] bottom-[-2%] h-[16%] rounded-[50%] bg-black/35 blur-xl"
                  />
                  {/* Voiture qui pivote doucement */}
                  <div className="car-sway relative">
                    <img
                      src={car.img}
                      width={car.w}
                      height={car.h}
                      alt={car.name}
                      draggable={false}
                      className="block w-full object-contain drop-shadow-[0_22px_20px_rgba(0,0,0,0.35)]"
                    />
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* ---------- Colonne gauche: infos véhicule ---------- */}
          <div className="grid gap-2.5 lg:col-start-1 lg:row-start-2">
            {vehicle.map(([icon, label, value]) => (
              <Chip key={label} icon={icon} label={label} value={value} />
            ))}
          </div>

          {/* ---------- Colonne droite: infos techniques ---------- */}
          <div className="grid gap-2.5 lg:col-start-3 lg:row-start-1 lg:row-span-2">
            {specs.map(([icon, label, value]) => (
              <Chip key={label} icon={icon} label={label} value={value} />
            ))}
          </div>
        </div>

        {/* ---------- Bas: infos de location + bouton ---------- */}
        <div className="mt-5 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-6">
          {rentalRows.map(([icon, label, value]) => (
            <Chip key={label} icon={icon} label={label} value={value} />
          ))}
          <button
            type="button"
            disabled={!rental.available}
            onClick={() => navigate(`/reservation/${car.id}`)}
            className={`${primary} min-h-[60px] text-[16px] sm:col-span-2 lg:col-span-1`}
          >
            <Icon name="calendar" size={21} />
            Réserver maintenant
          </button>
        </div>
      </div>
    </div>
  );
}