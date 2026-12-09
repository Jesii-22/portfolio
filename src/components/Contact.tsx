import { useLang } from "../useLang";

type Link = { icon: string; label: string; href: string };
const wa = (n: string) => `https://wa.me/549${n}`;
const cards: { name: string; logo: string; bg: string; shadow?: boolean; es: string; en: string; links: Link[] }[] = [
  { name: "Jesi Marz", logo: "/logo.png", bg: "#ff9cc8", shadow: true, es: "Diseño, contenido y redes", en: "Design, content & social",
    links: [
      { icon: "/logos/whatsapp.png", label: "11 2644-4064", href: wa("1126444064") },
      { icon: "/logos/instagram.png", label: "@jesii.marz", href: "https://instagram.com/jesii.marz" },
      { icon: "/logos/gmail.png", label: "jesimarzeniuk@gmail.com", href: "mailto:jesimarzeniuk@gmail.com" },
    ] },
  { name: "MARTE estudio", logo: "/logos/marte.png", bg: "#f3e6cf", es: "Impresión 3D", en: "3D printing",
    links: [
      { icon: "/logos/whatsapp.png", label: "Jesi · 11 2644-4064", href: wa("1126444064") },
      { icon: "/logos/whatsapp.png", label: "Santiago · 11 3341-8563", href: wa("1133418563") },
      { icon: "/logos/instagram.png", label: "@marte.estudi0", href: "https://instagram.com/marte.estudi0" },
      { icon: "/logos/gmail.png", label: "mutuo.3d@gmail.com", href: "mailto:mutuo.3d@gmail.com" },
    ] },
  { name: "La Mancha Publicidad", logo: "/logos/lamancha.png", bg: "#ffc53d", es: "Gráfica y publicidad", en: "Graphic & advertising",
    links: [
      { icon: "/logos/whatsapp.png", label: "11 2644-4064", href: wa("1126444064") },
      { icon: "/logos/instagram.png", label: "@lamancha92.2", href: "https://instagram.com/lamancha92.2" },
      { icon: "/logos/gmail.png", label: "lamancha922@gmail.com", href: "mailto:lamancha922@gmail.com" },
    ] },
];

// Contacto dividido por sectores, cada uno con su logo
export default function Contact() {
  const { lang } = useLang();
  const t = {
    es: { title: "Contacto", open: "Abierta a nuevas oportunidades", phrase: "¿Tenés una idea? Hagamos que tome forma." },
    en: { title: "Contact", open: "Open to new opportunities", phrase: "Got an idea? Let's give it shape." },
  }[lang];
  return (
    <section id="contacto" className="bg-ink text-paper px-6 pt-24 pb-32">
      <div className="text-center">
        <h2 className="font-display text-6xl text-sun">{t.title}</h2>
        <div className="mt-4"><span className="badge badge-lg -rotate-2 border-4 border-paper bg-bubble px-5 py-4 font-display text-lg uppercase tracking-wide text-ink">✦ {t.open}</span></div>
        <p className="font-hand text-4xl mt-6">{t.phrase}</p>
      </div>
      <div className="mx-auto mt-14 grid max-w-6xl gap-8 md:grid-cols-3">
        {cards.map((c, i) => (
          <article key={c.name} className="card rounded-3xl border-4 border-paper text-ink shadow-[8px_8px_0_var(--color-sun)] rotate-(--r) transition duration-300 ease-[cubic-bezier(.3,1.8,.5,1)] hover:rotate-0 hover:-translate-y-2" style={{ background: c.bg, ["--r" as string]: `${i === 1 ? 1 : i === 0 ? -1.5 : 1.5}deg` }}>
            <div className="card-body p-6">
            <div className="grid h-36 place-items-center">
              <img src={c.logo} alt={c.name} className="max-h-full max-w-[80%] object-contain" style={c.shadow ? { filter: "drop-shadow(3px 3px 0 #1d1030)" } : undefined} />
            </div>
            <p className="mt-4 mb-4 text-center font-hand text-3xl">{c[lang]}</p>
            <ul className="mt-auto space-y-2">
              {c.links.map((l) => (
                <li key={l.href + l.label}>
                  <a href={l.href} target={l.href.startsWith("mailto") ? undefined : "_blank"} rel="noopener noreferrer" className="flex items-center gap-2 rounded-full border-4 border-ink bg-paper px-4 py-1 text-sm font-semibold break-all transition hover:-translate-y-0.5 hover:bg-white">
                    <img src={l.icon} alt="" aria-hidden="true" className="h-6 w-6 shrink-0 object-contain" />{l.label}
                  </a>
                </li>
              ))}
            </ul>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}