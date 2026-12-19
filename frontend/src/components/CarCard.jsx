export default function CarCard({ car, onDetails }) {
  return (
    <article className="group h-full flex flex-col justify-between gap-4 rounded-lg border border-light-outline-variant bg-pure-white p-5 text-light-on-surface shadow-sm transition-colors duration-state-change hover:border-primary-red hover:bg-light-gray/60">
      <div className="flex flex-col gap-4">
        <div className="relative aspect-video w-full overflow-hidden rounded bg-deep-black">
          <img
            src={car.img}
            alt={`${car.brand} ${car.name}`}
            className="w-full h-full object-cover transition-transform duration-surface-enter ease-surface-enter group-hover:scale-105"
          />
          <span className="absolute top-3 left-3 rounded-full bg-deep-black/85 backdrop-blur-md border border-primary-red/60 px-3 py-1 font-label text-label-sm text-pure-white uppercase">
            {car.category}
          </span>
        </div>

        <header className="flex items-start justify-between gap-3">
          <div>
            <p className="font-label text-label-md text-light-on-surface-variant uppercase">
              {car.brand}
            </p>
            <h3 className="font-title text-title-lg text-light-on-surface mt-0.5">{car.name}</h3>
          </div>
          <div className="text-right shrink-0">
            <span className="font-title text-title-lg text-light-on-surface tabular-nums">
              ${car.price}
            </span>
            <span className="font-body text-body-sm text-light-on-surface-variant block">/ day</span>
          </div>
        </header>

        <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-light-on-surface-variant">
          <span className="font-body text-body-sm">{car.transmission}</span>
          <span className="font-body text-body-sm">{car.fuel}</span>
          <span className="font-body text-body-sm tabular-nums">{car.seats}</span>
        </div>
      </div>

      <footer className="grid grid-cols-2 gap-3 pt-4 border-t border-light-outline-variant">
        <button
          type="button"
          onClick={() => onDetails(car)}
          className="inline-flex items-center justify-center rounded-full border border-light-outline-variant bg-pure-white px-4 py-2.5 text-light-on-surface hover:border-primary-red transition-colors duration-state-change"
        >
          <span className="font-label text-label-lg">View Details</span>
        </button>
        <button
          type="button"
          onClick={() => onDetails(car)}
          className="inline-flex items-center justify-center rounded-full bg-primary-red px-4 py-2.5 text-on-primary-red hover:bg-soft-red transition-colors duration-state-change"
        >
          <span className="font-label text-label-lg">Book Now</span>
        </button>
      </footer>
    </article>
  );
}