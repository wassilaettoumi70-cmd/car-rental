import { useLayoutEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const artwork = `${import.meta.env.BASE_URL}atelier/`;

const cars = [
  { name: "Porsche 911 GT3 RS", file: "porsche", w: 961, h: 409 },
  { name: "Audi R8 V10 Performance", file: "audi", w: 964, h: 400 },
];

const kicker = "font-mono text-[14px] font-medium uppercase tracking-[0.19em]";
const primary =
  "inline-flex min-h-12 items-center justify-between gap-7 bg-brand px-5 text-[14px] font-extrabold uppercase tracking-[0.09em] text-white transition-colors hover:bg-brand-hover";

function Arrow({ direction = "right" }) {
  return (
    <svg
      aria-hidden="true"
      width="18"
      height="18"
      viewBox="0 0 20 20"
      fill="none"
      className={direction === "down" ? "rotate-90" : direction === "up" ? "-rotate-45" : ""}
    >
      <path
        d="M3 10h13m-5-5 5 5-5 5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function CarImage({ car }) {
  const [failed, setFailed] = useState(false);
  const source = `${artwork}${car.file}.webp`;

  return (
    <div className="relative isolate aspect-[2.38] w-full [filter:brightness(.91)_contrast(1.04)]">
      {/* Ombre au sol */}
      <div
        aria-hidden="true"
        className="absolute right-[4%] bottom-[1%] left-[7%] -z-10 h-[12%] rounded-[50%] bg-black/90 blur-[10px]"
      />
      {failed ? (
        <div className="grid h-full place-items-center border border-white/20 bg-panel px-3 text-center text-sm text-muted">
          {car.name}
          <br />
          Image unavailable
        </div>
      ) : (
        <>
          <img
            src={source}
            width={car.w}
            height={car.h}
            alt={car.name}
            draggable={false}
            loading="eager"
            fetchPriority="high"
            onError={() => setFailed(true)}
            className="relative block h-full w-full object-contain"
          />
          {/* Reflet sur le sol */}
          <img
            aria-hidden="true"
            alt=""
            draggable={false}
            src={source}
            decoding="async"
            className="pointer-events-none absolute top-[97%] h-full w-full -scale-y-100 object-contain opacity-[.24] blur-[2px] [mask-image:linear-gradient(to_top,#000,transparent_65%)]"
          />
        </>
      )}
    </div>
  );
}

export default function Hero() {
  const hero = useRef(null);

  useLayoutEffect(() => {
    const root = hero.current;
    if (!root) return;

    const media = gsap.matchMedia();
    media.add(
      "(prefers-reduced-motion: no-preference)",
      () => {
        const select = gsap.utils.selector(root);
        const front = select("[data-front]");
        const rear = select("[data-rear]");

        // Entrée des voitures
        gsap.from(select("[data-enter]"), {
          autoAlpha: 0,
          x: 34,
          y: 11,
          scale: 0.98,
          duration: 1.12,
          ease: "power3.out",
          stagger: 0.12,
        });

        // Animation liée au scroll (hero épinglé)
        gsap
          .timeline({
            defaults: { ease: "none" },
            scrollTrigger: {
              trigger: root,
              start: "top top",
              end: () => `+=${Math.round(root.offsetHeight * 1.45)}`,
              pin: true,
              scrub: true,
              anticipatePin: 1,
              invalidateOnRefresh: true,
            },
          })
          .to(select("[data-meter]"), { scaleX: 1, duration: 1 }, 0)
          .to(select("[data-copy]"), { autoAlpha: 0, y: -65, duration: 0.42 }, 0.08)
          .to(select("[data-backdrop]"), { scale: 1.11, xPercent: -3, yPercent: -2, duration: 1 }, 0)
          .to(front, { xPercent: -40, yPercent: 4, scale: 1.075, rotation: -1.7, duration: 0.5, ease: "power1.in" }, 0)
          .to(front, { xPercent: -190, yPercent: 16, scale: 1.17, rotation: -3.5, duration: 0.42, ease: "power1.in" }, 0.5)
          .to(rear, { xPercent: 90, yPercent: -7, scale: 0.89, rotation: 3, duration: 0.87, ease: "power2.in" }, 0)
          .to(select("[data-curtain]"), { opacity: 1, duration: 0.29 }, 0.71);
      },
      root
    );

    return () => media.revert();
  }, []);

  return (
    <section
      ref={hero}
      id="top"
      aria-labelledby="hero-title"
      className="relative isolate h-svh min-h-[630px] overflow-hidden bg-ink font-sans md:min-h-[600px]"
    >
      {/* Fond: studio + dégradés */}
      <div className="absolute inset-0 -z-20 overflow-hidden">
        <img
          data-backdrop
          aria-hidden="true"
          src={`${artwork}studio.webp`}
          alt=""
          width="1536"
          height="864"
          fetchPriority="high"
          onError={(e) => {
            e.currentTarget.hidden = true;
          }}
          className="h-full w-full object-cover object-[61%_center] md:object-center"
        />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_80%_55%,#e5091a24_12%,#080808_100%)] opacity-55" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,#080808_0%,#080808cc_25%,transparent_63%),linear-gradient(0deg,#080808_0%,transparent_31%)] max-md:bg-[linear-gradient(180deg,#080808f0_0%,#080808b8_40%,transparent_69%,#080808_100%)]" />
      </div>

      {/* Texte */}
      <div
        data-copy
        className="absolute top-[16%] left-[6%] z-10 w-[88%] md:top-[23%] md:w-[49%] lg:top-[22.5%]"
      >
        <p className={`${kicker} flex items-center gap-3 text-copper`}>
          <span aria-hidden="true" className="h-px w-7 bg-brand" /> Anywhere in Morocco
        </p>
        <h1
          id="hero-title"
          className="mt-5 font-display text-[length:clamp(4rem,12vw,6.6rem)] leading-[.83] font-bold tracking-[-.025em] uppercase md:text-[length:clamp(5.1rem,8.8vw,10rem)]"
        >
          Drive with
          <br />
          <span className="text-brand">Confidence</span>
        </h1>
        <p className="mt-6 max-w-[340px] text-[15px] leading-[1.65] text-muted md:mt-7 md:text-[16px]">
          Premium cars, verified by AI at pickup and return. Timestamped proof protects both drivers
          and agencies.
        </p>
        <a href="#fleet" className={`${primary} mt-6 md:mt-8`}>
          Explore Cars <Arrow />
        </a>
      </div>

      {/* Voitures */}
      <div className="pointer-events-none absolute inset-0">
        <div
          data-rear
          className="absolute right-[-3%] bottom-[20%] w-[66%] sm:w-[58%] md:right-[-2%] md:bottom-[29%] md:w-[45%] lg:right-[0%] lg:bottom-[29%] lg:w-[43%]"
        >
          <div data-enter className="brightness-[.84]">
            <CarImage car={cars[1]} />
          </div>
        </div>
        <div
          data-front
          className="absolute right-[16%] bottom-[13%] w-[82%] sm:right-[20%] sm:w-[71%] md:right-[8%] md:bottom-[16%] md:w-[53%] lg:right-[9%] lg:bottom-[15.5%] lg:w-[54%]"
        >
          <div data-enter>
            <CarImage car={cars[0]} />
          </div>
        </div>
      </div>

      {/* Rideau noir (fin du hero) */}
      <div data-curtain className="pointer-events-none absolute inset-0 z-20 bg-ink opacity-0" />

      {/* Barre du bas */}
      <div className="absolute right-[6%] bottom-0 left-[6%] z-20 grid h-[63px] grid-cols-[1fr_auto] items-center border-t border-white/20 md:h-[76px] md:grid-cols-[1fr_auto_1fr]">
        <a
          href="#fleet"
          className="flex min-h-11 w-fit items-center gap-3 text-muted transition-colors hover:text-copper"
        >
          <span className="grid size-8 place-items-center rounded-full border border-white/35 text-copper">
            <Arrow direction="down" />
          </span>
          <span className={kicker}>Scroll to explore</span>
        </a>

        <div
          aria-hidden="true"
          className="hidden items-center gap-3 font-mono text-xs tracking-[.13em] text-muted md:flex"
        >
          <span className="text-copper">01</span>
          <span className="block h-px w-28 bg-white/25">
            <span data-meter className="block h-px w-full origin-left scale-x-[.19] bg-brand" />
          </span>
          <span>02</span>
        </div>

        <div
          aria-hidden="true"
          className="flex items-center gap-2 justify-self-end font-mono text-xs tracking-[.13em] text-muted"
        >
          <span className="size-1.5 rounded-full bg-brand shadow-[0_0_10px_#e5091a]" />
          <span className="hidden sm:inline">Pickup in</span> 10 minutes
        </div>
      </div>
    </section>
  );
}