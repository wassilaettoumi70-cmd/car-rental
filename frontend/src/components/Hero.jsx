import { useState } from "react";
import Hero3D from "./Hero3D.jsx";
export default function Hero() {
    const [speed, setSpeed] = useState(0);
  const onSubmit = (e) => {
    e.preventDefault();
    document.getElementById("fleet")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero-stage"
      className="relative min-h-screen w-full bg-deep-black overflow-hidden pt-24 pb-16 flex flex-col justify-between"
    >
      
      {/* Canvas 3D */}
      <div id="hero-3d-container" className="absolute inset-0 z-0 pointer-events-none">
        <Hero3D onSpeedChange={setSpeed} />
      </div> 

      {/* Vignette pour la lisibilité du texte */}
      <div className="absolute inset-0 z-10 pointer-events-none bg-gradient-to-b from-deep-black/80 via-deep-black/20 to-deep-black" />

      {/* Contenu */}
      <div className="relative z-20 mx-auto w-full max-w-7xl px-6 pt-8 md:pt-12 flex flex-col gap-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <span
            role="status"
            className="inline-flex items-center gap-2 rounded-full border border-primary-red/50 bg-dark-charcoal/80 backdrop-blur-md px-3.5 py-1.5"
          >
            <span className="h-2 w-2 rounded-full bg-primary-red" />
            <span className="font-label text-label-sm uppercase">AI-Verified Luxury Fleet</span>
          </span>

          <div className="hidden sm:flex items-center gap-3 rounded-full border border-dark-outline-variant/50 bg-dark-charcoal/75 backdrop-blur-md px-4 py-1.5">
            <span className="font-mono text-mono-sm text-dark-on-surface-variant tabular-nums">
              SCROLL TELEMETRY
            </span>
            <span className="font-mono text-mono-sm text-soft-red tabular-nums">
              {String(speed).padStart(3, "0")} KM/H
            </span>
          </div>
        </div>

        <div className="max-w-3xl flex flex-col gap-5">
          <h1 className="font-headline text-display-lg-mobile md:text-display-lg text-pure-white text-balance">
            DRIVE WITH CONFIDENCE.
          </h1>
          <p className="font-body text-body-lg text-dark-on-surface-variant max-w-xl text-pretty">
            Every journey begins and ends with real-time 360° AI vehicle inspection—protecting both
            drivers and agencies with timestamped visual proof.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <a
              href="#fleet"
              className="inline-flex items-center justify-center gap-2.5 rounded-full bg-primary-red px-7 py-3.5 text-on-primary-red transition-transform duration-state-change hover:scale-[1.03] hover:bg-soft-red"
            >
              <span className="font-label text-label-lg">Explore Cars</span>
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                arrow_forward
              </span>
            </a>
            <a
              href="#innovation"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-dark-outline-variant bg-dark-charcoal/80 backdrop-blur-md px-6 py-3.5 text-pure-white transition-colors duration-state-change hover:border-primary-red"
            >
              <span className="material-symbols-outlined text-[20px] text-primary-red" aria-hidden="true">
                radar
              </span>
              <span className="font-label text-label-lg">How AI Protection Works</span>
            </a>
          </div>
        </div>
      </div>

      {/* Barre de réservation en verre */}
      <div className="relative z-20 mx-auto w-full max-w-7xl px-6 mt-12 md:mt-24">
        <form
          onSubmit={onSubmit}
          className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end rounded-xl border border-dark-outline-variant/60 bg-dark-charcoal/85 backdrop-blur-md p-5"
        >
          <label className="md:col-span-4 flex flex-col gap-1.5">
            <span className="font-label text-label-md text-dark-on-surface-variant">Pickup Hub</span>
            <select className="w-full rounded border border-dark-outline-variant bg-deep-black px-4 py-3 text-body-md text-pure-white focus:border-primary-red focus:outline-none focus:ring-1 focus:ring-primary-red">
              <option>Casablanca Anfa — Boulevard d'Anfa</option>
              <option>Aéroport Mohammed V</option>
              <option>Marrakech Guéliz</option>
              <option>Rabat Agdal</option>
            </select>
          </label>

          <label className="md:col-span-3 flex flex-col gap-1.5">
            <span className="font-label text-label-md text-dark-on-surface-variant">Pickup Date</span>
            <input
              type="date"
              className="w-full rounded border border-dark-outline-variant bg-deep-black px-4 py-3 text-body-md text-pure-white tabular-nums focus:border-primary-red focus:outline-none focus:ring-1 focus:ring-primary-red [color-scheme:dark]"
            />
          </label>

          <label className="md:col-span-3 flex flex-col gap-1.5">
            <span className="font-label text-label-md text-dark-on-surface-variant">Return Date</span>
            <input
              type="date"
              className="w-full rounded border border-dark-outline-variant bg-deep-black px-4 py-3 text-body-md text-pure-white tabular-nums focus:border-primary-red focus:outline-none focus:ring-1 focus:ring-primary-red [color-scheme:dark]"
            />
          </label>

          <div className="md:col-span-2 flex flex-col gap-1.5">
            <span className="font-mono text-mono-sm text-success tabular-nums">6 VEHICLES AVAILABLE</span>
            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 rounded bg-primary-red px-5 py-3 text-on-primary-red transition-colors duration-state-change hover:bg-soft-red"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">search</span>
              <span className="font-label text-label-lg">Check Fleet</span>
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}