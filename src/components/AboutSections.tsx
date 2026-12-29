import { useEffect, useRef, useState } from "react";
import { useLang } from "../useLang";

// Devuelve true cuando el elemento entra en pantalla (una sola vez). Con "reducir movimiento" se muestra todo directo.
function useInView<T extends HTMLElement>(margin = "0px 0px -15% 0px") {
  const ref = useRef<T>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return setSeen(true);
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect(); } }, { rootMargin: margin });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return [ref, seen] as const;
}

// Tarjeta de experiencia: entra deslizándose y prende su puntito en la línea de tiempo
function WorkItem({ w, i, lang }: { w: any; i: number; lang: "es" | "en" }) {
  const [ref, seen] = useInView<HTMLLIElement>("0px 0px -20% 0px");
  return (
    <li ref={ref} className="relative pl-10 md:pl-12">
      <span className={`absolute left-[3px] top-7 h-5 w-5 rounded-full border-4 border-ink transition-all duration-500 ${seen ? "scale-100 bg-tangerine shadow-[0_0_0_6px_rgba(255,106,19,.25)]" : "scale-0 bg-paper"}`} style={{ transitionDelay: "150ms" }} />
      <div
        className={`bg-paper border-4 border-ink rounded-2xl p-5 shadow-[6px_6px_0_var(--color-ink)] transition-all duration-700 ease-[cubic-bezier(.2,1.2,.4,1)] ${seen ? "opacity-100 translate-x-0 rotate-0" : "opacity-0 -translate-x-10 -rotate-2"}`}
        style={{ transitionDelay: `${i * 60}ms` }}
      >
        <p className={`font-hand text-2xl transition-all duration-500 ${seen ? "opacity-100" : "opacity-0 translate-y-2"}`} style={{ transitionDelay: "350ms" }}>{w.when[lang]}</p>
        <h3 className="font-display text-2xl">{w.where}</h3>
        <p className="font-semibold">{w.role[lang]}</p>
        <p className="mt-1">{w.desc[lang]}</p>
      </div>
    </li>
  );
}

