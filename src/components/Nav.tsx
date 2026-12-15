import { useEffect, useState } from "react";
import { useLang } from "../useLang";

const links = [
  { href: "/", es: "Inicio", en: "Home" },
  { href: "/proyectos", es: "Proyectos", en: "Projects" },
  { href: "/sobre-mi", es: "Sobre mí", en: "About" },
  { href: "/#contacto", es: "Contacto", en: "Contact" },
] as const;

// Proyectos agrupados por rubro (cada uno lleva a su sección en Proyectos)
const rubros: { es: string; en: string; items: { href: string; label: string }[] }[] = [
  { es: "Identidad visual", en: "Brand identity", items: [{ href: "/proyectos#sushi", label: "Sushi Vegano" }] },
  { es: "Redes y video", en: "Social & video", items: [{ href: "/proyectos#redes", label: "CG Asesor Inmobiliario · MARTE" }] },
  { es: "Web y UX/UI", en: "Web & UX/UI", items: [{ href: "/proyectos#palabreandonos", label: "Palabreándonos" }, { href: "/proyectos#underrock", label: "UnderRock" }] },
  { es: "Gráfica y cartelería", en: "Signage & print", items: [{ href: "/proyectos#grafica", label: "Carteles, vidrieras, vinilos, vehículos" }] },
  { es: "Campañas y editorial", en: "Campaigns & editorial", items: [{ href: "/proyectos#moda", label: "El verdadero precio del estilo" }, { href: "/proyectos#amor-moderno", label: "Amor moderno" }] },
  { es: "Impresión 3D", en: "3D printing", items: [{ href: "/proyectos#marte", label: "MARTE estudio" }] },
];

const contact = [
  { icon: "/logos/whatsapp.png", label: "11 2644-4064", href: "https://wa.me/5491126444064" },
  { icon: "/logos/instagram.png", label: "@jesii.marz", href: "https://instagram.com/jesii.marz" },
  { icon: "/logos/gmail.png", label: "jesimarzeniuk@gmail.com", href: "mailto:jesimarzeniuk@gmail.com" },
];

// Compu: barra arriba al centro + ☰ para ver los proyectos por rubro.
// Celular: solo un botoncito 🧿 ☰ arriba a la izquierda que abre el menú a pantalla completa.
export default function Nav() {
  const { lang } = useLang();
  const [path, setPath] = useState("");
  const [open, setOpen] = useState(false);
  useEffect(() => setPath(location.pathname.replace(/\/$/, "") || "/"), []);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const t = lang === "es"
    ? { menu: "Abrir menú", close: "Cerrar menú", byField: "Proyectos por rubro", say: "Hablemos" }
    : { menu: "Open menu", close: "Close menu", byField: "Projects by field", say: "Let's talk" };

  const burger = (
    <button onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-controls="menu-completo" aria-label={open ? t.close : t.menu}
      className="relative grid h-9 w-9 place-items-center rounded-full transition hover:bg-sun">
      <span className={`absolute h-0.5 w-5 rounded bg-ink transition duration-300 ${open ? "rotate-45" : "-translate-y-1.5"}`} />
      <span className={`absolute h-0.5 w-5 rounded bg-ink transition duration-300 ${open ? "opacity-0" : ""}`} />
      <span className={`absolute h-0.5 w-5 rounded bg-ink transition duration-300 ${open ? "-rotate-45" : "translate-y-1.5"}`} />
    </button>
  );

  return (
    <>
      <nav aria-label="Principal"
        className="fixed left-4 top-4 z-50 flex items-center gap-1 rounded-full border-4 border-ink bg-paper p-1 shadow-[4px_4px_0_var(--color-ink)] md:left-1/2 md:-translate-x-1/2">
        <a href="/" aria-label="Inicio" className="px-2 text-xl transition hover:rotate-12">🧿</a>
        {links.slice(1).map((l) => (
          <a key={l.href} href={l.href}
            className={`hidden rounded-full px-3 py-1 font-display text-base text-ink transition hover:-translate-y-0.5 hover:bg-sun md:inline-block ${path === l.href ? "bg-sun" : ""}`}>
            {l[lang]}
          </a>
        ))}
        {burger}
      </nav>

      {/* Menú a pantalla completa */}
      <div id="menu-completo" role="dialog" aria-modal="true" aria-label={t.menu}
        className={`fixed inset-0 z-45 overflow-y-auto bg-ink text-paper transition duration-500 ease-[cubic-bezier(.2,1,.3,1)] ${open ? "visible opacity-100" : "invisible opacity-0"}`}>
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle,#fff_1px,transparent_1.5px)] bg-size-[28px_28px] opacity-10" />
        <div className={`relative mx-auto grid min-h-full max-w-6xl gap-12 px-6 pb-12 pt-24 transition duration-500 md:grid-cols-[1fr_1.3fr] md:pt-28 ${open ? "translate-y-0" : "-translate-y-6"}`}>
          <ul className="flex flex-col gap-2">
            {links.map((l, i) => (
              <li key={l.href} style={{ transitionDelay: open ? `${80 + i * 60}ms` : "0ms" }}
                className={`transition duration-500 ${open ? "translate-x-0 opacity-100" : "-translate-x-6 opacity-0"}`}>
                <a href={l.href} onClick={() => setOpen(false)}
                  className={`group inline-flex items-baseline gap-3 font-display text-5xl leading-tight transition hover:text-sun md:text-6xl ${path === l.href ? "text-sun" : ""}`}>
                  <span className="font-hand text-2xl text-bubble">0{i + 1}</span>
                  <span className="transition group-hover:translate-x-2">{l[lang]}</span>
                </a>
              </li>
            ))}
          </ul>

          <div>
            <p className="font-hand text-3xl text-bubble">{t.byField}</p>
            <div className="mt-4 grid gap-x-8 gap-y-6 sm:grid-cols-2">
              {rubros.map((r, i) => (
                <div key={r.es} style={{ transitionDelay: open ? `${200 + i * 50}ms` : "0ms" }}
                  className={`border-t-2 border-paper/20 pt-3 transition duration-500 ${open ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"}`}>
                  <p className="font-display text-xl text-sun">✦ {r[lang]}</p>
                  <ul className="mt-1">
                    {r.items.map((it) => (
                      <li key={it.href}>
                        <a href={it.href} onClick={() => setOpen(false)} className="text-paper/85 underline-offset-4 transition hover:text-paper hover:underline">{it.label}</a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 border-t-2 border-paper/20 pt-6 text-sm text-paper/75 md:col-span-2">
            <span className="font-hand text-2xl text-paper">{t.say}</span>
            {contact.map((c) => (
              <a key={c.href} href={c.href} target={c.href.startsWith("http") ? "_blank" : undefined} rel="noopener" className="inline-flex items-center gap-2 transition hover:text-paper">
                <img src={c.icon} alt="" className="h-5 w-5 object-contain" />{c.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
