import { useEffect, useRef, useState } from "react";

const SCAN_IMG = "/innovation/scan.jpg";

const MARKERS = [
  {
    severity: "MINOR",
    type: "Possible Micro-Abrasion",
    area: "Area: Front Carbon Splitter • Pre-existing condition logged",
    time: "2026-12-18 09:04:12 UTC",
    top: "77%",
    left: "27%",
    warn: false,
  },
  {
    severity: "ADVISORY",
    type: "Possible Light Paint Swirl",
    area: "Area: Left Front Fender • Pre-existing condition logged",
    time: "2026-12-18 09:04:28 UTC",
    top: "49%",
    left: "53%",
    warn: true,
  },
  {
    severity: "LOW",
    type: "Possible Rim Curb Scuff",
    area: "Area: Rear Left Forged Alloy • Pre-existing condition logged",
    time: "2026-12-18 09:04:41 UTC",
    top: "67%",
    left: "81%",
    warn: false,
  },
];

const STEPS = [
  {
    icon: "photo_camera",
    tag: "STEP 01 — PRE-PICKUP",
    title: "Scan the vehicle before pickup.",
    text: "Walk around the car using your live device camera. Guided framing ensures front, rear, sides, and wheels are captured.",
  },
  {
    icon: "neurology",
    tag: "STEP 02 — AI ANALYSIS",
    title: "AI analyzes and documents existing damage.",
    text: "Computer vision flags possible scratches, dents, or wheel scuffs with glowing markers, timestamps, and a signed PDF report.",
  },
  {
    icon: "compare",
    tag: "STEP 03 — RETURN COMPARISON",
    title: "Scan again on return and compare both reports.",
    text: "Side-by-side before/after evidence highlights any newly detected possible damage so both parties stay protected.",
  },
];

// Durée (ms) de la descente (détection) et de la montée (voiture "propre")
const DOWN_MS = 3400;
const UP_MS = 3400;

