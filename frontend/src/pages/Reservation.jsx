import { useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { formatPrice } from "../data/fleet.js";
import useCars from "../hook/useCars.js";
import { useBooking } from "../context/BookingContext.jsx";
import { createReservation, apiError } from "../services/api.js";

const today = new Date().toISOString().slice(0, 10);

const inputCls =
  "w-full rounded border border-dark-outline-variant bg-deep-black px-4 py-3 text-body-md text-pure-white placeholder:text-dark-outline focus:border-primary-red focus:outline-none focus:ring-1 focus:ring-primary-red [color-scheme:dark]";

const phoneOk = (v) => /^(\+212|0)[5-7]\d{8}$/.test(v.replace(/[\s.-]/g, ""));
const emailOk = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
const cinOk = (v) => /^[A-Za-z]{1,2}\d{5,6}$/.test(v.replace(/\s/g, ""));

function Field({ label, error, children }) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="font-label text-label-md text-dark-on-surface-variant">{label}</span>
      {children}
      {error && <span className="font-body text-body-sm text-soft-red">{error}</span>}
    </label>
  );
}

export default function Reservation() {
  const { carId } = useParams();
  const navigate = useNavigate();
  const { setReservation } = useBooking();
  const { cars } = useCars();
  const car = cars.find((c) => c.id === carId);

  const [form, setForm] = useState({
    fullName: "",
    cin: "",
    licence: "",
    phone: "",
    whatsapp: "",
    email: "",
    pickupDate: "",
    returnDate: "",
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState("");

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const days = useMemo(() => {
    if (!form.pickupDate || !form.returnDate) return 0;
    const diff = new Date(form.returnDate) - new Date(form.pickupDate);
    return diff > 0 ? Math.round(diff / 86400000) : 0;
  }, [form.pickupDate, form.returnDate]);

  if (!car) {
    return (
      <div className="min-h-screen bg-deep-black pt-32 px-6 text-center">
        <h1 className="font-headline text-headline-md text-pure-white">Voiture introuvable</h1>
        <Link to="/" className="inline-block mt-6 rounded-full bg-primary-red px-6 py-3 text-on-primary-red">
          Retour à la flotte
        </Link>
      </div>
    );
  }

  const validate = () => {
    const e = {};
    if (form.fullName.trim().length < 3) e.fullName = "Entrez votre nom complet.";
    if (!cinOk(form.cin)) e.cin = "CIN invalide (ex: AB123456).";
    if (form.licence.trim().length < 5) e.licence = "Entrez le numéro de permis.";
    if (!phoneOk(form.phone)) e.phone = "Numéro invalide (ex: 0612345678).";
    if (!phoneOk(form.whatsapp)) e.whatsapp = "Numéro WhatsApp invalide.";
    if (!emailOk(form.email)) e.email = "Email invalide.";
    if (!form.pickupDate) e.pickupDate = "Choisissez la date de départ.";
    if (!form.returnDate) e.returnDate = "Choisissez la date de retour.";
    else if (form.pickupDate && days === 0) e.returnDate = "Le retour doit être après le départ.";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const onSubmit = async (ev) => {
    ev.preventDefault();
    if (!validate()) return;

    setSubmitting(true);
    setServerError("");
    try {
      const data = await createReservation({
        carId: car.id,
        client: {
          fullName: form.fullName,
          cin: form.cin,
          licence: form.licence,
          phone: form.phone,
          whatsapp: form.whatsapp,
          email: form.email,
        },
        pickupDate: form.pickupDate,
        returnDate: form.returnDate,
      });

      setReservation({
        id: data.id,
        reference: data.reference,
        car,
        client: { ...form },
        days: data.days,
        total: data.total,
      });
      navigate("/inspection/depart");
    } catch (err) {
      const fieldErrors = err.response?.data?.errors;
      if (fieldErrors) setErrors(fieldErrors);
      setServerError(apiError(err));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-deep-black text-pure-white pt-28 pb-20 px-6">
      <div className="mx-auto max-w-6xl">
        <Link to="/#fleet" className="inline-flex items-center gap-1.5 text-dark-on-surface-variant hover:text-pure-white text-body-sm">
          <span className="material-symbols-outlined text-[18px]">arrow_back</span>
          Retour à la flotte
        </Link>

        <h1 className="font-headline text-display-md-mobile md:text-display-md mt-4">Reserve your vehicle</h1>
        <p className="font-body text-body-md text-dark-on-surface-variant mt-2">
          Étape 1 sur 2. Étape suivante: inspection photo du véhicule avant le départ.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mt-10">
          <form
            onSubmit={onSubmit}
            noValidate
            className="lg:col-span-7 rounded-xl border border-dark-outline-variant bg-dark-charcoal p-6 md:p-8 grid grid-cols-1 sm:grid-cols-2 gap-5"
          >
            <div className="sm:col-span-2">
              <Field label="Nom complet" error={errors.fullName}>
                <input className={inputCls} value={form.fullName} onChange={set("fullName")} autoComplete="name" />
              </Field>
            </div>

            <Field label="CIN" error={errors.cin}>
              <input className={inputCls} value={form.cin} onChange={set("cin")} placeholder="AB123456" />
            </Field>
            <Field label="N° de permis de conduire" error={errors.licence}>
              <input className={inputCls} value={form.licence} onChange={set("licence")} />
            </Field>

            <Field label="Téléphone" error={errors.phone}>
              <input className={inputCls} type="tel" value={form.phone} onChange={set("phone")} placeholder="0612345678" autoComplete="tel" />
            </Field>
            <Field label="Numéro WhatsApp" error={errors.whatsapp}>
              <input className={inputCls} type="tel" value={form.whatsapp} onChange={set("whatsapp")} placeholder="0612345678" />
            </Field>

            <div className="sm:col-span-2">
              <Field label="Email" error={errors.email}>
                <input className={inputCls} type="email" value={form.email} onChange={set("email")} autoComplete="email" />
              </Field>
            </div>

            <Field label="Date de départ" error={errors.pickupDate}>
              <input className={inputCls} type="date" min={today} value={form.pickupDate} onChange={set("pickupDate")} />
            </Field>
            <Field label="Date de retour" error={errors.returnDate}>
              <input className={inputCls} type="date" min={form.pickupDate || today} value={form.returnDate} onChange={set("returnDate")} />
            </Field>

            <div className="sm:col-span-2 pt-2">
              {serverError && (
                <p role="alert" className="mb-3 rounded-lg border border-soft-red/60 bg-soft-red/10 px-4 py-3 text-body-sm text-pure-white">
                  {serverError}
                </p>
              )}
              <button
                type="submit"
                disabled={submitting}
                className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-primary-red px-7 py-3.5 text-on-primary-red hover:bg-soft-red transition-colors duration-state-change disabled:cursor-wait disabled:opacity-60"
              >
                <span className="font-label text-label-lg">
                  {submitting ? "Enregistrement…" : "Continuer vers l'inspection photo"}
                </span>
                {!submitting && <span className="material-symbols-outlined text-[20px]">photo_camera</span>}
              </button>
              <p className="font-body text-body-sm text-dark-outline mt-3">
                Vos informations servent uniquement à établir le contrat et le rapport d'inspection.
              </p>
            </div>
          </form>

          {/* Récapitulatif */}
          <aside className="lg:col-span-5">
            <div className="lg:sticky lg:top-28 rounded-xl border border-dark-outline-variant bg-dark-charcoal overflow-hidden">
              <img
                src={car.img}
                alt={`${car.brand} ${car.name}`}
                className="aspect-video w-full bg-ink object-contain p-4"
              />
              <div className="p-6 flex flex-col gap-4">
                <div>
                  <span className="font-label text-label-sm text-soft-red uppercase tracking-widest">{car.category}</span>
                  <h2 className="font-headline text-headline-md mt-1">{car.brand} {car.name}</h2>
                </div>
                <dl className="grid grid-cols-2 gap-y-3 text-body-sm border-y border-dark-outline-variant py-4">
                  <dt className="text-dark-on-surface-variant">Prix / jour</dt>
                  <dd className="text-right tabular-nums">{formatPrice(car.price)}</dd>
                  <dt className="text-dark-on-surface-variant">Durée</dt>
                  <dd className="text-right tabular-nums">{days > 0 ? `${days} jour(s)` : "—"}</dd>
                </dl>
                <div className="flex items-center justify-between">
                  <span className="font-label text-label-md text-dark-on-surface-variant uppercase">Total estimé</span>
                  <span className="font-title text-title-lg tabular-nums">
                    {days > 0 ? formatPrice(days * car.price) : "—"}
                  </span>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}