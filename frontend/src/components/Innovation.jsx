import { useState } from "react";

const SCAN_IMG =
  "https://lh3.googleusercontent.com/aida/ALJJyrARyBmntgG4fes1m6iMoczCwTKmC-hsIVlW2HfpnOnTM5s7fKh09BXruRoKgUoMTSu-dspTIVn2i-v8jq_p62JK7rWoxDu43GRNnqlGR3lB8rsCDqPmgYAbT-_F7pL_gGXh8uf40dVUizFXjFJ-vgH3ghWHQPKkm2yUdqGQUWdUIccYoFX2DPA2ZFz1OvyIK6pnNEpPXy4grQP1zaRioIh7WgiUTEx1Ij3-jaCvYty3NNukH4o";

const MARKERS = [
  {
    severity: "MINOR",
    type: "Possible Micro-Abrasion",
    area: "Area: Front Carbon Splitter • Pre-existing condition logged",
    time: "2026-12-18 09:04:12 UTC",
    top: "64%",
    left: "26%",
    warn: false,
  },
  {
    severity: "ADVISORY",
    type: "Possible Light Paint Swirl",
    area: "Area: Left Front Fender • Pre-existing condition logged",
    time: "2026-12-18 09:04:28 UTC",
    top: "52%",
    left: "49%",
    warn: true,
  },
  {
    severity: "LOW",
    type: "Possible Rim Curb Scuff",
    area: "Area: Rear Left Forged Alloy • Pre-existing condition logged",
    time: "2026-12-18 09:04:41 UTC",
    top: "66%",
    left: "74%",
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

export default function Innovation() {
  const [active, setActive] = useState(0);
  const m = MARKERS[active];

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
              <img
                src={SCAN_IMG}
                alt="Scan 360° d'un véhicule"
                className="w-full h-full object-cover opacity-85"
              />

              <div className="ai-scan-line absolute left-0 right-0 top-0 h-1 bg-primary-red/90 shadow-[0_0_24px_4px_rgba(229,9,20,0.85)] pointer-events-none" />

              {MARKERS.map((mk, i) => (
                <button
                  key={mk.type}
                  type="button"
                  onClick={() => setActive(i)}
                  aria-label={`Inspect marker: ${mk.type}`}
                  style={{ top: mk.top, left: mk.left }}
                  className="absolute -translate-x-1/2 -translate-y-1/2 h-8 w-8 flex items-center justify-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary-red"
                >
                  <span
                    className={`marker-ring absolute inset-0 rounded-full border-2 ${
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

              <div className="absolute top-4 left-4 flex items-center gap-2 rounded-full border border-primary-red/50 bg-deep-black/85 backdrop-blur-md px-3.5 py-1.5">
                <span className="material-symbols-outlined text-[18px] text-soft-red">360</span>
                <span className="font-mono text-mono-sm text-pure-white tabular-nums">
                  360° LIDAR + VISION ACTIVE
                </span>
              </div>
            </div>

            {/* Barre d'infos du marqueur sélectionné */}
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
                <span className="font-mono text-mono-sm text-soft-red tabular-nums block">
                  {m.time}
                </span>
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
                  <p className="font-body text-body-sm text-dark-on-surface-variant mt-1.5">
                    {s.text}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}