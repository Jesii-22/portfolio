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
              {g.apps.map(([name, file]) => (
                <li key={name} className="flex w-20 flex-col items-center gap-2 text-center">
                  <span className="grid h-16 w-16 place-items-center overflow-hidden rounded-2xl border-4 border-paper bg-white p-1 font-display text-2xl text-ink transition duration-300 ease-[cubic-bezier(.3,1.8,.5,1)] hover:-rotate-6 hover:scale-110">
                    {hasLogo(file) ? <img src={`/logos/apps/${file}.png`} alt="" loading="lazy" className="h-full w-full object-contain" /> : file}
                  </span>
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
    es: { p: "Fuera de la pantalla también coso: prendas, vestidos, carteras y algo de cuero.", say: "Hablemos" },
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
    es: { tag: "Abierta a nuevas oportunidades", p: "Trabajo de manera freelance en contenido, diseño y más. Si tenés un proyecto, una marca o una idea, escribime.", phrase: "Las ideas toman forma cuando alguien se anima a empezarlas.", cta: "Escribime →", cv: "Descargar CV ↓" },
    en: { tag: "Open to new opportunities", p: "I work freelance on content, design and more. If you have a project, a brand or an idea, write to me.", phrase: "Ideas take shape when someone dares to start them.", cta: "Write to me →", cv: "Download CV ↓" },
  }[lang];
  return (
    <section className="bg-sky text-ink px-6 py-24 text-center">
      <span className="badge badge-lg h-auto max-w-full -rotate-2 border-4 border-ink bg-sun px-5 py-2 font-display text-base leading-tight uppercase tracking-wide md:text-lg text-ink shadow-[4px_4px_0_var(--color-ink)]">✦ {t.tag}</span>
      <p className="mx-auto mt-8 max-w-[48ch] text-xl leading-relaxed">{t.p}</p>
      <p className="font-hand text-4xl mt-6">{t.phrase}</p>
      <div className="mt-8 flex flex-wrap justify-center gap-4">
        <a href="/#contacto" className="inline-block rounded-full border-4 border-ink bg-bubble px-6 py-2 font-display text-lg shadow-[4px_4px_0_var(--color-ink)] transition hover:-translate-y-1 hover:rotate-1">{t.cta}</a>
        <a href="/cv-jesica-marz.pdf" download className="inline-block rounded-full border-4 border-ink bg-paper px-6 py-2 font-display text-lg shadow-[4px_4px_0_var(--color-ink)] transition hover:-translate-y-1 hover:-rotate-1">{t.cv}</a>
      </div>
    </section>
  );
}