export default function Innovation() {
  const [active, setActive] = useState(0);
  const lineRef = useRef(null);
  const markerRefs = useRef([]);
  const m = MARKERS[active];

  // Descente: la ligne détecte les défauts un par un. Montée: aucun défaut affiché.
  useEffect(() => {
    const line = lineRef.current;
    if (!line) return;

    const setMarker = (el, on) => {
      if (!el) return;
      el.style.opacity = on ? "1" : "0";
      el.style.transform = `translate(-50%, -50%) scale(${on ? 1 : 0.4})`;
      el.style.pointerEvents = on ? "auto" : "none";
    };

    // Mouvement réduit: ligne fixe au milieu, tous les défauts visibles
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      line.style.top = "50%";
      markerRefs.current.forEach((el) => setMarker(el, true));
      return;
    }

    const TOTAL = DOWN_MS + UP_MS;
    const START = 2; // % de départ (haut)
    const END = 98; // % d'arrivée (bas)
    const shown = MARKERS.map(() => null);
    const startTime = performance.now();
    let raf;

    const tick = (now) => {
      const t = (now - startTime) % TOTAL;
      const goingDown = t < DOWN_MS;
      const k = goingDown ? t / DOWN_MS : 1 - (t - DOWN_MS) / UP_MS;
      const eased = k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
      const pos = START + (END - START) * eased;
      line.style.top = `${pos}%`;

      MARKERS.forEach((mk, i) => {
        const on = goingDown && pos >= parseFloat(mk.top); // détecté quand la ligne passe dessus
        if (shown[i] !== on) {
          shown[i] = on;
          setMarker(markerRefs.current[i], on);
          if (on) setActive(i); // le panneau du bas affiche le dernier défaut détecté
        }
      });

      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <div className="relative z-20 w-full bg-deep-black text-pure-white">
      <section id="innovation" className="mx-auto max-w-7xl px-6 py-20 md:py-24">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="font-label text-label-md text-soft-red uppercase tracking-widest">
            Forensic AI Transparency
          </span>
          <h2 className="font-headline text-display-md-mobile md:text-display-md text-pure-white mt-3 text-balance">
            YOUR RENTAL. YOUR PROOF. YOUR PROTECTION.
          </h2>
          <p className="font-body text-body-lg text-dark-on-surface-variant mt-4 text-pretty">
            AUTOTRUST AI documents every square centimeter of your vehicle before pickup and upon
            return—eliminating unfair damage disputes forever.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Scan interactif */}
          <div className="lg:col-span-7 relative rounded-xl border border-primary-red/45 bg-deep-black overflow-hidden">
            <div className="relative aspect-video w-full overflow-hidden">
              <img src={SCAN_IMG} alt="Scan 360° d'un véhicule" className="w-full h-full object-cover" />

              {/* Ligne de scan: monte et descend */}
              <div
                ref={lineRef}
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 z-[5] h-[2px] bg-primary-red shadow-[0_0_14px_3px_rgba(229,9,20,0.85)]"
              />

              {/* Défauts: visibles seulement quand la ligne les a détectés (descente) */}
              {MARKERS.map((mk, i) => (
                <button
                  key={mk.type}
                  type="button"
                  ref={(el) => (markerRefs.current[i] = el)}
                  onClick={() => setActive(i)}
                  aria-label={`Inspect marker: ${mk.type}`}
                  style={{
                    top: mk.top,
                    left: mk.left,
                    opacity: 0,
                    transform: "translate(-50%, -50%) scale(0.4)",
                    pointerEvents: "none",
                    transition: "opacity 300ms ease, transform 300ms ease",
                  }}
                  className="absolute z-10 h-8 w-8 flex items-center justify-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary-red"
                >
                  <span
                    className={`animate-ping absolute inset-0 rounded-full border-2 ${
                      mk.warn ? "border-warning" : "border-primary-red"
                    }`}
                  />
                  <span
                    className={`relative h-3.5 w-3.5 rounded-full border ${
                      mk.warn ? "bg-warning border-deep-black" : "bg-primary-red border-pure-white"
                    } ${active === i ? "ring-2 ring-pure-white" : ""}`}
                  />
                </button>
              ))}

              <div className="absolute top-4 left-4 z-10 flex items-center gap-2 rounded-full border border-primary-red/50 bg-deep-black/85 backdrop-blur-md px-3.5 py-1.5">
                <span className="material-symbols-outlined text-[18px] text-soft-red">360</span>
                <span className="font-mono text-mono-sm text-pure-white tabular-nums">
                  360° LIDAR + VISION ACTIVE
                </span>
              </div>
            </div>

            {/* Barre d'infos du défaut sélectionné */}
            <div className="border-t border-dark-outline-variant/50 bg-dark-charcoal p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-2.5">
                  <span className="rounded-full bg-primary-red/25 border border-primary-red/60 px-2.5 py-0.5 font-label text-label-sm text-pure-white">
                    {m.severity}
                  </span>
                  <span className="font-title text-title-md text-pure-white">{m.type}</span>
                </div>
                <p className="font-body text-body-sm text-dark-on-surface-variant mt-1">{m.area}</p>
              </div>
              <div className="text-left sm:text-right">
                <span className="font-mono text-mono-sm text-soft-red tabular-nums block">{m.time}</span>
                <span className="font-body text-body-sm text-dark-outline">
                  Click glowing markers to inspect
                </span>
              </div>
            </div>
          </div>

          {/* 3 étapes */}
          <div className="lg:col-span-5 flex flex-col gap-5">
            {STEPS.map((s) => (
              <article
                key={s.tag}
                className="rounded-lg border border-dark-outline-variant/60 bg-dark-charcoal p-6 flex items-start gap-4"
              >
                <div className="h-11 w-11 rounded-full bg-primary-red/15 border border-primary-red/40 text-soft-red flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-[22px]">{s.icon}</span>
                </div>
                <div>
                  <span className="font-mono text-mono-sm text-soft-red">{s.tag}</span>
                  <h3 className="font-title text-title-lg text-pure-white mt-1">{s.title}</h3>
                  <p className="font-body text-body-sm text-dark-on-surface-variant mt-1.5">{s.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}