import { useEffect, useState } from "react";
import { useLang } from "../useLang";

const base = "/trabajos/grafica/";
type Cat = "carteles" | "corporeos" | "vidrieras" | "lonas" | "vehiculos";
const cats: Record<Cat, { es: string; en: string; emoji: string }> = {
  carteles: { es: "Carteles", en: "Signs", emoji: "🪧" },
  corporeos: { es: "Corpóreos", en: "3D letters", emoji: "🔠" },
  vidrieras: { es: "Vidrieras", en: "Window graphics", emoji: "🪟" },
  lonas: { es: "Lonas", en: "Banners", emoji: "🚩" },
  vehiculos: { es: "Vehículos", en: "Vehicles", emoji: "🚚" },
};

// Cada trabajo: carpeta en /public/trabajos/grafica/<id>/ con fotos 1.jpg, 2.jpg… (y 1-t.jpg, 2-t.jpg… en miniatura)
type Work = { id: string; name: string; cats: Cat[]; n: number };
const works: Work[] = [
  { id: "bufano", name: "Bufano · Centro de neumáticos", cats: ["carteles"], n: 4 },
  { id: "casa-scalise", name: "Casa Scalise · Materiales para la construcción", cats: ["carteles", "lonas"], n: 7 },
  { id: "la-taba", name: "La Taba · Quesos y fiambres", cats: ["carteles", "corporeos"], n: 4 },
  { id: "dayne", name: "Dayne Textil · Melisa Alonso", cats: ["carteles", "vidrieras"], n: 5 },
  { id: "bengal", name: "Bengal · Clothes & art", cats: ["corporeos", "carteles"], n: 3 },
  { id: "jny", name: "Gomería y Lubricentro JNY", cats: ["carteles"], n: 2 },
  { id: "ays", name: "Taller mecánico A&S", cats: ["carteles"], n: 3 },
  { id: "la-juanita", name: "Distribuidora La Juanita", cats: ["carteles"], n: 2 },
  { id: "jass", name: "Jass Ventas", cats: ["carteles"], n: 2 },
  { id: "mateos", name: "Pizzas Mateo's · Empanadas", cats: ["carteles"], n: 1 },
  { id: "sinatra", name: "Repuestos Sinatra", cats: ["carteles"], n: 2 },
  { id: "dankys", name: "Danky's · Tacos y pollo frito", cats: ["corporeos", "carteles"], n: 2 },
  { id: "acuna", name: "Ferretería y Bulonería Acuña Hnos.", cats: ["carteles"], n: 1 },
  { id: "remises", name: "Remises Nueva América", cats: ["carteles", "vidrieras"], n: 1 },
  { id: "bazan", name: "Bazan · Neumáticos y lubricentro", cats: ["carteles"], n: 1 },
];

const txt = {
  es: { tag: "Publicidad gráfica", title: "Gráfica y cartelería", p: "Carteles, corpóreos, lonas, vidrieras y ploteo de vehículos: trabajos de La Mancha Publicidad.", all: "Todos", hint: "Tocá un trabajo para ver todas sus fotos", photos: "fotos", photo: "foto", close: "Cerrar", prev: "Anterior", next: "Siguiente" },
  en: { tag: "Advertising graphics", title: "Graphics & signage", p: "Signs, 3D letters, banners, window graphics and vehicle wraps: work from La Mancha Publicidad.", all: "All", hint: "Tap a job to see all its photos", photos: "photos", photo: "photo", close: "Close", prev: "Previous", next: "Next" },
};

