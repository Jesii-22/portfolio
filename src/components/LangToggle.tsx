import { useLang } from "../useLang";

export default function LangToggle() {
  const { lang } = useLang();
  const set = (l: "es" | "en") => {
    localStorage.setItem("lang", l);
    window.dispatchEvent(new CustomEvent("lang-change", { detail: l }));
  };
  const btn = (l: "es" | "en") => (
    <button
      onClick={() => set(l)}
      aria-pressed={lang === l}
      className={`px-3 py-1 rounded-full font-display text-sm transition ${lang === l ? "bg-ink text-sun" : "text-ink hover:bg-ink/10"}`}
    >
      {l.toUpperCase()}
    </button>
  );
  return (
    <div className="flex gap-1 rounded-full bg-sun p-1 border-2 border-ink shadow-[3px_3px_0_var(--color-ink)]">
      {btn("es")}
      {btn("en")}
    </div>
  );
}
