import Location from "./Location.jsx";
import { useMemo, useState } from "react";
import CarCard from "./CarCard.jsx";
import VehicleModal from "./VehicleModal.jsx";
import { FLEET, CATEGORIES } from "../data/fleet.js";

export default function FleetSection() {
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("featured");
  const [selected, setSelected] = useState(null);

  const list = useMemo(() => {
    const q = query.trim().toLowerCase();
    const filtered = FLEET.filter((car) => {
      const okCat = category === "All" || car.category === category;
      const okSearch =
        !q ||
        car.name.toLowerCase().includes(q) ||
        car.brand.toLowerCase().includes(q) ||
        car.category.toLowerCase().includes(q);
      return okCat && okSearch;
    });
    if (sort === "price-asc") filtered.sort((a, b) => a.price - b.price);
    if (sort === "price-desc") filtered.sort((a, b) => b.price - a.price);
    return filtered;
  }, [category, query, sort]);

  return (
    <div className="relative z-20 w-full bg-pure-white text-light-on-surface border-t border-light-outline-variant/40">
      <section id="fleet" className="mx-auto max-w-7xl px-6 py-20 md:py-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <span className="font-label text-label-md text-primary-red uppercase tracking-widest">
              Curated Collection
            </span>
            <h2 className="font-headline text-display-md-mobile md:text-display-md text-light-on-surface mt-2">
              Explore the Fleet
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant mt-2">
              Each vehicle is pre-scanned with 360° AI telemetry and delivered with a verified
              digital condition passport.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <label className="relative flex items-center">
              <span className="pointer-events-none absolute left-3.5 text-light-on-surface-variant">
                <span className="material-symbols-outlined text-[18px]">search</span>
              </span>
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search model or brand..."
                className="w-60 rounded-full border border-light-outline-variant bg-light-gray pl-10 pr-4 py-2.5 text-body-sm text-light-on-surface placeholder:text-light-outline focus:border-primary-red focus:outline-none focus:ring-1 focus:ring-primary-red"
              />
            </label>

            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              aria-label="Sort vehicles"
              className="rounded-full border border-light-outline-variant bg-light-gray px-4 py-2.5 text-body-sm text-light-on-surface focus:border-primary-red focus:outline-none focus:ring-1 focus:ring-primary-red"
            >
              <option value="featured">Sort: Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
        </div>

        {/* Pills de catégories */}
        <div className="flex flex-wrap items-center gap-2.5 mb-10" role="tablist" aria-label="Vehicle categories">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`rounded-full px-4 py-2 text-label-md transition-colors duration-state-change ${
                category === cat
                  ? "bg-primary-red text-on-primary-red"
                  : "border border-light-outline-variant bg-light-gray text-light-on-surface-variant hover:border-primary-red hover:text-light-on-surface"
              }`}
            >
              {cat === "All" ? "All Vehicles" : cat}
            </button>
          ))}
        </div>

        {/* Grille */}
        {list.length === 0 ? (
          <p className="font-body text-body-md text-light-on-surface-variant py-12 text-center">
            Aucune voiture ne correspond à votre recherche.
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
            {list.map((car) => (
              <CarCard key={car.id} car={car} onDetails={setSelected} />
            ))}
          </div>
        )}
      </section>

      {<Location />}

      <VehicleModal car={selected} onClose={() => setSelected(null)} />
    </div>
  );
}