// Galería por trabajo con filtros por tipo; los filtros aparecen solos según las categorías que tengan trabajos.
export default function GraficaShowcase() {
  const { lang } = useLang();
  const t = txt[lang];
  const [filter, setFilter] = useState<Cat | "all">("all");
  const [open, setOpen] = useState<{ w: number; k: number } | null>(null);

  const used = (Object.keys(cats) as Cat[]).filter((c) => works.some((w) => w.cats.includes(c)));
  const shown = works.map((w, i) => ({ w, i })).filter(({ w }) => filter === "all" || w.cats.includes(filter));
  const cur = open ? works[open.w] : null;

  const go = (d: number) => setOpen((o) => (o && { w: o.w, k: ((o.k - 1 + d + works[o.w].n) % works[o.w].n) + 1 }));

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <section id="grafica" className="bg-tangerine px-6 py-24 text-ink">
      <style>{`@keyframes gr-in { from { opacity: 0; transform: translateY(28px) scale(.9); } to { opacity: 1; transform: none; } } @media (prefers-reduced-motion: reduce) { .gr-card { animation: none !important; } }`}</style>

      <div className="mx-auto max-w-2xl text-center">
        <p className="font-hand text-3xl">{t.tag}</p>
        <h2 className="font-display text-5xl leading-none md:text-7xl">{t.title}</h2>
        <p className="mt-4 text-lg leading-relaxed">{t.p}</p>
      </div>

      {used.length > 1 && (
        <div className="mx-auto mt-10 flex max-w-3xl flex-wrap justify-center gap-3">
          {(["all", ...used] as const).map((c) => (
            <button key={c} onClick={() => setFilter(c)} aria-pressed={filter === c} className={`badge badge-lg border-4 border-ink px-4 py-4 font-display text-base transition hover:-translate-y-0.5 ${filter === c ? "bg-ink text-sun" : "bg-paper text-ink"}`}>
              {c === "all" ? t.all : `${cats[c].emoji} ${cats[c][lang]}`}
            </button>
          ))}
        </div>
      )}
      <p className="mt-6 text-center font-hand text-2xl">{t.hint}</p>

      <div key={filter} className="mx-auto mt-8 max-w-6xl columns-2 gap-5 md:columns-3">
        {shown.map(({ w, i }, j) => (
          <button
            key={w.id}
            onClick={() => setOpen({ w: i, k: 1 })}
            aria-label={w.name}
            className="gr-card group relative mb-5 block w-full break-inside-avoid overflow-hidden rounded-2xl border-4 border-ink bg-paper shadow-[6px_6px_0_var(--color-ink)] rotate-(--r) transition duration-300 ease-[cubic-bezier(.3,1.8,.5,1)] hover:rotate-0 hover:scale-[1.04]"
            style={{ ["--r" as string]: `${j % 2 ? 1.5 : -1.5}deg`, animation: `gr-in .55s ${j * 70}ms both cubic-bezier(.2,1.2,.4,1)` }}
          >
            <img src={`${base}${w.id}/1-t.jpg`} alt={w.name} loading="lazy" draggable={false} className="block h-auto w-full" />
            <span className="absolute left-2 top-2 flex gap-1">
              {w.cats.map((c) => <span key={c} className="badge border-2 border-ink bg-paper px-2 text-sm" title={cats[c][lang]}>{cats[c].emoji}</span>)}
            </span>
            <span className="absolute right-2 top-2 badge border-2 border-ink bg-sun px-2 font-display text-xs">📷 {w.n}</span>
            <span className="absolute inset-x-0 bottom-0 bg-ink/85 px-3 py-2 text-left font-display text-sm leading-tight text-paper md:text-base">{w.name}</span>
          </button>
        ))}
      </div>

      {open && cur && (
        <div className="modal modal-open" role="dialog" aria-modal="true" onClick={() => setOpen(null)}>
          <div className="modal-box max-w-5xl border-4 border-ink bg-paper p-4 text-center text-ink" onClick={(e) => e.stopPropagation()}>
            <h3 className="font-display text-2xl leading-tight">{cur.name}</h3>
            <p className="text-sm opacity-70">{cur.cats.map((c) => `${cats[c].emoji} ${cats[c][lang]}`).join("  ·  ")} · {open.k}/{cur.n} {cur.n === 1 ? t.photo : t.photos}</p>
            <div className="relative mt-3">
              <img key={`${cur.id}-${open.k}`} src={`${base}${cur.id}/${open.k}.jpg`} alt={cur.name} className="mx-auto max-h-[68vh] max-w-full rounded-xl border-4 border-ink" />
              {cur.n > 1 && (
                <>
                  <button onClick={() => go(-1)} aria-label={t.prev} className="absolute left-1 top-1/2 -translate-y-1/2 rounded-full border-4 border-ink bg-sun px-3 py-1 font-display transition hover:scale-110">‹</button>
                  <button onClick={() => go(1)} aria-label={t.next} className="absolute right-1 top-1/2 -translate-y-1/2 rounded-full border-4 border-ink bg-sun px-3 py-1 font-display transition hover:scale-110">›</button>
                </>
              )}
            </div>
            {cur.n > 1 && (
              <div className="mt-3 flex justify-center gap-2 overflow-x-auto py-1">
                {Array.from({ length: cur.n }, (_, n) => n + 1).map((k) => (
                  <button key={k} onClick={() => setOpen({ w: open.w, k })} aria-label={`${cur.name} ${k}`} className={`h-14 w-14 shrink-0 overflow-hidden rounded-lg border-4 transition ${k === open.k ? "border-[#e0234e] scale-110" : "border-ink opacity-70 hover:opacity-100"}`}>
                    <img src={`${base}${cur.id}/${k}-t.jpg`} alt="" className="h-full w-full object-cover" />
                  </button>
                ))}
              </div>
            )}
            <div className="modal-action justify-center">
              <button onClick={() => setOpen(null)} className="rounded-full border-4 border-ink bg-sun px-5 py-1 font-display">✕ {t.close}</button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}