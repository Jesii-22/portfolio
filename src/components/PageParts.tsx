import { useEffect, useRef, useState } from "react";
import { useLang } from "../useLang";

const btn = "inline-block font-display text-lg border-4 border-ink rounded-full px-6 py-2 shadow-[4px_4px_0_var(--color-ink)] transition hover:-translate-y-1 hover:rotate-1";
type Txt = { title: string; sub?: string };

// Encabezado de las páginas internas
export function PageHeader({ es, en }: { es: Txt; en: Txt }) {
  const { lang } = useLang();
  const t = lang === "es" ? es : en;
  return (
    <header className="bg-paper text-ink px-6 pt-28 md:pt-36 pb-12 text-center">
      <h1 className="font-display text-6xl md:text-8xl leading-none">{t.title}</h1>
      {t.sub && <p className="font-hand text-3xl mt-3">{t.sub}</p>}
    </header>
  );
}

// "Sobre mí" corto del inicio, lleva a la página completa
export function AboutTeaser() {
  const { lang } = useLang();
  const t = {
    es: { title: "Sobre mí", p: "Soy Jesica, estudiante avanzada de Tecnología Multimedial y creativa por naturaleza. Me gusta transformar ideas en proyectos con identidad propia.", chips: ["Diseño", "Redes", "Web", "3D", "Costura"], more: "Conocé más de mí →", photo: "tu foto acá" },
    en: { title: "About me", p: "I'm Jesica, an advanced Multimedia Technology student and a creative by nature. I like turning ideas into projects with their own identity.", chips: ["Design", "Social", "Web", "3D", "Sewing"], more: "Get to know me →", photo: "your photo here" },
  }[lang];
  return (
    <section id="sobre-mi" className="bg-sun text-ink px-6 py-24">
      <div className="mx-auto max-w-4xl grid md:grid-cols-[1fr_15rem] gap-12 items-center">
        <div>
          <h2 className="font-display text-6xl">{t.title}</h2>
          <p className="text-xl leading-relaxed mt-4 max-w-[48ch]">{t.p}</p>
          <ul className="flex flex-wrap gap-2 mt-6">
            {t.chips.map((c) => <li key={c} className="badge badge-lg border-4 border-ink bg-paper px-4 py-4 font-display">{c}</li>)}
          </ul>
          <a href="/sobre-mi" className={`${btn} bg-bubble mt-8`}>{t.more}</a>
        </div>
        <div className="rotate-3 bg-paper border-4 border-ink p-3 pb-12 shadow-[8px_8px_0_var(--color-ink)]">
          <div className="aspect-3/4 bg-sky grid place-items-center font-hand text-2xl">{t.photo}</div>
        </div>
      </div>
    </section>
  );
}

