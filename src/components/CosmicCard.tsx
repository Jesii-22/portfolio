import { useEffect, useRef, useState } from "react";
import { useLang } from "../useLang";
import { signs } from "../horoscope";

// "Tu carta cósmica": elegís tu signo y se da vuelta una carta con
// una obra de arte relacionada a tu signo (API del Museo de Arte de Cleveland, con Chicago de respaldo),
// la luna de hoy (calculada), tu frase y una paleta de colores a partir del color del signo (The Color API).

type Art = { url: string; title: string; artist: string; origin: string; date: string };
const rand = (n: number) => Math.floor(Math.random() * n);
const ROMAN = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII"];
// Orden cronológico: cada signo va con el número del mes en que termina (Leo termina en agosto → VIII).
// Los números son posiciones en signs (Aries = 0 … Piscis = 11).
const ORDER = [9, 10, 11, 0, 1, 2, 3, 4, 5, 6, 7, 8];
// Ilustración de cada signo (en /public/signos/), en el orden de signs
const IMG = ["aries", "tauro", "geminis", "cancer", "leo", "virgo", "libra", "escorpio", "sagitario", "capricornio", "acuario", "piscis"];
// Fechas de cada signo, en el orden de signs (Aries → Piscis)
const DATES: { es: string; en: string }[] = [
  { es: "21 mar – 19 abr", en: "Mar 21 – Apr 19" }, { es: "20 abr – 20 may", en: "Apr 20 – May 20" },
  { es: "21 may – 20 jun", en: "May 21 – Jun 20" }, { es: "21 jun – 22 jul", en: "Jun 21 – Jul 22" },
  { es: "23 jul – 22 ago", en: "Jul 23 – Aug 22" }, { es: "23 ago – 22 sep", en: "Aug 23 – Sep 22" },
  { es: "23 sep – 22 oct", en: "Sep 23 – Oct 22" }, { es: "23 oct – 21 nov", en: "Oct 23 – Nov 21" },
  { es: "22 nov – 21 dic", en: "Nov 22 – Dec 21" }, { es: "22 dic – 19 ene", en: "Dec 22 – Jan 19" },
  { es: "20 ene – 18 feb", en: "Jan 20 – Feb 18" }, { es: "19 feb – 20 mar", en: "Feb 19 – Mar 20" },
];

// Mismo orden que signs (Aries → Piscis): palabra para buscar arte, elemento y color base
const extra: { q: string; el: 0 | 1 | 2 | 3; hex: string }[] = [
  { q: "ram", el: 0, hex: "e63946" }, { q: "bull", el: 1, hex: "6a994e" }, { q: "twins", el: 2, hex: "ffd166" },
  { q: "crab", el: 3, hex: "7ec4cf" }, { q: "lion", el: 0, hex: "ff8c1a" }, { q: "harvest", el: 1, hex: "a7c957" },
  { q: "scales", el: 2, hex: "ff9cc8" }, { q: "scorpion", el: 3, hex: "8a1c3a" }, { q: "archer", el: 0, hex: "9b5de5" },
  { q: "goat", el: 1, hex: "a0673a" }, { q: "water", el: 2, hex: "4cc9f0" }, { q: "fish", el: 3, hex: "5e60ce" },
];
// Qué símbolo tiene cada signo (mismo orden Aries → Piscis): explica por qué aparece esa obra
const SYMBOL = {
  es: ["un carnero", "un toro", "dos gemelos", "un cangrejo", "un león", "la cosecha (Virgo es la doncella de las espigas)", "una balanza", "un escorpión", "un arquero", "una cabra", "el agua (Acuario es el aguador)", "dos peces"],
  en: ["a ram", "a bull", "twins", "a crab", "a lion", "the harvest (Virgo is the maiden with wheat)", "scales", "a scorpion", "an archer", "a goat", "water (Aquarius is the water bearer)", "two fish"],
};

const elements = {
  es: ["🔥 Fuego", "🌱 Tierra", "🌬️ Aire", "💧 Agua"],
  en: ["🔥 Fire", "🌱 Earth", "🌬️ Air", "💧 Water"],
};

const txt = {
  es: { title: "Tu carta cósmica", sub: "Elegí tu signo y descubrí tu carta de hoy", pick: "Elegí tu signo", again: "✦ Otra carta", moon: "Luna de hoy", palette: "Tu paleta · tocá un color para copiarlo", copied: "¡Copiado!", loading: "Barajando las estrellas…", back: "Tocá un signo ✦" },
  en: { title: "Your cosmic card", sub: "Pick your sign and discover today's card", pick: "Pick your sign", again: "✦ Another card", moon: "Today's moon", palette: "Your palette · tap a color to copy it", copied: "Copied!", loading: "Shuffling the stars…", back: "Pick a sign ✦" },
};

