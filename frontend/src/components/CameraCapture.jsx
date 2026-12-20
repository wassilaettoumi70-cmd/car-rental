import { useCallback, useEffect, useRef, useState } from "react";

export const ZONES = [
  { id: "front", label: "Avant", hint: "Placez-vous face à la voiture, tout le pare-chocs avant dans le cadre." },
  { id: "front-left", label: "Coin avant gauche", hint: "En diagonale: aile avant gauche, phare et capot." },
  { id: "left", label: "Côté gauche", hint: "Portes gauches en entier, roues incluses." },
  { id: "rear-left", label: "Coin arrière gauche", hint: "En diagonale: aile arrière gauche et feu arrière." },
  { id: "rear", label: "Arrière", hint: "Pare-chocs arrière et coffre, plaque visible." },
  { id: "rear-right", label: "Coin arrière droit", hint: "En diagonale: aile arrière droite et feu arrière." },
  { id: "right", label: "Côté droit", hint: "Portes droites en entier, roues incluses." },
  { id: "front-right", label: "Coin avant droit", hint: "En diagonale: aile avant droite, phare et capot." },
  { id: "dashboard", label: "Tableau de bord", hint: "Compteur kilométrique et niveau de carburant bien lisibles." },
];

const MAX_WIDTH = 1280;

// Redimensionne une image (video ou fichier) en JPEG pour ne pas avoir des photos énormes
function toJpeg(source, w, h) {
  const scale = Math.min(1, MAX_WIDTH / w);
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(w * scale);
  canvas.height = Math.round(h * scale);
  canvas.getContext("2d").drawImage(source, 0, 0, canvas.width, canvas.height);
  return canvas.toDataURL("image/jpeg", 0.8);
}

function fileToJpeg(file) {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      resolve(toJpeg(img, img.naturalWidth, img.naturalHeight));
      URL.revokeObjectURL(url);
    };
    img.onerror = reject;
    img.src = url;
  });
}

