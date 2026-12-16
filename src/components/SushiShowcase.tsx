import { useEffect, useRef, useState } from "react";
import { useLang } from "../useLang";

const base = "/trabajos/sushi-vegano/";
const stickers = ["s3", "s1", "s5", "s4", "s2", "s6", "s7"].map((n) => `${base}${n}.png`);

const tiles = [
  { src: "mesa.jpg", es: "Todo el sistema de marca", en: "The whole brand system", r: -2 },
  { src: "packaging.jpg", es: "Packaging", en: "Packaging", r: 2 },
  { src: "indumentaria.jpg", es: "Indumentaria", en: "Uniform", r: -3 },
  { src: "stickers.jpg", es: "Stickers", en: "Stickers", r: 3 },
  { src: "afiche.jpg", es: "Afiches", en: "Posters", r: -2 },
  { src: "posteos.jpg", es: "Posteos para redes", en: "Social media posts", r: 1 },
  { src: "menu.jpg", es: "Folleto y menú", en: "Menu & flyer", r: -1 },
];

const txt = {
  es: { title: "Sushi Vegano", tag: "Identidad de marca", desc: "Una marca de sushi vegano pensada de punta a punta: logo, packaging, stickers, indumentaria, afiches y posteos.", processT: "El proceso", process: "Fue un rebranding para la facu: a cada estudiante le tocó un rubro y a mí me tocó la comida, con la consigna de que fuera saludable y natural. Elegí el sushi y lo llevé a una propuesta vegana, fresca y divertida.", close: "Cerrar" },
  en: { title: "Sushi Vegano", tag: "Brand identity", desc: "A vegan sushi brand designed end to end: logo, packaging, stickers, uniform, posters and social posts.", processT: "The process", process: "It was a rebranding project for university: each student got a different field, and mine was food, with the brief that it had to be healthy and natural. I chose sushi and took it to a fresh, playful vegan concept.", close: "Close" },
};

// Proyecto destacado: las piezas entran con rebote al llegar a la sección y se abren en grande al tocarlas.
export default function SushiShowcase() {
  const { lang } = useLang();
  const t = txt[lang];
  const ref = useRef<HTMLElement>(null);
  const [shown, setShown] = useState(false);
  const [open, setOpen] = useState<number | null>(null);

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => e.isIntersecting && (setShown(true), io.disconnect()), { threshold: 0.12 });
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <section ref={ref} id="sushi" className="bg-[#cfe6b4] text-[#1e6b36] py-24 overflow-hidden">
      <style>{`
        @keyframes sv-marquee { to { transform: translateX(-50%); } }
        .sv-track { animation: sv-marquee 35s linear infinite; }
        .sv-track:hover { animation-play-state: paused; }
        @media (prefers-reduced-motion: reduce) { .sv-track { animation: none; } }
      `}</style>

      <div className="px-6 text-center">
        <p className="font-hand text-3xl">{t.tag}</p>
        <h2 className="font-display text-6xl md:text-8xl leading-none">{t.title}</h2>
        <p className="mt-4 mx-auto max-w-xl text-lg">{t.desc}</p>
        <p className="mt-4 mx-auto max-w-xl text-sm leading-relaxed opacity-80"><span className="font-display text-base">{t.processT} · </span>{t.process}</p>
      </div>

      {/* Stickers en movimiento */}
      <div className="mt-12 overflow-hidden" aria-hidden="true">
        <div className="sv-track flex w-max gap-10 py-4">
          {[...stickers, ...stickers].map((s, i) => (
            <img key={i} src={s} alt="" draggable={false} className="h-24 md:h-32 w-auto transition duration-300 ease-[cubic-bezier(.3,1.8,.5,1)] hover:rotate-12 hover:scale-125" style={{ rotate: `${i % 2 ? 6 : -6}deg` }} />
          ))}
        </div>
      </div>

      {/* Piezas */}
      <div className="mx-auto mt-12 max-w-6xl px-6 columns-2 md:columns-3 gap-6">
        {tiles.map((p, i) => (
          <button
            key={p.src}
            onClick={() => setOpen(i)}
            aria-label={p[lang]}
            className={`group mb-6 block w-full break-inside-avoid rounded-2xl border-4 border-ink bg-paper overflow-hidden shadow-[6px_6px_0_var(--color-ink)] rotate-(--r) transition duration-700 ease-[cubic-bezier(.2,1.4,.4,1)] hover:rotate-0 hover:scale-105 ${shown ? "opacity-100 translate-y-0 scale-100" : "opacity-0 translate-y-24 scale-75"}`}
            style={{ ["--r" as string]: `${p.r}deg`, transitionDelay: shown ? `${i * 120}ms` : "0ms" }}
          >
            <img src={base + p.src} alt={p.es} loading="lazy" className="w-full h-auto block" />
            <span className="block bg-[#cfe6b4] border-t-4 border-ink px-3 py-2 font-display text-lg text-left text-ink">{p[lang]}</span>
          </button>
        ))}
      </div>

      {/* Vista ampliada (modal de DaisyUI) */}
      {open !== null && (
        <div className="modal modal-open" role="dialog" aria-modal="true" onClick={() => setOpen(null)}>
          <div className="modal-box max-w-3xl border-4 border-ink bg-paper p-4 text-center text-ink" onClick={(e) => e.stopPropagation()}>
            <img src={base + tiles[open].src} alt={tiles[open].es} className="mx-auto max-h-[70vh] max-w-full rounded-xl border-4 border-ink" />
            <p className="mt-3 font-display text-2xl">{tiles[open][lang]}</p>
            <div className="modal-action justify-center">
              <button onClick={() => setOpen(null)} className="rounded-full border-4 border-ink bg-sun px-5 py-1 font-display">✕ {t.close}</button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}