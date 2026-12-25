import { useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import CameraCapture from "../components/CameraCapture.jsx";
import { useBooking } from "../context/BookingContext.jsx";
import { saveInspection as sendInspection, apiError } from "../services/api.js";

export default function Inspection() {
  const { type } = useParams(); // "depart" ou "retour"
  const { reservation, inspections, saveInspection } = useBooking();
  const [done, setDone] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  if (type !== "depart" && type !== "retour") return <Navigate to="/" replace />;
  if (!reservation?.id) return <Navigate to="/#fleet" replace />;

  const isDepart = type === "depart";
  const photos = inspections[type];
  const { car, client } = reservation;

  const onComplete = async (list) => {
    setSaving(true);
    setError("");
    try {
      await sendInspection(
        reservation.id,
        type,
        list.map(({ zoneId, label, dataUrl }) => ({ zoneId, label, dataUrl }))
      );
      saveInspection(type, list);
      setDone(true);
      window.scrollTo(0, 0);
    } catch (err) {
      setError(apiError(err));
      window.scrollTo(0, 0);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="min-h-screen bg-deep-black text-pure-white pt-28 pb-20 px-6">
      <div className="mx-auto max-w-6xl">
        <span className="font-label text-label-md text-soft-red uppercase tracking-widest">
          {isDepart ? "Inspection de départ" : "Inspection de retour"}
        </span>
        <h1 className="font-headline text-display-md-mobile md:text-display-md mt-2">
          {car.brand} {car.name}
        </h1>
        <p className="font-body text-body-md text-dark-on-surface-variant mt-2">
          Client: {client.fullName} · {reservation.days} jour(s) · Réf. {reservation.reference}
        </p>

        {error && (
          <p role="alert" className="mt-6 rounded-lg border border-soft-red/60 bg-soft-red/10 px-4 py-3 text-body-sm">
            {error} Cliquez de nouveau sur « Terminer l'inspection » pour réessayer.
          </p>
        )}

        <div className="mt-10">
          {!done ? (
            <CameraCapture
              initialPhotos={Object.fromEntries(photos.map((p) => [p.zoneId, p.dataUrl]))}
              onComplete={onComplete}
            />
          ) : (
            <section>
              <div className="rounded-xl border border-success/50 bg-success/10 p-5 flex items-start gap-3">
                <span className="material-symbols-outlined text-success text-[26px]">check_circle</span>
                <div>
                  <h2 className="font-title text-title-lg">Inspection enregistrée</h2>
                  <p className="font-body text-body-sm text-dark-on-surface-variant mt-1">
                    {photos.length} photos sauvegardées sur le serveur. Prochaine étape: analyse IA des dégâts,
                    rapport PDF, envoi par WhatsApp et email.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-8">
                {photos.map((p) => (
                  <figure key={p.zoneId} className="rounded-lg overflow-hidden border border-dark-outline-variant bg-dark-charcoal">
                    <img src={p.dataUrl} alt={p.label} className="aspect-video w-full object-cover" />
                    <figcaption className="px-3 py-2 font-label text-label-md text-dark-on-surface-variant">
                      {p.label}
                    </figcaption>
                  </figure>
                ))}
              </div>

              <div className="flex flex-wrap gap-3 mt-8">
                <button
                  type="button"
                  onClick={() => setDone(false)}
                  className="rounded-full border border-dark-outline-variant px-6 py-3 hover:border-primary-red transition-colors"
                >
                  <span className="font-label text-label-lg">Modifier les photos</span>
                </button>
                <Link to="/" className="rounded-full bg-primary-red px-7 py-3 text-on-primary-red hover:bg-soft-red transition-colors">
                  <span className="font-label text-label-lg">Retour à l'accueil</span>
                </Link>
              </div>
            </section>
          )}
        </div>
      </div>

      {saving && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-deep-black/85 backdrop-blur-sm">
          <p className="font-title text-title-lg">Envoi des photos au serveur…</p>
        </div>
      )}
    </div>
  );
}