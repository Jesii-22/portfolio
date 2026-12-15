import { useEffect, useState } from "react";
import { useLang } from "../useLang";

const base = "/trabajos/grafica/";
type Cat = "carteles" | "corporeos" | "vidrieras" | "vinilos" | "lonas" | "vehiculos";
// Cada categoría tiene su ícono ilustrado en /public/iconos/grafica/
const icon = (c: Cat) => `/iconos/grafica/${c}.png`;
const cats: Record<Cat, { es: string; en: string; emoji: string }> = {
  carteles: { es: "Carteles", en: "Signs", emoji: "🪧" },
  corporeos: { es: "Corpóreos", en: "3D letters", emoji: "🔠" },
  vidrieras: { es: "Vidrieras", en: "Window graphics", emoji: "🪟" },
  vinilos: { es: "Vinilos", en: "Vinyl", emoji: "✂️" },
  lonas: { es: "Lonas", en: "Banners", emoji: "🚩" },
  vehiculos: { es: "Vehículos", en: "Vehicles", emoji: "🚚" },
};

// Cada trabajo es una carpeta en /public/trabajos/grafica/<id>/ con:
//   fotos 1.jpg, 2.jpg… (y su miniatura 1-t.jpg, 2-t.jpg…)  → n = cantidad de fotos
//   videos v1.mp4, v2.mp4… (y su portada v1-t.jpg…)         → v = cantidad de videos
type Work = { id: string; name: string; cats: Cat[]; n: number; v?: number };
const works: Work[] = [
  { id: "entremax", name: "Entremax · Gym funcional", cats: ["vidrieras", "vinilos"], n: 4 },
  { id: "bufano", name: "Bufano · Centro de neumáticos", cats: ["carteles"], n: 4 },
  { id: "melange", name: "Melange · Indumentaria", cats: ["vidrieras", "vinilos"], n: 1, v: 1 },
  { id: "casa-scalise", name: "Casa Scalise · Materiales para la construcción", cats: ["carteles", "lonas"], n: 7 },
  { id: "esmerilado", name: "Vinilo esmerilado decorativo", cats: ["vinilos", "vidrieras"], n: 2, v: 1 },
  { id: "sanitarios-rubio", name: "Sanitarios Rubio · Ploteo de vehículos", cats: ["vehiculos"], n: 3 },
  { id: "la-taba", name: "La Taba · Quesos y fiambres", cats: ["carteles", "corporeos"], n: 4 },
  { id: "pro-refrigeracion", name: "PRO · Insumos de refrigeración", cats: ["vidrieras", "vinilos"], n: 2 },
  { id: "dayne", name: "Dayne Textil · Melisa Alonso", cats: ["carteles", "vidrieras", "vinilos"], n: 7 },
  { id: "moron-seguridad", name: "Municipio de Morón · Seguridad y Policía Local", cats: ["vehiculos"], n: 3 },
  { id: "grupo-3r", name: "Grupo 3R · Reciclaje", cats: ["vinilos"], n: 3 },
  { id: "bengal", name: "Bengal · Clothes & art", cats: ["corporeos", "carteles"], n: 3 },
  { id: "marmol", name: "Revestimiento vinílico símil mármol", cats: ["vinilos"], n: 0, v: 1 },
  { id: "casa-scalise-camioneta", name: "Casa Scalise · Camioneta", cats: ["vehiculos"], n: 4 },
  { id: "jny", name: "Gomería y Lubricentro JNY", cats: ["carteles"], n: 2 },
  { id: "ays", name: "Taller mecánico A&S", cats: ["carteles"], n: 3 },
  { id: "may-estetik", name: "May Estetik · Centro de estética", cats: ["vidrieras", "vinilos"], n: 1 },
  { id: "seguridad-electronica", name: "Lonas para local de seguridad electrónica", cats: ["lonas"], n: 1 },
  { id: "la-juanita", name: "Distribuidora La Juanita", cats: ["carteles"], n: 2 },
  { id: "sinatra", name: "Repuestos Sinatra", cats: ["carteles", "vinilos"], n: 3 },
  { id: "jass", name: "Jass Ventas", cats: ["carteles", "vinilos"], n: 3 },
  { id: "mateos", name: "Pizzas Mateo's · Empanadas", cats: ["carteles", "lonas"], n: 3 },
  { id: "pluma-blanca", name: "Pluma Blanca · Ploteo de auto", cats: ["vehiculos"], n: 1 },
  { id: "dankys", name: "Danky's · Tacos y pollo frito", cats: ["corporeos", "carteles"], n: 2 },
  { id: "acuna", name: "Ferretería y Bulonería Acuña Hnos.", cats: ["carteles"], n: 1 },
  { id: "remises", name: "Remises Nueva América", cats: ["carteles", "vidrieras"], n: 1 },
  { id: "bazan", name: "Bazan · Neumáticos y lubricentro", cats: ["carteles"], n: 1 },
];

