import { useEffect, useRef, useState } from "react";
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

// Una fila de contacto que aparece con un fundido suave cuando llega a la pantalla
function Row({ c, i, lang }: { c: (typeof cards)[number]; i: number; lang: "es" | "en" }) {
  const ref = useRef<HTMLElement>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current!;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return setSeen(true);
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect(); } }, { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <article ref={ref} style={{ transitionDelay: `${i * 120}ms` }}
      className={`card card-side flex-col items-center gap-5 text-center sm:text-left rounded-none border-t border-ink/15 bg-transparent py-10 transition duration-700 ease-out sm:flex-row sm:items-center ${seen ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"}`}>
      <div className="flex h-24 w-48 shrink-0 items-center justify-center sm:w-56">
        <img src={c.logo} alt={c.name} className="h-auto max-h-24 w-auto max-w-full object-contain" style={c.shadow ? { filter: "drop-shadow(2px 2px 0 #1d1030)" } : undefined} />
      </div>
      <div className="card-body w-full items-center gap-3 p-0 sm:items-start">
        <p className="flex items-center justify-center gap-2 font-hand text-2xl sm:justify-start">
          <span className="h-2.5 w-2.5 rounded-full" style={{ background: c.bg === "#f3e6cf" ? "#3b38c9" : c.bg }} />{c[lang]}
        </p>
        <ul className="flex flex-col items-center gap-2 text-[15px] sm:flex-row sm:flex-wrap sm:items-start sm:gap-x-7">
          {c.links.map((l) => (
            <li key={l.href + l.label}>
              <a href={l.href} target={l.href.startsWith("mailto") ? undefined : "_blank"} rel="noopener noreferrer"
                className="inline-flex items-center gap-2 break-all underline-offset-4 opacity-85 transition hover:opacity-100 hover:underline">
                <img src={l.icon} alt="" aria-hidden="true" className="h-[18px] w-[18px] shrink-0 object-contain" />{l.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}

// Contacto por sectores, en lista limpia: cada fila aparece de a una al bajar
export default function Contact() {
  const { lang } = useLang();
  const t = {
    es: { title: "Contacto", open: "Abierta a nuevas oportunidades", phrase: "¿Tenés una idea? Hagamos que tome forma.", brief: "¿Arrancamos tu proyecto? ✦", briefSub: "Respondé unas preguntitas y me llega todo por WhatsApp" },
    en: { title: "Contact", open: "Open to new opportunities", phrase: "Got an idea? Let's give it shape.", brief: "Shall we start your project? ✦", briefSub: "Answer a few quick questions and it all reaches me on WhatsApp" },
  }[lang];
  return (
    <section id="contacto" className="bg-paper px-6 pb-28 pt-24 text-ink">
      <div className="mx-auto max-w-4xl text-center">
        <span className="badge border border-ink/30 bg-transparent px-3 py-3 text-xs uppercase tracking-[.2em]"><span className="twinkle text-tangerine">✦</span> {t.open}</span>
        <h2 className="mt-5 font-display text-6xl md:text-7xl">{t.title}</h2>
        <p className="mt-3 font-hand text-3xl opacity-80">{t.phrase}</p>
        {/* abre el brief para clientes (BriefModal) */}
        <button type="button" data-brief className="strass mt-8 rounded-full border-4 border-ink bg-sun px-8 py-4 font-display text-xl text-ink shadow-[6px_6px_0_var(--color-ink)] transition hover:-translate-y-1 hover:-rotate-1 md:text-2xl">{t.brief}</button>
        <p className="mt-3 text-sm opacity-70">{t.briefSub}</p>
      </div>
      <div className="mx-auto mt-14 max-w-4xl border-b border-ink/15">
        {cards.map((c, i) => <Row key={c.name} c={c} i={i} lang={lang} />)}
      </div>
    </section>
  );
}