// Collage del inicio: un pedacito de cada proyecto, cada uno lleva a su sección en Proyectos.
type Pick = { id: string; img?: string; es: string; en: string; tagEs: string; tagEn: string; x: string; y: string; w: string; ratio: string; r: number; pos?: string; zoom?: number; shape: string; browser?: boolean; mystery?: boolean };
const picks: Pick[] = [
  { id: "sushi", img: "/trabajos/sushi-vegano/packaging.jpg", es: "Sushi Vegano", en: "Sushi Vegano", tagEs: "Marca", tagEn: "Brand", x: "2%", y: "8%", w: "36%", ratio: "1 / 1", r: -5, pos: "50% 50%", zoom: 1.15, shape: "rounded-3xl" },
  { id: "moda", img: "/trabajos/moda-medio-ambiente/tapa.jpg", es: "El verdadero precio del estilo", en: "The true price of style", tagEs: "Campaña", tagEn: "Campaign", x: "33%", y: "0%", w: "26%", ratio: "3 / 4", r: 4, pos: "50% 25%", zoom: 1.1, shape: "rounded-2xl" },
  { id: "palabreandonos", img: "/trabajos/palabreandonos/home.jpg", es: "Palabreándonos", en: "Palabreándonos", tagEs: "Diseño web", tagEn: "Web design", x: "60%", y: "12%", w: "36%", ratio: "4 / 3", r: -3, pos: "50% 0%", zoom: 1, shape: "rounded-xl", browser: true },
  { id: "underrock", img: "/trabajos/underrock/solucion.jpg", es: "UnderRock", en: "UnderRock", tagEs: "App UX/UI", tagEn: "UX/UI app", x: "8%", y: "54%", w: "28%", ratio: "1 / 1", r: 3, pos: "50% 40%", zoom: 1.3, shape: "rounded-[2rem]" },
  { id: "amor-moderno", img: "/trabajos/amor-moderno/post-3.jpg", es: "Amor moderno", en: "Amor moderno", tagEs: "Podcast", tagEn: "Podcast", x: "42%", y: "52%", w: "28%", ratio: "1 / 1", r: -4, pos: "50% 50%", zoom: 1.05, shape: "rounded-full" },
  { id: "redes", img: "/trabajos/redes/cg/carrusel-1.jpg", es: "CG Asesor Inmobiliario", en: "CG Asesor Inmobiliario", tagEs: "Redes y video", tagEn: "Social & video", x: "74%", y: "58%", w: "22%", ratio: "3 / 4", r: 5, pos: "50% 20%", zoom: 1, shape: "rounded-3xl" },
];
const rnd = (n: number) => (Math.random() * 2 - 1) * n;
const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));
const num = (v: string) => parseFloat(v);
const ratioNum = (v: string) => { const [a, b] = v.split("/").map(Number); return a / b; };
type Lay = { x: string; y: string; r: number; o: number };

// Mezcla de verdad: cada pieza se va a una celda distinta (grilla de 3x2), con giro y desplazamiento al azar.
function makeLayout(): Lay[] {
  const cells = [0, 1, 2, 3, 4, 5].sort(() => Math.random() - 0.5);
  return picks.map((p, i) => {
    const w = num(p.w), h = (1.25 * w) / ratioNum(p.ratio); // alto en % del contenedor (5:4)
    const col = cells[i] % 3, row = Math.floor(cells[i] / 3);
    return {
      x: `${clamp(col * (100 / 3) + (100 / 3 - w) / 2 + rnd(3), 0, 100 - w)}%`,
      y: `${clamp(row * 50 + (50 - h) / 2 + rnd(4), 0, 100 - h)}%`,
      r: rnd(11),
      o: cells[i],
    };
  });
}

