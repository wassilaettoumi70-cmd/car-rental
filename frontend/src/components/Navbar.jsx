import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import Logo from "./Logo.jsx";

const links = [
  { href: "/#fleet", label: "Fleet" },
  { href: "/#innovation", label: "AI Innovation" },
  { href: "/#innovation", label: "360° Inspection" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  // Transparente pendant le hero, pleine ensuite (et sur les autres pages)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > window.innerHeight * 2.3);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const solid = pathname !== "/" || scrolled || open;
  const close = () => setOpen(false);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 px-[6%] transition-colors duration-300 ${
        solid ? "bg-ink/95 backdrop-blur-md" : "bg-transparent"
      }`}
    >
      <div className="relative grid h-[72px] grid-cols-[1fr_auto] items-center border-b border-white/15 md:h-[86px] md:grid-cols-[1fr_auto_1fr]">
        <Link
          to="/"
          onClick={close}
          aria-label="AutoTrust Car Rental, accueil"
          className="inline-flex min-h-11 w-fit items-center gap-4"
        >
          <Logo height={49} />

          <span className="hidden h-9 w-px bg-white/25 sm:block" aria-hidden="true" />

          <span className="hidden flex-col sm:flex">
            <span className="text-[21px] leading-none font-extrabold italic tracking-[.13em] text-white">
              AUTOTRUST AI
            </span>
            <span className="mt-1 font-mono text-[11px] leading-none tracking-[.13em] text-muted">
              VERIFIED MOBILITY
            </span>
          </span>
        </Link>

        <nav
          aria-label="Navigation principale"
          className={`${
            open ? "flex" : "hidden"
          } absolute inset-x-0 top-full flex-col gap-1 border border-white/15 bg-panel p-3 md:static md:flex md:flex-row md:gap-7 md:border-0 md:bg-transparent md:p-0 lg:gap-10`}
        >
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              onClick={close}
              className="flex min-h-11 items-center px-3 text-[14px] font-semibold uppercase tracking-[.09em] text-muted transition-colors hover:text-copper md:px-1"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <a
          href="/#fleet"
          className="hidden min-h-11 items-center gap-3 justify-self-end border border-brand/80 px-4 text-[14px] font-bold uppercase tracking-[.09em] text-copper transition-colors hover:bg-brand hover:text-white md:inline-flex"
        >
          Explore Cars
          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
            north_east
          </span>
        </a>

        <button
          type="button"
          aria-expanded={open}
          aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
          onClick={() => setOpen(!open)}
          className="grid min-h-11 min-w-11 cursor-pointer place-content-center justify-self-end border border-white/25 text-copper md:hidden"
        >
          <span className="material-symbols-outlined text-[24px]">{open ? "close" : "menu"}</span>
        </button>
      </div>
    </header>
  );
}