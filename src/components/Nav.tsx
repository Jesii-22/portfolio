    import { useLang } from "../useLang";

const links = [
  { href: "#sobre-mi", es: "Sobre mí", en: "About" },
  { href: "#universos", es: "Universos", en: "Universes" },
  { href: "#trabajos", es: "Trabajos", en: "Work" },
  { href: "#contacto", es: "Contacto", en: "Contact" },
] as const;

// Barra fija: arriba y centrada en compu, abajo en el celular (para no chocar con el botón de idioma).
export default function Nav() {
  const { lang } = useLang();
  return (
    <nav
      aria-label="Principal"
      className="fixed z-50 left-1/2 -translate-x-1/2 bottom-4 md:bottom-auto md:top-4 flex items-center gap-1 rounded-full bg-paper border-4 border-ink p-1 shadow-[4px_4px_0_var(--color-ink)]"
    >
      <a href="#" aria-label="Inicio" className="px-2 text-xl transition hover:rotate-12">🧿</a>
      {links.map((l) => (
        <a key={l.href} href={l.href} className="font-display text-sm md:text-base text-ink px-2 md:px-3 py-1 rounded-full transition hover:bg-sun hover:-translate-y-0.5">
          {l[lang]}
        </a>
      ))}
    </nav>
  );
}