// Recorrido: experiencia y formación (resumen del CV)
export function Journey() {
  const { lang } = useLang();
  const work = [
    { when: { es: "2022 — hoy", en: "2022 — present" }, where: "Coopteba Matanza",
      role: { es: "Prensa, comunicación, diseño y asistencia de dirección", en: "Press, communication, design and executive assistance" },
      desc: { es: "Agenda y coordinación institucional, contenidos gráficos y audiovisuales para difusión, y mantenimiento del sitio web.", en: "Agenda and institutional coordination, graphic and audiovisual content, and website maintenance." } },
    { when: { es: "2019 — hoy", en: "2019 — present" }, where: "La Mancha Publicidad",
      role: { es: "Diseñadora multimedia y atención al cliente", en: "Multimedia designer & client care" },
      desc: { es: "Trato directo con clientes, presupuestos y coordinación de entregas.", en: "Direct client contact, quotes and delivery coordination." } },
    { when: { es: "Mar 2024 — Oct 2025", en: "Mar 2024 — Oct 2025" }, where: "Thunder Fitness Club",
      role: { es: "Social media manager y coordinación operativa", en: "Social media manager & operations" },
      desc: { es: "Gestión de contenidos y comunidad, estadísticas y optimización de pauta.", en: "Content and community management, analytics and ad optimization." } },
  ];
  const edu = [
    { when: "2020 — " + (lang === "es" ? "hoy" : "present"), what: lang === "es" ? "Lic. en Tecnología Multimedial" : "BA in Multimedia Technology", where: "Universidad Maimónides" },
    { when: "2020", what: lang === "es" ? "Bachiller en Ciencias Sociales" : "High school diploma in Social Sciences", where: "Inst. Educacional Estrada" },
  ];
  // progreso de la línea de tiempo (0 a 1) según cuánto bajaste
  const line = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [eduRef, eduIn] = useInView<HTMLDivElement>();
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return setProgress(1);
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = line.current?.getBoundingClientRect();
      if (!r) return;
      const p = (innerHeight * 0.75 - r.top) / r.height;
      setProgress(Math.max(0, Math.min(1, p)));
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    return () => { removeEventListener("scroll", onScroll); removeEventListener("resize", onScroll); cancelAnimationFrame(raf); };
  }, []);
  return (
    <section className="bg-sun text-ink px-6 py-24">
      <div className="mx-auto max-w-5xl grid md:grid-cols-[1.4fr_1fr] gap-12">
        <div>
          <h2 className="font-display text-5xl mb-8">{lang === "es" ? "Experiencia" : "Experience"}</h2>
          <div ref={line} className="relative">
            {/* Línea de tiempo: se va dibujando con el scroll */}
            <span className="absolute left-[11px] top-2 bottom-2 w-1 rounded-full bg-ink/15" />
            <span className="absolute left-[11px] top-2 w-1 origin-top rounded-full bg-ink" style={{ height: `calc((100% - 1rem) * ${progress})` }} />
            <ul className="space-y-6">
              {work.map((w, i) => <WorkItem key={w.where} w={w} i={i} lang={lang} />)}
            </ul>
          </div>
        </div>
        <div ref={eduRef}>
          <h2 className="font-display text-5xl mb-8">{lang === "es" ? "Formación" : "Education"}</h2>
          <ul className="space-y-6">
            {edu.map((e, i) => (
              <li
                key={e.what}
                className={`bg-bubble border-4 border-ink rounded-2xl p-5 shadow-[6px_6px_0_var(--color-ink)] transition-all duration-700 ease-[cubic-bezier(.2,1.5,.4,1)] ${eduIn ? "opacity-100 translate-x-0 rotate-0" : "opacity-0 translate-x-12 rotate-6"}`}
                style={{ transitionDelay: `${200 + i * 180}ms` }}
              >
                <p className="font-hand text-2xl">{e.when}</p>
                <h3 className="font-display text-xl">{e.what}</h3>
                <p>{e.where}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

// [nombre, archivo del logo en /logos/apps/ (o sigla si todavía no hay logo)]
type App = [string, string];
const groups: { es: string; en: string; d: { es: string; en: string }; apps: App[] }[] = [
  { es: "Diseño y multimedia", en: "Design & multimedia",
    d: { es: "Piezas gráficas, edición de video, interfaces y prototipos. También fotografía y realización audiovisual.", en: "Graphic pieces, video editing, interfaces and prototypes. Also photography and audiovisual production." },
    apps: [["Photoshop", "photoshop"], ["Illustrator", "illustrator"], ["Premiere", "premiere"], ["After Effects", "after-effects"], ["Figma", "figma"], ["Adobe XD", "xd"], ["Adobe Express", "adobe-express"], ["Canva", "canva"]] },
  { es: "Desarrollo y web", en: "Development & web",
    d: { es: "Maquetación responsive y sitios con HTML, CSS, JavaScript, React y Next.js, además de WordPress.", en: "Responsive layouts and sites with HTML, CSS, JavaScript, React and Next.js, plus WordPress." },
    apps: [["HTML5", "html"], ["CSS3", "css"], ["JavaScript", "javascript"], ["React", "react"], ["Next.js", "nextjs"], ["WordPress", "wordpress"]] },
  { es: "IA y estrategia digital", en: "AI & digital strategy",
    d: { es: "IA generativa dentro del proceso creativo, video con IA y pauta publicitaria en Meta Ads.", en: "Generative AI in the creative process, AI video and Meta Ads campaigns." },
    apps: [["Gemini", "gemini"], ["ChatGPT", "chatgpt"], ["Claude", "claude"], ["CapCut", "capcut"], ["Meta Ads", "meta"]] },
  { es: "Gestión y productividad", en: "Management & productivity",
    d: { es: "Agenda, documentación y organización de proyectos, con metodologías ágiles (Scrum/Kanban).", en: "Agenda, documentation and project organization, with agile methods (Scrum/Kanban)." },
    apps: [["Word", "word"], ["Excel", "excel"], ["PowerPoint", "powerpoint"], ["Google Workspace", "google-workspace"], ["Trello", "trello"], ["Notion", "notion"]] },
];
// Siglas cortas (con mayúscula) = todavía sin logo: se muestra la sigla
const hasLogo = (f: string) => f === f.toLowerCase();

// Título que entra letra por letra
function LetterTitle({ text, show }: { text: string; show: boolean }) {
  return (
    <h2 className="font-display text-5xl md:text-6xl text-center text-sun" aria-label={text}>
      {text.split(" ").map((word, w, all) => {
        const before = all.slice(0, w).join("").length + w; // letras anteriores, para el retraso
        return (
          <span key={w} aria-hidden="true">
            <span className="inline-block whitespace-nowrap">
            {[...word].map((ch, i) => (
              <span
                key={i}
                className={`inline-block transition-all duration-500 ease-[cubic-bezier(.2,1.6,.4,1)] ${show ? "opacity-100 translate-y-0 rotate-0" : "opacity-0 translate-y-6 -rotate-12"}`}
                style={{ transitionDelay: `${(before + i) * 35}ms` }}
              >
                {ch}
              </span>
            ))}
            </span>
            {w < all.length - 1 && " "}
          </span>
        );
      })}
    </h2>
  );
}

// Un grupo de herramientas: la tarjeta aparece y los logos se van "pegando" uno tras otro
function SkillGroup({ g, lang }: { g: (typeof groups)[number]; lang: "es" | "en" }) {
  const [ref, seen] = useInView<HTMLDivElement>();
  return (
    <div ref={ref} className={`rounded-3xl border-4 border-paper/30 p-6 transition-all duration-700 ${seen ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
      <h3 className="font-display text-3xl">{g[lang]}</h3>
      <p className="mt-2 mb-6 opacity-90">{g.d[lang]}</p>
      <ul className="flex flex-wrap gap-x-4 gap-y-5">
        {g.apps.map(([name, file], i) => (
          <li
            key={name}
            className={`group flex w-20 flex-col items-center gap-2 text-center transition-all duration-500 ease-[cubic-bezier(.2,1.8,.4,1)] ${seen ? "opacity-100 scale-100 rotate-0" : "opacity-0 scale-0 -rotate-45"}`}
            style={{ transitionDelay: `${300 + i * 70}ms` }}
          >
            <span className="relative">
              <span className="grid h-16 w-16 place-items-center overflow-hidden rounded-2xl border-4 border-paper bg-white p-1 font-display text-2xl text-ink transition duration-300 ease-[cubic-bezier(.3,1.8,.5,1)] group-hover:-translate-y-2 group-hover:-rotate-8 group-hover:scale-110 group-hover:border-sun group-hover:shadow-[0_8px_0_var(--color-sun)]">
                {hasLogo(file) ? <img src={`/logos/apps/${file}.png`} alt="" loading="lazy" className="h-full w-full object-contain" /> : file}
              </span>
              {/* destello al pasar el mouse */}
              <span aria-hidden="true" className="pointer-events-none absolute -right-2 -top-3 scale-0 text-xl text-sun opacity-0 drop-shadow-[0_0_6px_#ffc53d] transition duration-300 group-hover:scale-100 group-hover:rotate-45 group-hover:opacity-100">✦</span>
              <span aria-hidden="true" className="pointer-events-none absolute -bottom-1 -left-3 scale-0 text-sm text-bubble opacity-0 drop-shadow-[0_0_6px_#ff9cc8] transition delay-75 duration-300 group-hover:scale-100 group-hover:opacity-100">✦</span>
            </span>
            <span className="text-xs leading-tight transition group-hover:text-sun">{name}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Skills() {
  const { lang } = useLang();
  const [ref, seen] = useInView<HTMLDivElement>();
  return (
    <section className="bg-ink text-paper px-6 py-24">
      <div ref={ref}>
        <LetterTitle text={lang === "es" ? "Habilidades técnicas" : "Technical skills"} show={seen} />
        <p className={`font-hand text-3xl text-center text-bubble mt-2 mb-12 transition-all duration-700 ${seen ? "opacity-100" : "opacity-0 translate-y-3"}`} style={{ transitionDelay: "700ms" }}>
          {lang === "es" ? "Las herramientas con las que trabajo" : "The tools I work with"}
        </p>
      </div>
      <div className="mx-auto max-w-5xl grid md:grid-cols-2 gap-8">
        {groups.map((g) => <SkillGroup key={g.es} g={g} lang={lang} />)}
      </div>
    </section>
  );
}

// Playlist de Spotify: "Lo que escucho mientras diseño".
// Si alguien toca el reproductor, se apaga la música de fondo para que no suenen las dos juntas.
const PLAYLIST = "37i9dQZF1EIY7oh4Qh01nW";
export function Playlist() {
  const { lang } = useLang();
  const frame = useRef<HTMLIFrameElement>(null);
  const [ref, seen] = useInView<HTMLDivElement>();
  useEffect(() => {
    // al hacer clic dentro del reproductor, la ventana pierde el foco y el foco pasa al iframe
    const onBlur = () => setTimeout(() => {
      if (document.activeElement === frame.current) window.dispatchEvent(new Event("music-pause"));
    }, 0);
    addEventListener("blur", onBlur);
    return () => removeEventListener("blur", onBlur);
  }, []);
  const t = {
    es: { title: "Lo que escucho mientras diseño", sub: "Mi banda sonora creativa", note: "Sin sesión de Spotify se escuchan 30 segundos de cada tema." },
    en: { title: "What I listen to while I design", sub: "My creative soundtrack", note: "Without a Spotify session you hear 30 seconds of each song." },
  }[lang];
  return (
    <section className="bg-bubble text-ink px-6 py-24">
      <div ref={ref} className="mx-auto grid max-w-5xl items-center gap-10 md:grid-cols-[1fr_1.2fr]">
        <div className="text-center md:text-left">
          <h2 className="font-display text-5xl leading-none md:text-6xl">{t.title}</h2>
          <p className="mt-3 font-hand text-3xl"><span className="twinkle">♪</span> {t.sub}</p>
          <p className="mt-6 text-sm opacity-70">{t.note}</p>
        </div>
        <div className={`relative transition-all duration-700 ease-[cubic-bezier(.2,1.4,.4,1)] ${seen ? "opacity-100 rotate-2" : "opacity-0 translate-y-10 rotate-6"}`}>
          <div className="overflow-hidden rounded-3xl border-4 border-ink bg-ink shadow-[8px_8px_0_var(--color-ink)]">
            <iframe
              ref={frame}
              title={t.title}
              src={`https://open.spotify.com/embed/playlist/${PLAYLIST}?utm_source=generator&theme=0`}
              width="100%"
              height="352"
              loading="lazy"
              allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
              className="block"
            />
          </div>
          <span aria-hidden="true" className="twinkle absolute -left-4 -top-5 text-4xl text-sun drop-shadow-[0_0_8px_#ffc53d]">✦</span>
          <span aria-hidden="true" className="twinkle absolute -bottom-4 -right-3 text-2xl text-paper drop-shadow-[0_0_6px_#fff] [--d:1.2s]">✦</span>
        </div>
      </div>
    </section>
  );
}

// Lo que hace fuera de la pantalla (se menciona, no se muestra)
// Contacto chiquito y delicado (cierre de Sobre mí y de Proyectos)
const myContact = [
  { icon: "/logos/whatsapp.png", label: "11 2644-4064", href: "https://wa.me/5491126444064" },
  { icon: "/logos/instagram.png", label: "@jesii.marz", href: "https://instagram.com/jesii.marz" },
  { icon: "/logos/gmail.png", label: "jesimarzeniuk@gmail.com", href: "mailto:jesimarzeniuk@gmail.com" },
];
function ContactLinks({ say }: { say: string }) {
  return (
    <>
      <p className="font-display text-lg">{say}</p>
      <div className="mt-3 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm opacity-80">
        {myContact.map((c) => (
          <a key={c.href} href={c.href} target={c.href.startsWith("http") ? "_blank" : undefined} rel="noopener"
            className="inline-flex items-center gap-1.5 underline-offset-4 transition hover:opacity-100 hover:underline">
            <img src={c.icon} alt="" className="h-4 w-4 object-contain" />{c.label}
          </a>
        ))}
      </div>
    </>
  );
}

export function ContactLine() {
  const { lang } = useLang();
  return (
    <section className="bg-paper px-6 pb-28 pt-14 text-center text-ink">
      <ContactLinks say={lang === "es" ? "Hablemos" : "Let's talk"} />
    </section>
  );
}

export function Passion() {
  const { lang } = useLang();
  const t = {
    es: { p: "Fuera de la pantalla también coso: prendas, vestidos, carteras....", say: "Hablemos" },
    en: { p: "Away from the screen I also sew: clothes, dresses, bags and a bit of leather.", say: "Let's talk" },
  }[lang];
  return (
    <section className="bg-paper px-6 pb-28 pt-14 text-center text-ink">
      <p className="font-hand text-2xl opacity-80">✂︎ {t.p}</p>
      <div className="mx-auto my-8 h-px w-24 bg-ink/20" />
      <ContactLinks say={t.say} />
    </section>
  );
}

// Disponibilidad laboral
export function Availability() {
  const { lang } = useLang();
  const t = {
    es: { tag: "Abierta a nuevas oportunidades", p: "Trabajo de manera freelance en contenido, diseño y más. Si tenés un proyecto, una marca o una idea, escribime.", phrase: "Las ideas toman forma cuando alguien se anima a empezarlas.", cta: "Escribime →", cv: "Descargar CV ↓", brief: "Contame tu proyecto ✦" },
    en: { tag: "Open to new opportunities", p: "I work freelance on content, design and more. If you have a project, a brand or an idea, write to me.", phrase: "Ideas take shape when someone dares to start them.", cta: "Write to me →", cv: "Download CV ↓", brief: "Tell me your project ✦" },
  }[lang];
  return (
    <section className="bg-sky text-ink px-6 py-24 text-center">
      <span className="strass badge badge-lg h-auto max-w-full -rotate-2 border-4 border-ink bg-sun px-5 py-2 font-display text-base leading-tight uppercase tracking-wide md:text-lg text-ink shadow-[4px_4px_0_var(--color-ink)]"><span className="twinkle relative z-2">✦</span> {t.tag}</span>
      <p className="mx-auto mt-8 max-w-[48ch] text-xl leading-relaxed">{t.p}</p>
      <p className="font-hand text-4xl mt-6">{t.phrase}</p>
      <div className="mt-8 flex flex-wrap justify-center gap-4">
        <button type="button" data-brief className="inline-block rounded-full border-4 border-ink bg-sun px-6 py-2 font-display text-lg text-ink shadow-[4px_4px_0_var(--color-ink)] transition hover:-translate-y-1 hover:-rotate-1">{t.brief}</button>
        <a href="/#contacto" className="inline-block rounded-full border-4 border-ink bg-bubble px-6 py-2 font-display text-lg shadow-[4px_4px_0_var(--color-ink)] transition hover:-translate-y-1 hover:rotate-1">{t.cta}</a>
        <a href="/cv-jesica-marz.pdf" download className="strass [--d:3s] inline-block rounded-full border-4 border-ink bg-paper px-6 py-2 font-display text-lg shadow-[4px_4px_0_var(--color-ink)] transition hover:-translate-y-1 hover:-rotate-1">{t.cv}</a>
      </div>
    </section>
  );
}