// Fase lunar calculada (no necesita internet): ciclo de 29,53 días desde una luna nueva conocida
function moonToday(lang: "es" | "en") {
  const syn = 29.530588853;
  const ref = Date.UTC(2000, 0, 6, 18, 14);
  const age = (((Date.now() - ref) / 86400000) % syn + syn) % syn;
  const i = Math.round((age / syn) * 8) % 8;
  const names = {
    es: ["Luna nueva", "Luna creciente", "Cuarto creciente", "Gibosa creciente", "Luna llena", "Gibosa menguante", "Cuarto menguante", "Luna menguante"],
    en: ["New moon", "Waxing crescent", "First quarter", "Waxing gibbous", "Full moon", "Waning gibbous", "Last quarter", "Waning crescent"],
  };
  return { icon: ["🌑", "🌒", "🌓", "🌔", "🌕", "🌖", "🌗", "🌘"][i], name: names[lang][i] };
}

// API externa 1: obra de arte relacionada con el signo.
// Primero el Museo de Arte de Cleveland; si no responde, el Art Institute of Chicago
// (que a veces bloquea algunas redes). Si fallan los dos, la carta muestra la ilustración del signo.
async function fetchCleveland(q: string): Promise<Art | null> {
  const url = `https://openaccess-api.clevelandart.org/api/artworks/?q=${encodeURIComponent(q)}&has_image=1&cc0=1&limit=30&fields=title,images,creators,creation_date,culture`;
  const json = await (await fetch(url)).json();
  const list = (json.data ?? []).filter((a: any) => a.images?.web?.url);
  if (!list.length) return null;
  const a = list[rand(list.length)];
  const by = (a.creators?.[0]?.description ?? "").split(" (")[0];
  const origin = (a.culture?.[0] ?? "").split(",")[0]; // "Egypt, Late period…" → "Egypt"
  return { url: a.images.web.url, title: a.title, artist: by, origin, date: a.creation_date ?? "" };
}
async function fetchChicago(q: string): Promise<Art | null> {
  const url = `https://api.artic.edu/api/v1/artworks/search?q=${encodeURIComponent(q)}&limit=30&fields=title,artist_title,image_id,date_display,place_of_origin&query[term][is_public_domain]=true`;
  const json = await (await fetch(url)).json();
  const list = json.data.filter((a: any) => a.image_id);
  if (!list.length) return null;
  const a = list[rand(list.length)];
  return { url: `${json.config.iiif_url}/${a.image_id}/full/400,/0/default.jpg`, title: a.title, artist: a.artist_title ?? "", origin: a.place_of_origin ?? "", date: a.date_display ?? "" };
}
async function fetchArt(q: string): Promise<Art | null> {
  for (const source of [fetchCleveland, fetchChicago]) {
    try {
      const art = await source(q);
      if (art) return art;
    } catch {
      /* probamos la siguiente */
    }
  }
  return null;
}

// API externa 2: paleta de colores a partir del color del signo (si falla, se arma una acá)
// La paleta siempre parte del color del signo: tonos del mismo color (monocromática)
// más su color vecino en el círculo cromático (análoga). Ej.: Leo → marrón, naranjas y amarillo.
const scheme = async (hex: string, mode: string, count: number) => {
  const json = await (await fetch(`https://www.thecolorapi.com/scheme?hex=${hex}&mode=${mode}&count=${count}&format=json`)).json();
  return json.colors.map((c: any) => c.hex.value as string) as string[];
};
async function fetchPalette(hex: string): Promise<string[]> {
  try {
    const [mono, near] = await Promise.all([scheme(hex, "monochrome", 4), scheme(hex, "analogic", 3)]);
    if (mono.length === 4 && near.length >= 2) return [mono[0], mono[1], `#${hex.toUpperCase()}`, mono[3], near[1]];
  } catch {}
  const n = parseInt(hex, 16);
  const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  const mix = (k: number) => "#" + [r, g, b].map((v) => Math.round(v + (k > 0 ? (255 - v) * k : v * k)).toString(16).padStart(2, "0")).join("");
  return [mix(-0.45), mix(-0.2), `#${hex}`, mix(0.35), mix(0.7)];
}