// Fotos primero, después los videos
type Media = { kind: "img" | "video"; src: string; thumb: string };
const mediaOf = (w: Work): Media[] => [
  ...Array.from({ length: w.n }, (_, i) => ({ kind: "img" as const, src: `${base}${w.id}/${i + 1}.jpg`, thumb: `${base}${w.id}/${i + 1}-t.jpg` })),
  ...Array.from({ length: w.v ?? 0 }, (_, i) => ({ kind: "video" as const, src: `${base}${w.id}/v${i + 1}.mp4`, thumb: `${base}${w.id}/v${i + 1}-t.jpg` })),
];

const txt = {
  es: { tag: "Publicidad gráfica", title: "Gráfica y cartelería", p: "Carteles, corpóreos, vinilos, lonas, vidrieras y ploteo de vehículos: trabajos de La Mancha Publicidad.", all: "Todos", hint: "Tocá un trabajo para ver todas sus fotos", photos: "fotos", photo: "foto", video: "video", videos: "videos", close: "Cerrar", prev: "Anterior", next: "Siguiente" },
  en: { tag: "Advertising graphics", title: "Graphics & signage", p: "Signs, 3D letters, vinyl, banners, window graphics and vehicle wraps: work from La Mancha Publicidad.", all: "All", hint: "Tap a job to see all its photos", photos: "photos", photo: "photo", video: "video", videos: "videos", close: "Close", prev: "Previous", next: "Next" },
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
  const media = cur ? mediaOf(cur) : [];
  const item = open ? media[open.k] : null;

  const go = (d: number) => setOpen((o) => (o && { w: o.w, k: (o.k + d + mediaOf(works[o.w]).length) % mediaOf(works[o.w]).length }));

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

  const count = (w: Work) => {
    const parts = [];
    if (w.n) parts.push(`${w.n} ${w.n === 1 ? t.photo : t.photos}`);
    if (w.v) parts.push(`${w.v} ${w.v === 1 ? t.video : t.videos}`);
    return parts.join(" · ");
  };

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
            <button key={c} onClick={() => setFilter(c)} aria-pressed={filter === c} className={`group/f badge badge-lg h-auto gap-2 border-4 border-ink px-4 py-1.5 font-display text-base transition hover:-translate-y-0.5 ${filter === c ? "bg-ink text-sun" : "bg-paper text-ink"}`}>
              {c === "all" ? t.all : (
                <>
                  <img src={icon(c)} alt="" className="h-8 w-8 object-contain transition duration-300 ease-[cubic-bezier(.3,1.8,.5,1)] group-hover/f:-rotate-12 group-hover/f:scale-125" />
                  {cats[c][lang]}
                </>
              )}
            </button>
          ))}
        </div>
      )}
      <p className="mt-6 text-center font-hand text-2xl">{t.hint}</p>

      <div key={filter} className="mx-auto mt-8 max-w-6xl columns-2 gap-5 md:columns-3">
        {shown.map(({ w, i }, j) => (
          <button
            key={w.id}
            onClick={() => setOpen({ w: i, k: 0 })}
            aria-label={w.name}
            className="gr-card group relative mb-5 block w-full break-inside-avoid overflow-hidden rounded-2xl border-4 border-ink bg-paper shadow-[6px_6px_0_var(--color-ink)] rotate-(--r) transition duration-300 ease-[cubic-bezier(.3,1.8,.5,1)] hover:rotate-0 hover:scale-[1.04]"
            style={{ ["--r" as string]: `${j % 2 ? 1.5 : -1.5}deg`, animation: `gr-in .55s ${j * 70}ms both cubic-bezier(.2,1.2,.4,1)` }}
          >
            <img src={mediaOf(w)[0].thumb} alt={w.name} loading="lazy" draggable={false} className="block h-auto w-full" />
            {!w.n && w.v ? <span aria-hidden="true" className="absolute inset-0 grid place-items-center"><span className="grid h-14 w-14 place-items-center rounded-full border-4 border-ink bg-sun text-2xl shadow-[3px_3px_0_var(--color-ink)]">▶</span></span> : null}
            <span className="absolute left-2 top-2 flex gap-1">
              {w.cats.map((c) => <span key={c} className="badge h-8 w-8 border-2 border-ink bg-paper p-0.5" title={cats[c][lang]}><img src={icon(c)} alt={cats[c][lang]} className="h-full w-full object-contain" /></span>)}
            </span>
            <span className="absolute right-2 top-2 flex gap-1">
              {w.n > 0 && <span className="badge h-8 gap-1 border-2 border-ink bg-sun px-1.5 font-display text-xs"><img src="/iconos/fotos.png" alt="" className="h-6 w-6 object-contain" />{w.n}</span>}
              {(w.v ?? 0) > 0 && <span className="badge h-8 gap-1 border-2 border-ink bg-bubble px-1.5 font-display text-xs"><img src="/iconos/videos.png" alt="" className="h-6 w-6 object-contain" />{w.v}</span>}
            </span>
            <span className="absolute inset-x-0 bottom-0 bg-ink/85 px-3 py-2 text-left font-display text-sm leading-tight text-paper md:text-base">{w.name}</span>
          </button>
        ))}
      </div>

      {open && cur && item && (
        <div className="modal modal-open" role="dialog" aria-modal="true" onClick={() => setOpen(null)}>
          <div className="modal-box max-w-5xl border-4 border-ink bg-paper p-4 text-center text-ink" onClick={(e) => e.stopPropagation()}>
            <h3 className="font-display text-2xl leading-tight">{cur.name}</h3>
            <p className="flex flex-wrap items-center justify-center gap-x-3 text-sm opacity-70">
              {cur.cats.map((c) => <span key={c} className="inline-flex items-center gap-1"><img src={icon(c)} alt="" className="h-5 w-5 object-contain" />{cats[c][lang]}</span>)}
              <span>· {open.k + 1}/{media.length} · {count(cur)}</span>
            </p>
            <div className="relative mt-3">
              {item.kind === "img" ? (
                <img key={item.src} src={item.src} alt={cur.name} className="mx-auto max-h-[68vh] max-w-full rounded-xl border-4 border-ink" />
              ) : (
                <video key={item.src} src={item.src} poster={item.thumb} autoPlay muted loop playsInline controls className="mx-auto max-h-[68vh] max-w-full rounded-xl border-4 border-ink bg-ink" />
              )}
              {media.length > 1 && (
                <>
                  <button onClick={() => go(-1)} aria-label={t.prev} className="absolute left-1 top-1/2 -translate-y-1/2 rounded-full border-4 border-ink bg-sun px-3 py-1 font-display transition hover:scale-110">‹</button>
                  <button onClick={() => go(1)} aria-label={t.next} className="absolute right-1 top-1/2 -translate-y-1/2 rounded-full border-4 border-ink bg-sun px-3 py-1 font-display transition hover:scale-110">›</button>
                </>
              )}
            </div>
            {media.length > 1 && (
              <div className="mt-3 flex justify-center gap-2 overflow-x-auto py-1">
                {media.map((m, k) => (
                  <button key={m.src} onClick={() => setOpen({ w: open.w, k })} aria-label={`${cur.name} ${k + 1}`} className={`relative h-14 w-14 shrink-0 overflow-hidden rounded-lg border-4 transition ${k === open.k ? "border-[#e0234e] scale-110" : "border-ink opacity-70 hover:opacity-100"}`}>
                    <img src={m.thumb} alt="" className="h-full w-full object-cover" />
                    {m.kind === "video" && <span aria-hidden="true" className="absolute inset-0 grid place-items-center bg-ink/40 text-paper">▶</span>}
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