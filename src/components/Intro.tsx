import { useEffect, useRef, useState } from "react";
import { useLang } from "../useLang";

// Entrada del inicio, minimalista y animada con el scroll:
// 1) logo + nombre gigante que se desliza de costado
// 2) una frase sobre mí que se va encendiendo palabra por palabra

type Word = { w: string; c?: string };
const phrase: Record<"es" | "en", Word[]> = {
  es: [
    { w: "No" }, { w: "solo" }, { w: "diseño" }, { w: "piezas:" }, { w: "creo" }, { w: "ideas", c: "var(--color-sun)" },
    { w: "que" }, { w: "se" }, { w: "ven," }, { w: "se" }, { w: "mueven", c: "var(--color-bubble)" }, { w: "y" }, { w: "hacen" },
    { w: "que" }, { w: "tu" }, { w: "marca" }, { w: "se" }, { w: "recuerde.", c: "var(--color-tangerine)" },
  ],
  en: [
    { w: "I" }, { w: "don't" }, { w: "just" }, { w: "design" }, { w: "pieces:" }, { w: "I" }, { w: "create" }, { w: "ideas", c: "var(--color-sun)" },
    { w: "that" }, { w: "are" }, { w: "seen," }, { w: "that" }, { w: "move,", c: "var(--color-bubble)" }, { w: "and" }, { w: "that" },
    { w: "make" }, { w: "your" }, { w: "brand" }, { w: "unforgettable.", c: "var(--color-tangerine)" },
  ],
};

const txt = {
  es: { tag: "Diseñadora multimedial · Creativity has no limits", fields: "diseño ✦ redes ✦ gráfica ✦ web ✦ impresión 3D ✦ video ✦ ", scroll: "Deslizá", hi: "Hola, soy Jesi" },
  en: { tag: "Multimedia designer · Creativity has no limits", fields: "design ✦ social ✦ signage ✦ web ✦ 3D printing ✦ video ✦ ", scroll: "Scroll", hi: "Hi, I'm Jesi" },
};

// Progreso (0 a 1) de una sección alta mientras su parte fija ocupa la pantalla
function useScrollProgress() {
  const ref = useRef<HTMLDivElement>(null);
  const [p, setP] = useState(0);
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const total = r.height - innerHeight;
      setP(Math.min(1, Math.max(0, -r.top / (total || 1))));
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    return () => { removeEventListener("scroll", onScroll); removeEventListener("resize", onScroll); cancelAnimationFrame(raf); };
  }, []);
  return [ref, p] as const;
}

export default function Intro() {
  const { lang } = useLang();
  const t = txt[lang];
  const [heroRef, hp] = useScrollProgress();
  const [phraseRef, pp] = useScrollProgress();
  const [still, setStill] = useState(false);
  useEffect(() => setStill(matchMedia("(prefers-reduced-motion: reduce)").matches), []);

  const words = phrase[lang];
  const shown = still ? words.length : pp * (words.length + 2);
  const delay = (s: number) => ({ animationDelay: `calc(var(--intro) + ${s}s)` });

  return (
    <>
      {/* 1 · Logo y nombre gigante */}
      <div ref={heroRef} className="relative h-[170vh] bg-paper text-ink">
        <section className="sticky top-0 flex h-screen flex-col items-center justify-center overflow-hidden px-6 pb-[16vh] text-center">
          {/* línea fina de rubros, se mueve hacia la derecha */}
          <p aria-hidden="true" className="absolute left-0 top-[14vh] whitespace-nowrap text-xs uppercase tracking-[.35em] text-ink/50 md:text-sm"
            style={{ transform: `translateX(${-50 + hp * 30}%)` }}>
            {t.fields.repeat(8)}
          </p>

          <div style={{ transform: `scale(${1 - hp * 0.15})`, opacity: 1 - hp * 0.6 }}>
            <h1 className="sr-only">Jesi Marz</h1>
            <img src="/logo.png" alt="Jesi Marz" className="pop mx-auto w-[min(72vw,26rem)] drop-shadow-[0_10px_20px_rgba(29,16,48,.15)]" style={delay(0.2)} />
            <p className="pop mt-5 font-hand text-4xl md:text-5xl" style={delay(0.5)}>Still becoming</p>
            <p className="pop mt-2 text-[11px] uppercase tracking-[.3em] text-ink/60 md:text-sm" style={delay(0.7)}>{t.tag}</p>
            <div className="mt-8 transition-opacity duration-300" style={{ opacity: hp > 0.05 ? 0 : 1 }}>
              <span className="pop inline-flex flex-col items-center gap-1 text-[11px] uppercase tracking-[.3em] text-ink/50" style={delay(1.3)}>
                {t.scroll}<span className="animate-bounce text-lg">↓</span>
              </span>
            </div>
          </div>

          {/* nombre enorme, se desliza a la izquierda con el scroll */}
          <div aria-hidden="true" className="absolute bottom-[6vh] left-0" style={{ transform: `translateX(${8 - hp * 55}%)` }}>
            <p className="pop whitespace-nowrap font-display text-[24vw] leading-none md:text-[16vw]" style={delay(0.9)}>
              Jesi Marz <span className="twinkle text-tangerine">✦</span> Jesi Marz <span className="twinkle text-bubble [--d:1.2s]">✦</span> Jesi Marz
            </p>
          </div>


        </section>
      </div>

      {/* 2 · Frase que se enciende palabra por palabra */}
      <div ref={phraseRef} className={`relative bg-ink text-paper ${still ? "" : "h-[230vh]"}`}>
        <section className={`${still ? "" : "sticky top-0 h-screen"} flex flex-col items-center justify-center px-6 py-24 text-center`}>
          <p className="font-hand text-3xl text-bubble"><span className="twinkle">✦</span> {t.hi}</p>
          <p className="mt-6 max-w-5xl font-display text-4xl leading-[1.15] md:text-7xl">
            {words.map((wd, i) => {
              const o = Math.min(1, Math.max(0.12, shown - i));
              return (
                <span key={i} className={`inline-block transition-[opacity,transform] duration-300 ${wd.c ? "font-hand text-5xl md:text-8xl" : ""}`}
                  style={{ opacity: o, transform: `translateY(${(1 - o) * 14}px)`, color: wd.c }}>
                  {wd.w}&nbsp;
                </span>
              );
            })}
          </p>
        </section>
      </div>
    </>
  );
}