export default function CosmicCard() {
  const { lang } = useLang();
  const t = txt[lang];
  const [sign, setSign] = useState<number | null>(null);
  const [why, setWhy] = useState(false); // explicación de la obra abierta (para el toque en celu)
  const [flipped, setFlipped] = useState(false);
  const [loading, setLoading] = useState(false);
  const [art, setArt] = useState<Art | null>(null);
  const [phrase, setPhrase] = useState(0);
  const [palette, setPalette] = useState<string[]>([]);
  const [copied, setCopied] = useState<string | null>(null);
  const run = useRef(0);
  const moon = moonToday(lang);

  const draw = async (s: number) => {
    const id = ++run.current;
    setSign(s);
    setFlipped(false);
    setLoading(true);
    // Espera mínima para que se vea la carta darse vuelta
    const [a, p] = await Promise.all([fetchArt(extra[s].q), fetchPalette(extra[s].hex), new Promise((r) => setTimeout(r, 650))]);
    if (id !== run.current) return;
    setArt(a);
    setWhy(false);
    setPalette(p);
    setPhrase(rand(signs[s].phrases.es.length));
    setLoading(false);
    setFlipped(true);
  };

  const copy = async (hex: string) => {
    try { await navigator.clipboard.writeText(hex); } catch {}
    setCopied(hex);
    setTimeout(() => setCopied((c) => (c === hex ? null : c)), 1200);
  };

  useEffect(() => () => { run.current++; }, []);

  const face = "absolute inset-0 rounded-3xl border-4 border-paper [backface-visibility:hidden]";
  const s = sign !== null ? signs[sign] : null;

  return (
    <div className="mx-auto grid max-w-5xl items-center gap-12 md:grid-cols-[auto_1fr]">
      {/* La carta */}
      <div className="mx-auto h-[32rem] w-72 [perspective:1200px]">
        <div className="relative h-full w-full transition-transform duration-700 ease-[cubic-bezier(.3,1.3,.5,1)] [transform-style:preserve-3d]" style={{ transform: flipped ? "rotateY(180deg)" : "none" }}>
          {/* Dorso */}
          <div className={`${face} grid place-items-center overflow-hidden bg-[radial-gradient(circle_at_50%_40%,#3a2266,#1d1030_70%)] shadow-[8px_8px_0_var(--color-sun)]`}>
            <div className="absolute inset-3 rounded-2xl border-2 border-sun/60" />
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle,#fff_1px,transparent_1.5px)] bg-size-[22px_22px] opacity-25" />
            <div className="relative text-center">
              <p className={`text-7xl text-sun ${loading ? "animate-spin" : ""}`} style={{ animationDuration: "2.5s" }}>✦</p>
              <p className="mt-4 font-hand text-2xl text-paper">{loading ? t.loading : t.back}</p>
            </div>
          </div>

          {/* Frente */}
          <div className={`${face} flex flex-col bg-paper p-4 text-ink shadow-[8px_8px_0_var(--color-sun)]`} style={{ transform: "rotateY(180deg)" }}>
            {s && sign !== null && (
              <>
                <div className="flex items-center justify-between font-display text-lg">
                  <span>{ROMAN[ORDER.indexOf(sign)]}</span>
                  <span>{s.sym} {s[lang]}</span>
                </div>
                <p className="text-right text-xs font-semibold uppercase tracking-wider opacity-70">{DATES[sign][lang]}</p>
                <button
                  type="button"
                  onClick={() => setWhy((v) => !v)}
                  aria-expanded={why}
                  className="group relative mt-2 block aspect-square w-full overflow-hidden rounded-xl border-4 border-ink bg-bubble text-left"
                >
                  {art ? <img src={art.url} alt={art.title} className="h-full w-full object-cover" /> : <img src={`/signos/${IMG[sign]}.png`} alt={s[lang]} className="h-full w-full object-cover" />}
                  {/* etiqueta que invita a descubrir la explicación */}
                  <span className={`absolute right-2 top-2 rounded-full border-2 border-ink bg-sun px-2 py-0.5 text-[11px] font-bold text-ink shadow-[2px_2px_0_var(--color-ink)] transition ${why ? "opacity-0" : "group-hover:opacity-0"}`}>
                    {lang === "es" ? "✦ ¿Por qué esta obra?" : "✦ Why this artwork?"}
                  </span>
                  {/* explicación: aparece al pasar el mouse o al tocar la imagen */}
                  <span className={`absolute inset-x-0 bottom-0 bg-ink/90 p-3 text-xs leading-snug text-paper transition duration-300 ${why ? "translate-y-0" : "translate-y-full group-hover:translate-y-0"}`}>
                    {art && (
                      <b className="mb-1.5 block border-b border-paper/20 pb-1.5 text-sun">
                        <span className="line-clamp-2">«{art.title}»</span>
                        <span className="block font-normal text-paper/80">{[art.artist, art.origin, art.date].filter(Boolean).join(" · ")}</span>
                      </b>
                    )}
                    {art ? (
                      lang === "es" ? (
                        <>{s[lang]} se representa con <b>{SYMBOL.es[sign]}</b>. Por eso la página le pide en vivo al <b>Museo de Arte de Cleveland</b> obras con ese símbolo y te muestra una al azar.</>
                      ) : (
                        <>{s[lang]} is represented by <b>{SYMBOL.en[sign]}</b>. So the page asks the <b>Cleveland Museum of Art</b> live for artworks with that symbol and shows you one at random.</>
                      )
                    ) : lang === "es" ? (
                      <>{s[lang]} se representa con <b>{SYMBOL.es[sign]}</b>. El museo no respondió, así que te mostramos la ilustración del signo.</>
                    ) : (
                      <>{s[lang]} is represented by <b>{SYMBOL.en[sign]}</b>. The museum didn't answer, so here is the sign's illustration.</>
                    )}
                  </span>
                </button>
                {art && <p className="mt-1 truncate text-[11px] opacity-70" title={`${art.title}${art.artist ? ` · ${art.artist}` : ""}`}>{art.title}{art.artist && ` · ${art.artist}`}</p>}
                <p className="mt-2 font-hand text-2xl leading-tight">{s.phrases[lang][phrase]}</p>
                <div className="mt-auto">
                  <p className="flex justify-between text-xs font-semibold">
                    <span>{elements[lang][extra[sign].el]}</span>
                    <span>{moon.icon} {moon.name}</span>
                  </p>
                  <p className="mt-2 text-[11px] opacity-70">{copied ? `${t.copied} ${copied}` : t.palette}</p>
                  <div className="mt-1 flex h-9 overflow-hidden rounded-lg border-2 border-ink">
                    {palette.map((c) => (
                      <button key={c} onClick={() => copy(c)} aria-label={c} title={c} className="flex-1 transition-[flex] duration-300 hover:flex-[1.8]" style={{ background: c }} />
                    ))}
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Elección de signo */}
      <div className="text-center md:text-left">
        <h2 className="font-display text-5xl text-sun md:text-6xl">{t.title}</h2>
        <p className="mt-2 font-hand text-3xl text-bubble">{t.sub}</p>
        <p className="mt-8 text-sm uppercase tracking-[.25em] text-paper/70">{t.pick}</p>
        <div className="mt-3 grid grid-cols-4 gap-2 sm:grid-cols-6">
          {ORDER.map((i, pos) => { const x = signs[i]; return (
            <button key={x.en} onClick={() => draw(i)} aria-pressed={sign === i} aria-label={x[lang]} data-tip={`${x[lang]} · ${DATES[i][lang]}`}
              className={`tooltip tooltip-top relative aspect-square rounded-full transition duration-300 ease-[cubic-bezier(.3,1.8,.5,1)] hover:-translate-y-1 hover:rotate-6 hover:scale-110 hover:drop-shadow-[0_0_12px_rgba(255,197,61,.55)] ${sign === i ? "scale-110 ring-4 ring-sun ring-offset-2 ring-offset-ink drop-shadow-[0_0_16px_rgba(255,197,61,.7)]" : ""} ${sign !== null && sign !== i ? "opacity-70 hover:opacity-100" : ""}`}>
              <img src={`/signos/${IMG[i]}.png`} alt="" loading="lazy" className="h-full w-full rounded-full object-cover" />
              <span className="absolute -left-1 -top-1 rounded-full border-2 border-sun bg-ink px-1.5 font-display text-[10px] leading-4 text-sun">{ROMAN[pos]}</span>
            </button>
          ); })}
        </div>
        <p className="mt-4 min-h-7 font-hand text-2xl text-sun">{sign !== null ? `${signs[sign].sym} ${signs[sign][lang]} · ${DATES[sign][lang]}` : ""}</p>
        <p className="mt-4 flex items-center justify-center gap-2 text-paper/80 md:justify-start">
          <span className="text-2xl">{moon.icon}</span> {t.moon}: <strong>{moon.name}</strong>
        </p>
        {sign !== null && !loading && (
          <button onClick={() => draw(sign)} className="mt-6 rounded-full border-4 border-sun bg-sun px-6 py-2 font-display text-lg text-ink shadow-[4px_4px_0_var(--color-bubble)] transition hover:-translate-y-1 hover:rotate-1">
            {t.again}
          </button>
        )}
      </div>
    </div>
  );
}
