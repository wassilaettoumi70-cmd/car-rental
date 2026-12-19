const services = [
  "360° AI Check-In Bays",
  "Private Delivery",
  "EV Fast Charging",
  "Digital PDF Condition Passport",
];

export default function Location() {
  return (
    <section id="location" className="mx-auto max-w-7xl px-6 pb-20 pt-4 md:pb-24">
      <div className="rounded-xl border border-light-outline-variant bg-light-gray overflow-hidden grid grid-cols-1 lg:grid-cols-12">
        {/* Gauche: visuel + carte */}
        <div className="lg:col-span-6 relative min-h-80 flex flex-col justify-between p-6 bg-deep-black">
          <img
            src="https://lh3.googleusercontent.com/aida/ALJJyrDboxcdcfuYUG2XIf8Mp3cWZaOtMDuK7yTQYiKUrxQ1QuYXF3854G1z9xSfUletvausE1nB6hwcu7QnbSAH9L_7K39PuAF8g4OpJUE7TnhakgaY4g8WL1mLzYLVLj20XqBrQQaxyuNBclKcwG_9lfkrIb7A6CVtm441akSvsUZ6UHdt3IxH_3fCw_0bchJUcpv2L2Hx5k5MFFsjstTVx8SSUB3u6L83lUqFHd_jiLOi08rnzZdjhdDw"
            alt="Showroom AUTOTRUST AI"
            className="absolute inset-0 w-full h-full object-cover opacity-55"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-deep-black via-deep-black/45 to-transparent" />

          <div className="relative z-10 flex items-center justify-between gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-primary-red/50 bg-deep-black/85 backdrop-blur-md px-3.5 py-1.5 text-pure-white">
              <span className="h-2 w-2 rounded-full bg-success" />
              <span className="font-label text-label-sm uppercase">AI Check-In Bays Open</span>
            </span>
            <span className="font-mono text-mono-sm text-pure-white bg-deep-black/85 backdrop-blur-md px-3 py-1.5 rounded-full border border-dark-outline-variant/60 tabular-nums">
              33.5731° N, 7.5898° W
            </span>
          </div>

          <div className="relative z-10 mt-8 rounded-lg border border-dark-outline-variant/60 bg-dark-charcoal/90 backdrop-blur-md p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3.5 min-w-0">
              <div className="h-11 w-11 rounded-full bg-primary-red/20 border border-primary-red flex items-center justify-center text-soft-red shrink-0">
                <span className="material-symbols-outlined text-[22px]">location_on</span>
              </div>
              <div>
                <p className="font-title text-title-md text-pure-white text-balance">
                  Casablanca Anfa Hub
                </p>
                <p className="font-body text-body-sm text-dark-on-surface-variant">
                  Boulevard d'Anfa, Casablanca, Maroc
                </p>
              </div>
            </div>
            <a
              href="https://maps.google.com/?q=Boulevard+d'Anfa+Casablanca"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-primary-red px-4 py-2 text-on-primary-red text-label-md hover:bg-soft-red shrink-0 transition-colors duration-state-change"
            >
              <span className="material-symbols-outlined text-[16px]">directions</span>
              <span>Directions</span>
            </a>
          </div>
        </div>

        {/* Droite: infos */}
        <div className="lg:col-span-6 p-8 md:p-10 flex flex-col justify-between gap-8">
          <div>
            <span className="font-label text-label-md text-primary-red uppercase tracking-widest">
              Flagship Concierge
            </span>
            <h2 className="font-headline text-headline-md md:text-display-md-mobile text-light-on-surface mt-2">
              AUTOTRUST AI — Casablanca
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant mt-3">
              Drive straight into our illuminated 360° AI inspection tunnel for 90-second contactless
              pickup and return verification.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-light-on-surface-variant uppercase">
                Opening Hours
              </span>
              <p className="font-title text-title-md text-light-on-surface tabular-nums">
                08:00 – 22:00 Daily
              </p>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                24/7 after-hours key drop
              </p>
            </div>

            <div className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-light-on-surface-variant uppercase">
                Direct Concierge
              </span>
              <p className="font-mono text-body-md text-light-on-surface tabular-nums">
                +212 6 00 00 00 00
              </p>
              <p className="font-body text-body-sm text-primary-red">Instant WhatsApp &amp; Phone</p>
            </div>
          </div>

          <div>
            <span className="font-label text-label-md text-light-on-surface-variant uppercase block mb-3">
              Available Hub Services
            </span>
            <div className="flex flex-wrap gap-2">
              {services.map((s) => (
                <span
                  key={s}
                  className="rounded-full border border-light-outline-variant bg-pure-white px-3.5 py-1.5 text-body-sm text-light-on-surface"
                >
                  {s}
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-light-outline-variant">
            <a
              href="tel:+212600000000"
              className="inline-flex items-center gap-2 rounded-full border border-light-outline-variant bg-pure-white px-5 py-2.5 text-light-on-surface hover:border-primary-red transition-colors duration-state-change"
            >
              <span className="material-symbols-outlined text-[18px] text-primary-red">call</span>
              <span className="font-label text-label-lg">Call Concierge</span>
            </a>
            <a
              href="https://wa.me/212600000000"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-dark-charcoal px-5 py-2.5 text-pure-white hover:bg-primary-red transition-colors duration-state-change"
            >
              <span className="material-symbols-outlined text-[18px]">chat</span>
              <span className="font-label text-label-lg">WhatsApp Desk</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}