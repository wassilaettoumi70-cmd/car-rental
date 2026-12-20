import { useState } from "react";
import { Link } from "react-router-dom";
import Logo from "./Logo.jsx";

const links = [
  { href: "/#fleet", label: "Fleet" },
  { href: "/#location", label: "Locations" },
  { href: "/#innovation", label: "AI Innovation" },
  { href: "/#innovation", label: "360° Inspection" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-40 border-b border-dark-outline-variant/40 bg-deep-black/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link to="/" className="flex items-center gap-3 rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary-red">
          <Logo />
          <div className="flex flex-col">
            <span className="font-title text-title-md tracking-wider text-pure-white leading-none">
              AUTOTRUST AI
            </span>
            <span className="font-mono text-label-sm text-soft-red tracking-widest">
              VERIFIED MOBILITY
            </span>
          </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-8" aria-label="Navigation principale">
          {links.map((l, i) => (
            <a
              key={l.label}
              href={l.href}
              className={`font-label text-label-lg transition-colors duration-state-change ${
                i === 0
                  ? "text-pure-white border-b-2 border-primary-red pb-0.5"
                  : "text-dark-on-surface-variant hover:text-pure-white"
              }`}
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <button
            type="button"
            className="hidden sm:inline-flex items-center justify-center rounded-full border border-dark-outline-variant bg-dark-charcoal/80 backdrop-blur-md px-5 py-2.5 font-label text-label-lg text-pure-white transition-colors duration-state-change hover:border-primary-red hover:bg-dark-surface-bright"
          >
            Client Portal
          </button>
          <a
            href="/#fleet"
            className="hidden sm:inline-flex items-center justify-center rounded-full bg-primary-red px-5 py-2.5 font-label text-label-lg text-on-primary-red transition-transform duration-state-change hover:scale-[1.02] hover:bg-soft-red"
          >
            Explore Cars
          </a>

          <button
            type="button"
            className="lg:hidden text-pure-white"
            aria-label="Menu"
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            <span className="material-symbols-outlined text-[28px]">{open ? "close" : "menu"}</span>
          </button>
        </div>
      </div>

      {open && (
        <nav className="lg:hidden border-t border-dark-outline-variant/40 bg-deep-black px-6 py-4 flex flex-col gap-4">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              onClick={() => setOpen(false)}
              className="font-label text-label-lg text-dark-on-surface-variant hover:text-pure-white"
            >
              {l.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}