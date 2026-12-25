import { useNavigate, Link } from "react-router-dom";
import { formatPrice } from "../data/fleet.js";
import Location from "./Location.jsx";
import useCars from "../hook/useCars.js";

const kicker = "font-mono text-[14px] font-medium uppercase tracking-[0.19em]";

function CarImage({ car }) {
  return (
    <div className="relative isolate aspect-[2.38] w-full">
      {/* Ombre au sol */}
      <div
        aria-hidden="true"
        className="absolute right-[4%] bottom-[1%] left-[7%] -z-10 h-[12%] rounded-[50%] bg-black/90 blur-[10px]"
      />
      <img
        src={car.img}
        width={car.w}
        height={car.h}
        alt={car.name}
        draggable={false}
        loading="lazy"
        className="relative block h-full w-full object-contain"
      />
    </div>
  );
}

export default function FleetSection() {
  const navigate = useNavigate();
  const { cars } = useCars();

  return (
    <>
      <section id="fleet" className="bg-ink px-[6%] pt-20 pb-24 font-sans text-white md:pt-28 md:pb-32">
        <div className="mx-auto max-w-[1500px]">
          <p className={`${kicker} flex items-center gap-3 text-copper`}>
            <span className="h-px w-7 bg-brand" aria-hidden="true" /> 01 / Fleet
          </p>

          <div className="mt-5 mb-10 flex flex-wrap items-end justify-between gap-5">
            <h2 className="font-display text-[length:clamp(3.5rem,8vw,8rem)] leading-[.85] font-bold tracking-tight uppercase">
              Pick your <span className="text-brand">instinct.</span>
            </h2>
            <p className="max-w-[340px] text-base leading-relaxed text-muted">
              Every car is scanned by AI at pickup and return, with a timestamped condition report
              for both sides.
            </p>
          </div>

          <div className="mx-auto grid max-w-[1100px] gap-5 md:grid-cols-2">
            {cars.map((car, i) => (
              <article key={car.id} className="flex flex-col overflow-hidden border border-white/15 bg-panel">
                <div className="relative overflow-hidden bg-[radial-gradient(ellipse_at_55%_50%,#35191b,#1a1a1a_72%)] px-[9%] pt-14 pb-6">
                  <span
                    aria-hidden="true"
                    className="absolute top-5 left-5 font-mono text-sm tracking-widest text-copper"
                  >
                    / {String(i + 1).padStart(2, "0")}
                  </span>
                  <CarImage car={car} />
                </div>

                <div className="flex flex-1 flex-col px-5 pt-4 pb-5 md:px-7">
                  <p className={`${kicker} text-copper`}>{car.trim}</p>
                  <h3 className="mt-2 font-display text-[length:clamp(2.1rem,3.4vw,3rem)] leading-none font-semibold uppercase">
                    {car.name}
                  </h3>

                  <dl className="mt-4 grid grid-cols-3 gap-2 border-t border-white/15 py-4">
                    {[
                      ["Power", car.power],
                      ["0–100 km/h", car.sprint],
                      ["Engine", car.engine],
                    ].map(([label, value]) => (
                      <div key={label}>
                        <dt className="text-sm text-muted">{label}</dt>
                        <dd className="mt-1 text-sm font-bold">{value}</dd>
                      </div>
                    ))}
                  </dl>

                  <Link
                    to={`/voiture/${car.id}`}
                    className="mb-5 flex min-h-12 items-center justify-between gap-3 border-t border-white/15 text-sm font-bold uppercase tracking-widest text-muted transition-colors hover:text-copper"
                  >
                    View specifications
                    <span aria-hidden="true" className="text-xl leading-none text-copper">
                      +
                    </span>
                  </Link>

                  <div className="mt-auto flex items-center justify-between gap-4 border-t border-white/15 pt-4">
                    <p className="text-sm text-muted">
                      <strong className="font-display text-2xl font-semibold text-white">
                        {formatPrice(car.price)}
                      </strong>{" "}
                      / day
                    </p>
                    <button
                      type="button"
                      onClick={() => navigate(`/reservation/${car.id}`)}
                      className="inline-flex min-h-11 items-center gap-3 bg-brand px-5 text-[13px] font-extrabold uppercase tracking-[0.09em] text-white transition-colors hover:bg-brand-hover"
                    >
                      Reserve
                      <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                        arrow_forward
                      </span>
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <div className="bg-pure-white pt-16">
        <Location />
      </div>
    </>
  );
}