export function ProjectsTeaser() {
  const { lang } = useLang();
  const t = {
    es: { tag: "Proyectos", title: "Un pedacito de cada uno", hint: "Pasá el mouse, tocá y descubrí", view: "Ver proyecto →", all: "Ver todos los proyectos →", shuffle: "Mezclar" },
    en: { tag: "Projects", title: "A little taste of each", hint: "Hover, tap and discover", view: "View project →", all: "See all projects →", shuffle: "Shuffle" },
  }[lang];
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);
  const [lay, setLay] = useState<Lay[] | null>(null);
  const [rolls, setRolls] = useState(0);

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => e.isIntersecting && (setShown(true), io.disconnect()), { threshold: 0.2 });
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  const shuffle = () => { setLay(makeLayout()); setRolls((n) => n + 1); };

  const tile = "group relative block overflow-hidden border-4 border-ink bg-white shadow-[6px_6px_0_var(--color-ink)] md:absolute md:[left:var(--x)] md:[top:var(--y)] md:[width:var(--w)] rotate-(--r) hover:z-30 hover:rotate-0 hover:scale-110 focus-visible:z-30 focus-visible:scale-110";
  const label = "absolute inset-x-0 bottom-0 bg-ink/90 px-3 py-2 text-left text-paper transition duration-300 translate-y-0 md:translate-y-full md:group-hover:translate-y-0 md:group-focus-visible:translate-y-0 [@media(hover:none)]:translate-y-0";

  return (
    <section id="proyectos" className="bg-paper text-ink px-6 py-24">
      <div className="text-center">
        <p className="font-hand text-3xl text-[#e0234e]">{t.tag}</p>
        <h2 className="font-display text-5xl md:text-6xl leading-none">{t.title}</h2>
        <p className="mt-3 font-hand text-2xl opacity-80">{t.hint}</p>
      </div>

      <div ref={ref} className="mx-auto mt-12 grid max-w-5xl grid-cols-2 gap-5 md:relative md:block md:aspect-5/4">
        {picks.map((p, i) => (
          <a
            key={p.id}
            href={`/proyectos#${p.id}`}
            aria-label={p[lang]}
            className={`${tile} ${p.shape} ${p.mystery ? "bg-sun" : ""} ${shown ? "opacity-100 scale-100" : "opacity-0 scale-50"}`}
            style={{
              ["--x" as string]: lay ? lay[i].x : p.x, ["--y" as string]: lay ? lay[i].y : p.y, ["--w" as string]: p.w,
              ["--r" as string]: `${lay ? lay[i].r : p.r}deg`, aspectRatio: p.ratio, order: lay ? lay[i].o : i,
              transitionProperty: "left, top, rotate, scale, opacity, box-shadow",
              transitionDuration: lay ? "900ms" : "700ms", transitionTimingFunction: "cubic-bezier(.2,1.4,.4,1)",
              transitionDelay: shown ? `${i * (lay ? 70 : 110)}ms` : "0ms",
            }}
          >
            {p.mystery ? (
              <span className="absolute inset-0 grid place-items-center font-display text-7xl md:text-8xl">?</span>
            ) : (
              <img src={p.img} alt="" loading="lazy" draggable={false} className="absolute inset-0 h-full w-full object-cover" style={{ objectPosition: p.pos, transform: `scale(${p.zoom})` }} />
            )}
            {p.browser && (
              <span aria-hidden="true" className="absolute inset-x-0 top-0 flex h-5 items-center gap-1 border-b-4 border-ink bg-paper px-2">
                <i className="h-1.5 w-1.5 rounded-full bg-[#e0234e]" /><i className="h-1.5 w-1.5 rounded-full bg-sun" /><i className="h-1.5 w-1.5 rounded-full bg-[#3bb8a6]" />
              </span>
            )}
            <span className={label}>
              <span className="block font-display text-sm leading-tight md:text-base">{p[lang]}</span>
              <span className="block text-xs opacity-80">{lang === "es" ? p.tagEs : p.tagEn}{p.mystery ? "" : ` · ${t.view}`}</span>
            </span>
          </a>
        ))}
      </div>

      <div className="mt-14 flex flex-wrap items-center justify-center gap-4">
        <a href="/proyectos" className={`${btn} bg-sun text-ink`}>{t.all}</a>
        <button onClick={shuffle} className={`${btn} bg-bubble text-ink`}>
          <span className="mr-2 inline-block transition-transform duration-700" style={{ transform: `rotate(${rolls * 360}deg)` }} aria-hidden="true">🎲</span>{t.shuffle}
        </button>
      </div>
    </section>
  );
}

// Lugar para los próximos trabajos (se completa a medida que los vayamos cargando)
export function MoreProjects() {
  const { lang } = useLang();
  const cats = [
    ["/iconos/redes.png", "Redes y video", "Social & video"],
  ];
  return (
    <section id="mas" className="px-6 py-24">
      <h2 className="font-display text-5xl text-sun text-center">{lang === "es" ? "Más proyectos" : "More projects"}</h2>
      <p className="font-hand text-3xl text-bubble text-center mt-2 mb-12">{lang === "es" ? "Próximamente" : "Coming soon"}</p>
      <div className="mx-auto max-w-5xl grid grid-cols-2 md:grid-cols-3 gap-6">
        {cats.map(([emoji, es, en], i) => (
          <div key={es} className="rounded-3xl border-4 border-dashed border-paper/50 p-6 h-56 flex flex-col justify-between rotate-(--r)" style={{ ["--r" as string]: `${i % 2 ? 2 : -2}deg` }}>
            <img src={emoji} alt="" className="h-24 w-24 object-contain" />
            <span className="font-display text-2xl">{lang === "es" ? es : en}</span>
          </div>
        ))}
      </div>
    </section>
  );
}