export default function CameraCapture({ initialPhotos = {}, onComplete }) {
  const videoRef = useRef(null);
  const streamRef = useRef(null);
  const fileRef = useRef(null);

  const [status, setStatus] = useState("loading"); // loading | ready | error
  const [errorMsg, setErrorMsg] = useState("");
  const [index, setIndex] = useState(0);
  const [photos, setPhotos] = useState(initialPhotos); // { zoneId: dataUrl }

  const zone = ZONES[index];
  const doneCount = Object.keys(photos).length;
  const allDone = doneCount === ZONES.length;

  // Démarrer / arrêter la caméra
  useEffect(() => {
    let cancelled = false;

    async function start() {
      if (!navigator.mediaDevices?.getUserMedia) {
        setStatus("error");
        setErrorMsg("Ce navigateur ne permet pas l'accès à la caméra (il faut HTTPS ou localhost).");
        return;
      }
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: { ideal: "environment" }, width: { ideal: 1920 } },
          audio: false,
        });
        if (cancelled) {
          stream.getTracks().forEach((t) => t.stop());
          return;
        }
        streamRef.current = stream;
        if (videoRef.current) videoRef.current.srcObject = stream;
        setStatus("ready");
      } catch (err) {
        setStatus("error");
        setErrorMsg(
          err.name === "NotAllowedError"
            ? "Accès à la caméra refusé. Autorisez la caméra dans le navigateur puis rechargez."
            : "Impossible d'ouvrir la caméra sur cet appareil."
        );
      }
    }
    start();

    return () => {
      cancelled = true;
      streamRef.current?.getTracks().forEach((t) => t.stop());
    };
  }, []);

  const goToNextMissing = useCallback(
    (updated, from) => {
      for (let step = 1; step <= ZONES.length; step++) {
        const i = (from + step) % ZONES.length;
        if (!updated[ZONES[i].id]) return setIndex(i);
      }
    },
    []
  );

  const savePhoto = (dataUrl) => {
    const updated = { ...photos, [zone.id]: dataUrl };
    setPhotos(updated);
    goToNextMissing(updated, index);
  };

  const capture = () => {
    const v = videoRef.current;
    if (!v || !v.videoWidth) return;
    savePhoto(toJpeg(v, v.videoWidth, v.videoHeight));
  };

  const onFile = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    try {
      savePhoto(await fileToJpeg(file));
    } catch {
      setErrorMsg("Impossible de lire cette image.");
    }
  };

  const finish = () => {
    streamRef.current?.getTracks().forEach((t) => t.stop());
    onComplete(ZONES.map((z) => ({ zoneId: z.id, label: z.label, dataUrl: photos[z.id] })));
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      {/* Zone caméra */}
      <div className="lg:col-span-8 flex flex-col gap-4">
        <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-dark-outline-variant bg-deep-black">
            <video ref={videoRef} playsInline muted autoPlay className="h-full w-full object-cover" />
              {photos[zone.id] && (
              <img
                src={photos[zone.id]}
                alt={`Photo: ${zone.label}`}
                className="absolute inset-0 h-full w-full object-cover"
              />
            )}

          {/* Cadre de guidage */}
          {!photos[zone.id] && status === "ready" && (
            <div className="pointer-events-none absolute inset-6 rounded-lg border-2 border-dashed border-primary-red/70" />
          )}

          <div className="absolute top-4 left-4 flex items-center gap-2 rounded-full border border-primary-red/50 bg-deep-black/85 backdrop-blur-md px-3.5 py-1.5">
            <span className="font-mono text-mono-sm text-pure-white tabular-nums">
              {index + 1}/{ZONES.length} · {zone.label.toUpperCase()}
            </span>
          </div>

          {status === "loading" && !photos[zone.id] && (
            <div className="absolute inset-0 flex items-center justify-center text-dark-on-surface-variant">
              Ouverture de la caméra…
            </div>
          )}
        </div>

        {status === "error" && (
          <div role="alert" className="rounded-lg border border-warning/60 bg-warning/10 p-4 text-body-sm text-pure-white">
            {errorMsg} <br />
            Vous pouvez quand même ajouter une photo depuis votre téléphone avec le bouton ci-dessous.
          </div>
        )}

        <p className="font-body text-body-md text-dark-on-surface-variant">
          <strong className="text-pure-white">{zone.label}:</strong> {zone.hint}
        </p>

        <div className="flex flex-wrap items-center gap-3">
          {photos[zone.id] ? (
            <button
              type="button"
              onClick={() => setPhotos(({ [zone.id]: _removed, ...rest }) => rest)}
              className="inline-flex items-center gap-2 rounded-full border border-dark-outline-variant px-6 py-3 hover:border-primary-red transition-colors"
            >
              <span className="material-symbols-outlined text-[20px]">refresh</span>
              <span className="font-label text-label-lg">Reprendre cette photo</span>
            </button>
          ) : (
            <>
              <button
                type="button"
                onClick={capture}
                disabled={status !== "ready"}
                className="inline-flex items-center gap-2 rounded-full bg-primary-red px-7 py-3 text-on-primary-red hover:bg-soft-red disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
              >
                <span className="material-symbols-outlined text-[20px]">photo_camera</span>
                <span className="font-label text-label-lg">Capturer</span>
              </button>
              <button
                type="button"
                onClick={() => fileRef.current?.click()}
                className="inline-flex items-center gap-2 rounded-full border border-dark-outline-variant px-6 py-3 hover:border-primary-red transition-colors"
              >
                <span className="material-symbols-outlined text-[20px]">upload</span>
                <span className="font-label text-label-lg">Choisir une photo</span>
              </button>
            </>
          )}

          <input ref={fileRef} type="file" accept="image/*" capture="environment" className="hidden" onChange={onFile} />

          {allDone && (
            <button
              type="button"
              onClick={finish}
              className="ml-auto inline-flex items-center gap-2 rounded-full bg-success px-7 py-3 text-deep-black hover:opacity-90 transition-opacity"
            >
              <span className="material-symbols-outlined text-[20px]">check_circle</span>
              <span className="font-label text-label-lg">Terminer l'inspection</span>
            </button>
          )}
        </div>
      </div>

      {/* Liste des zones */}
      <aside className="lg:col-span-4">
        <div className="rounded-xl border border-dark-outline-variant bg-dark-charcoal p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-title text-title-md">Zones à photographier</h3>
            <span className="font-mono text-mono-sm text-soft-red tabular-nums">
              {doneCount}/{ZONES.length}
            </span>
          </div>
          <ul className="flex flex-col gap-2">
            {ZONES.map((z, i) => (
              <li key={z.id}>
                <button
                  type="button"
                  onClick={() => setIndex(i)}
                  className={`w-full flex items-center gap-3 rounded-lg border px-3 py-2.5 text-left transition-colors ${
                    i === index
                      ? "border-primary-red bg-primary-red/10"
                      : "border-dark-outline-variant hover:border-dark-outline"
                  }`}
                >
                  {photos[z.id] ? (
                    <img src={photos[z.id]} alt="" className="h-9 w-12 rounded object-cover" />
                  ) : (
                    <span className="flex h-9 w-12 items-center justify-center rounded bg-deep-black text-dark-outline">
                      <span className="material-symbols-outlined text-[18px]">photo_camera</span>
                    </span>
                  )}
                  <span className="font-body text-body-sm flex-1">{z.label}</span>
                  {photos[z.id] && (
                    <span className="material-symbols-outlined text-[18px] text-success">check_circle</span>
                  )}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </aside>
    </div>
  );
}