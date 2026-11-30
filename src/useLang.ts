import { useEffect, useState } from "react";
import { dict, type Lang, type Key } from "./i18n";

export function useLang() {
  const [lang, setLang] = useState<Lang>("es");
  useEffect(() => {
    const saved = localStorage.getItem("lang");
    if (saved === "en" || saved === "es") setLang(saved);
    const onChange = (e: Event) => setLang((e as CustomEvent<Lang>).detail);
    window.addEventListener("lang-change", onChange);
    return () => window.removeEventListener("lang-change", onChange);
  }, []);
  return { lang, t: (k: Key) => dict[lang][k] };
}
