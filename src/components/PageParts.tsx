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
          <div className="aspect-[3/4] bg-sky grid place-items-center font-hand text-2xl">{t.photo}</div>
        </div>
      </div>
    </section>
  );
}

// Proyecto destacado del inicio, lleva a Proyectos
export function ProjectsTeaser() {
  const { lang } = useLang();
  const t = {
    es: { tag: "Proyecto destacado", title: "Sushi Vegano", p: "Una marca de sushi vegano de punta a punta: logo, packaging, stickers, indumentaria, afiches y posteos.", more: "Ver todos los proyectos →" },
    en: { tag: "Featured project", title: "Sushi Vegano", p: "A vegan sushi brand end to end: logo, packaging, stickers, uniform, posters and social posts.", more: "See all projects →" },
  }[lang];
  return (
    <section id="proyectos" className="bg-[#cfe6b4] text-[#1e6b36] px-6 py-24">
      <div className="mx-auto max-w-5xl grid md:grid-cols-2 gap-12 items-center">
        <a href="/proyectos#sushi" className="block -rotate-2 border-4 border-ink bg-paper p-3 shadow-[8px_8px_0_var(--color-ink)] transition duration-300 ease-[cubic-bezier(.3,1.8,.5,1)] hover:rotate-0 hover:scale-105">
          <img src="/trabajos/sushi-vegano/mesa.jpg" alt="Sushi Vegano" className="w-full h-auto block" />
        </a>
        <div>
          <p className="font-hand text-3xl">{t.tag}</p>
          <h2 className="font-display text-6xl leading-none">{t.title}</h2>
          <p className="text-lg mt-4">{t.p}</p>
          <a href="/proyectos" className={`${btn} bg-sun text-ink mt-8`}>{t.more}</a>
        </div>
      </div>
    </section>
  );
}

// Lugar para los próximos trabajos (se completa a medida que los vayamos cargando)
export function MoreProjects() {
  const { lang } = useLang();
  const cats = [
    ["🧊", "MARTE 3D", "MARTE 3D"], ["💻", "Web y UI", "Web & UI"], ["🪧", "Cartelería", "Signage"],
    ["📱", "Redes", "Social"], ["🎬", "Multimedial", "Multimedia"],
  ];
  return (
    <section id="mas" className="px-6 py-24">
      <h2 className="font-display text-5xl text-sun text-center">{lang === "es" ? "Más proyectos" : "More projects"}</h2>
      <p className="font-hand text-3xl text-bubble text-center mt-2 mb-12">{lang === "es" ? "Próximamente" : "Coming soon"}</p>
      <div className="mx-auto max-w-5xl grid grid-cols-2 md:grid-cols-3 gap-6">
        {cats.map(([emoji, es, en], i) => (
          <div key={es} className="rounded-3xl border-4 border-dashed border-paper/50 p-6 h-56 flex flex-col justify-between rotate-(--r)" style={{ ["--r" as string]: `${i % 2 ? 2 : -2}deg` }}>
            <span className="text-6xl">{emoji}</span>
            <span className="font-display text-2xl">{lang === "es" ? es : en}</span>
          </div>
        ))}
      </div>
    </section>
  );
}