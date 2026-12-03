import { useLang } from "../useLang";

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
  return (
    <section className="bg-sun text-ink px-6 py-24">
      <div className="mx-auto max-w-5xl grid md:grid-cols-[1.4fr_1fr] gap-12">
        <div>
          <h2 className="font-display text-5xl mb-8">{lang === "es" ? "Experiencia" : "Experience"}</h2>
          <ul className="space-y-6">
            {work.map((w) => (
              <li key={w.where} className="bg-paper border-4 border-ink rounded-2xl p-5 shadow-[6px_6px_0_var(--color-ink)]">
                <p className="font-hand text-2xl">{w.when[lang]}</p>
                <h3 className="font-display text-2xl">{w.where}</h3>
                <p className="font-semibold">{w.role[lang]}</p>
                <p className="mt-1">{w.desc[lang]}</p>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="font-display text-5xl mb-8">{lang === "es" ? "Formación" : "Education"}</h2>
          <ul className="space-y-6">
            {edu.map((e) => (
              <li key={e.what} className="bg-bubble border-4 border-ink rounded-2xl p-5 shadow-[6px_6px_0_var(--color-ink)]">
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

// [sigla, nombre, color de la sigla, fondo]
type App = [string, string, string, string];
const groups: { es: string; en: string; d: { es: string; en: string }; apps: App[] }[] = [
  { es: "Diseño y multimedia", en: "Design & multimedia",
    d: { es: "Piezas gráficas, edición de video, interfaces y prototipos. También fotografía y realización audiovisual.", en: "Graphic pieces, video editing, interfaces and prototypes. Also photography and audiovisual production." },
    apps: [["Ps", "Photoshop", "#31A8FF", "#001E36"], ["Ai", "Illustrator", "#FF9A00", "#330000"], ["Pr", "Premiere", "#9999FF", "#00005B"], ["Ae", "After Effects", "#D291FF", "#00005B"], ["Fg", "Figma", "#fff", "#F24E1E"], ["Xd", "Adobe XD", "#FF61F6", "#470137"], ["Cv", "Canva", "#fff", "#00C4CC"]] },
  { es: "Desarrollo y web", en: "Development & web",
    d: { es: "Maquetación responsive y sitios con HTML, CSS, JavaScript, React y Next.js, además de WordPress.", en: "Responsive layouts and sites with HTML, CSS, JavaScript, React and Next.js, plus WordPress." },
    apps: [["H5", "HTML5", "#fff", "#E34F26"], ["C3", "CSS3", "#fff", "#1572B6"], ["JS", "JavaScript", "#000", "#F7DF1E"], ["Re", "React", "#61DAFB", "#20232A"], ["Nx", "Next.js", "#fff", "#000"], ["Wp", "WordPress", "#fff", "#21759B"]] },
  { es: "IA y estrategia digital", en: "AI & digital strategy",
    d: { es: "IA generativa dentro del proceso creativo, video con IA y pauta publicitaria en Meta Ads.", en: "Generative AI in the creative process, AI video and Meta Ads campaigns." },
    apps: [["Ge", "Gemini", "#fff", "linear-gradient(135deg,#4285F4,#9B72CB,#D96570)"], ["Ch", "ChatGPT", "#fff", "#10A37F"], ["Mj", "Midjourney", "#000", "#fff"], ["Cc", "CapCut", "#fff", "#000"], ["Me", "Meta Ads", "#fff", "#0866FF"]] },
  { es: "Gestión y productividad", en: "Management & productivity",
    d: { es: "Agenda, documentación y organización de proyectos, con metodologías ágiles (Scrum/Kanban).", en: "Agenda, documentation and project organization, with agile methods (Scrum/Kanban)." },
    apps: [["W", "Word", "#fff", "#2B579A"], ["X", "Excel", "#fff", "#217346"], ["P", "PowerPoint", "#fff", "#D24726"], ["G", "Google Workspace", "#fff", "#4285F4"], ["Tr", "Trello", "#fff", "#0052CC"], ["No", "Notion", "#000", "#fff"]] },
];

export function Skills() {
  const { lang } = useLang();
  return (
    <section className="bg-ink text-paper px-6 py-24">
      <h2 className="font-display text-5xl md:text-6xl text-center text-sun">{lang === "es" ? "Habilidades técnicas" : "Technical skills"}</h2>
      <p className="font-hand text-3xl text-center text-bubble mt-2 mb-12">{lang === "es" ? "Las herramientas con las que trabajo" : "The tools I work with"}</p>
      <div className="mx-auto max-w-5xl grid md:grid-cols-2 gap-8">
        {groups.map((g) => (
          <div key={g.es} className="rounded-3xl border-4 border-paper/30 p-6">
            <h3 className="font-display text-3xl">{g[lang]}</h3>
            <p className="mt-2 mb-6 opacity-90">{g.d[lang]}</p>
            <ul className="flex flex-wrap gap-x-4 gap-y-5">
              {g.apps.map(([abbr, name, fg, bg]) => (
                <li key={name} className="flex w-20 flex-col items-center gap-2 text-center">
                  <span className="grid h-16 w-16 place-items-center rounded-2xl border-4 border-paper font-display text-2xl transition duration-300 ease-[cubic-bezier(.3,1.8,.5,1)] hover:-rotate-6 hover:scale-110" style={{ background: bg, color: fg }}>{abbr}</span>
                  <span className="text-xs leading-tight">{name}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

// Lo que hace fuera de la pantalla (se menciona, no se muestra)
export function Passion() {
  const { lang } = useLang();
  const t = {
    es: { title: "Fuera de la pantalla", p: "También coso: me hago mis propias prendas, vestidos y carteras, e hice un curso de marroquinería en cuero. No es lo que muestro acá, pero es parte de cómo pienso y creo.", a: "Ver proyectos →", b: "Contacto" },
    en: { title: "Away from the screen", p: "I also sew: I make my own clothes, dresses and bags, and I took a leather goods course. It's not what I show here, but it's part of how I think and create.", a: "See projects →", b: "Contact" },
  }[lang];
  const btn = "inline-block font-display text-lg border-4 border-ink rounded-full px-6 py-2 shadow-[4px_4px_0_var(--color-ink)] transition hover:-translate-y-1 hover:rotate-1";
  return (
    <section className="bg-bubble text-ink px-6 py-24 text-center">
      <p className="text-6xl">🧵 👜</p>
      <h2 className="font-display text-5xl mt-4">{t.title}</h2>
      <p className="mx-auto mt-4 max-w-[52ch] text-xl leading-relaxed">{t.p}</p>
      <div className="mt-8 flex flex-wrap justify-center gap-4">
        <a href="/proyectos" className={`${btn} bg-sun`}>{t.a}</a>
        <a href="/#contacto" className={`${btn} bg-paper`}>{t.b}</a>
      </div>
    </section>
  );
}

// Disponibilidad laboral
export function Availability() {
  const { lang } = useLang();
  const t = {
    es: { tag: "Abierta a nuevas oportunidades", p: "Trabajo de manera freelance en contenido, diseño y más. Si tenés un proyecto, una marca o una idea, escribime.", phrase: "Las ideas toman forma cuando alguien se anima a empezarlas.", cta: "Escribime →" },
    en: { tag: "Open to new opportunities", p: "I work freelance on content, design and more. If you have a project, a brand or an idea, write to me.", phrase: "Ideas take shape when someone dares to start them.", cta: "Write to me →" },
  }[lang];
  return (
    <section className="bg-sky text-ink px-6 py-24 text-center">
      <span className="badge badge-lg -rotate-2 border-4 border-ink bg-sun px-5 py-4 font-display text-lg uppercase tracking-wide text-ink shadow-[4px_4px_0_var(--color-ink)]">✦ {t.tag}</span>
      <p className="mx-auto mt-8 max-w-[48ch] text-xl leading-relaxed">{t.p}</p>
      <p className="font-hand text-4xl mt-6">{t.phrase}</p>
      <a href="/#contacto" className="mt-8 inline-block rounded-full border-4 border-ink bg-bubble px-6 py-2 font-display text-lg shadow-[4px_4px_0_var(--color-ink)] transition hover:-translate-y-1 hover:rotate-1">{t.cta}</a>
    </section>
  );
}