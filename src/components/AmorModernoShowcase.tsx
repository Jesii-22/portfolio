import { useEffect, useState } from "react";
import { useLang } from "../useLang";

const base = "/trabajos/amor-moderno/";
const SHOW = "https://open.spotify.com/show/52wyNarDlm5Bhdh9U8J3Rr";
const EMBED = "https://open.spotify.com/embed/show/52wyNarDlm5Bhdh9U8J3Rr?utm_source=generator";

const posts = [
  { src: "post-1.jpg", es: "Posteo del episodio 1", en: "Episode 1 post" },
  { src: "post-2.jpg", es: "Posteo del episodio 4", en: "Episode 4 post" },
  { src: "historia.jpg", es: "Historia del episodio 4", en: "Episode 4 story" },
  { src: "post-3.jpg", es: "Posteo con corazones", en: "Hearts post" },
  { src: "post-4.jpg", es: "Posteo con flores", en: "Flowers post" },
  { src: "post-5.jpg", es: "Posteo con damero", en: "Checkerboard post" },
  { src: "post-6.jpg", es: "Posteo con angelito", en: "Cupid post" },
];

const episodes = [
  { n: 1, title: { es: "Exponiéndonos al amor", en: "Exposing ourselves to love" }, text: { es: "Qué pasa cuando nos exponemos al amor.", en: "What happens when we expose ourselves to love." }, theory: "McLuhan" },
  { n: 2, title: null, text: { es: "Las heridas del amor y cómo nos afectan las redes después de una ruptura.", en: "Love's wounds, and how social media affects us after a breakup." }, theory: "Scolari" },
  { n: 3, title: null, text: { es: "Cómo la era digital cambia el concepto de amor y nuestros hábitos sociales.", en: "How the digital age changes our idea of love and our social habits." }, theory: "Van Dijck" },
  { n: 4, title: { es: "Ghosting, el antónimo del amor", en: "Ghosting, the opposite of love" }, text: { es: "Una práctica nueva, muy normalizada y de la que se habla poco.", en: "A new, very normalized practice that few people talk about." }, theory: "Jenkins" },
];

const txt = {
  es: {
    tag: "Podcast · Comunicación y cultura digital", title: "Amor moderno",
    p: "Historias de amor actuales y únicas, analizadas como una charla entre amigas, con sinceridad y sin filtros: cómo la era digital cambia la forma en que nos relacionamos. 4 episodios de 15 a 20 minutos, hechos en dupla.",
    listen: "Escuchar en Spotify ↗", episodes: "Los episodios", episode: "Episodio", theory: "Mirada de",
    posts: "Posteos e historias", close: "Cerrar", visual: "Identidad visual, posteos e historias de Instagram, y guion.",
  },
  en: {
    tag: "Podcast · Communication & digital culture", title: "Amor moderno",
    p: "Current, unique love stories, discussed like a chat between friends, honest and unfiltered: how the digital age changes the way we relate to each other. 4 episodes of 15 to 20 minutes, made as a duo.",
    listen: "Listen on Spotify ↗", episodes: "The episodes", episode: "Episode", theory: "Lens of",
    posts: "Posts & stories", close: "Close", visual: "Visual identity, Instagram posts and stories, and script.",
  },
};

// Proyecto podcast: reproductor de Spotify, episodios y las piezas de Instagram.
export default function AmorModernoShowcase() {
  const { lang } = useLang();
  const t = txt[lang];
  const [open, setOpen] = useState<number | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <section id="amor-moderno" className="relative overflow-hidden bg-[#ffaabf] px-6 py-24 text-[#f42d2e]">
      <style>{`
        @keyframes am-float { 0%,100% { transform: translateY(0) rotate(var(--r,0deg)); } 50% { transform: translateY(-14px) rotate(calc(var(--r,0deg) + 6deg)); } }
        .am-float { animation: am-float 5s ease-in-out infinite; }
        @media (prefers-reduced-motion: reduce) { .am-float { animation: none; } }
      `}</style>

      {/* corazones flotando */}
      <img src={base + "corazon-1.png"} alt="" aria-hidden="true" className="am-float pointer-events-none absolute left-[6%] top-16 w-10 md:w-14" style={{ ["--r" as string]: "-12deg" }} />
      <img src={base + "corazon-2.png"} alt="" aria-hidden="true" className="am-float pointer-events-none absolute right-[8%] top-28 w-8 md:w-11" style={{ ["--r" as string]: "14deg", animationDelay: "-1.5s" }} />
      <img src={base + "corazon-3.png"} alt="" aria-hidden="true" className="am-float pointer-events-none absolute right-[18%] top-[46%] w-7 md:w-9" style={{ ["--r" as string]: "-6deg", animationDelay: "-3s" }} />
      <img src={base + "corazon-1.png"} alt="" aria-hidden="true" className="am-float pointer-events-none absolute left-[10%] top-[58%] w-8 md:w-10" style={{ ["--r" as string]: "10deg", animationDelay: "-2.2s" }} />

      <div className="mx-auto max-w-3xl text-center">
        <img src={base + "logo.png"} alt="Amor moderno" className="mx-auto w-52 md:w-64 rounded-2xl border-4 border-[#f42d2e] shadow-[6px_6px_0_#f42d2e]" />
        <p className="mt-8 font-hand text-3xl">{t.tag}</p>
        <h2 className="font-display text-6xl md:text-8xl leading-none">{t.title}</h2>
        <p className="mx-auto mt-5 max-w-[56ch] text-lg leading-relaxed text-[#8a1c1d]">{t.p}</p>
      </div>

      {/* Reproductor de Spotify con el angelito */}
      <div className="relative mx-auto mt-20 max-w-2xl">
        <img src={base + "angelito.png"} alt="" aria-hidden="true" className="pointer-events-none absolute -top-16 left-2 z-10 w-28 md:w-36" />
        <div className="overflow-hidden rounded-[1.4rem] border-4 border-[#f42d2e] bg-black shadow-[8px_8px_0_#f42d2e]">
          <iframe title="Amor moderno en Spotify" src={EMBED} width="100%" height="352" loading="lazy" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" className="block border-0" />
        </div>
        <div className="mt-6 text-center">
          <a href={SHOW} target="_blank" rel="noopener noreferrer" className="inline-block rounded-full border-4 border-[#f42d2e] bg-[#fdebbe] px-6 py-2 font-display text-lg shadow-[4px_4px_0_#f42d2e] transition hover:-translate-y-1 hover:rotate-1">{t.listen}</a>
        </div>
      </div>

      {/* Episodios */}
      <div className="mx-auto mt-24 max-w-5xl">
        <h3 className="text-center font-display text-4xl">{t.episodes}</h3>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {episodes.map((e, i) => (
            <article key={e.n} className="card rounded-3xl border-4 border-[#f42d2e] bg-[#fdebbe] shadow-[6px_6px_0_#f42d2e] rotate-(--r) transition duration-300 ease-[cubic-bezier(.3,1.8,.5,1)] hover:rotate-0 hover:-translate-y-2" style={{ ["--r" as string]: `${i % 2 ? 1.5 : -1.5}deg` }}>
              <div className="card-body p-5">
              <p className="font-hand text-2xl">{t.episode} {e.n}</p>
              {e.title && <h4 className="font-display text-2xl leading-tight">{e.title[lang]}</h4>}
              <p className="mt-2 text-[#8a1c1d]">{e.text[lang]}</p>
              <p className="mt-auto pt-4 text-sm font-semibold">{t.theory} <span className="badge border-0 bg-[#f42d2e] text-white">{e.theory}</span></p>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Posteos e historias */}
      <div className="mx-auto mt-24 max-w-5xl">
        <h3 className="text-center font-display text-4xl">{t.posts}</h3>
        <p className="mt-2 text-center font-hand text-3xl text-[#8a1c1d]">{t.visual}</p>
        <div className="mt-10 columns-2 gap-5 md:columns-3">
          {posts.map((p, i) => (
            <button key={p.src} onClick={() => setOpen(i)} aria-label={p[lang]} className="mb-5 block w-full break-inside-avoid overflow-hidden rounded-2xl border-4 border-[#f42d2e] bg-white shadow-[5px_5px_0_#f42d2e] rotate-(--r) transition duration-300 ease-[cubic-bezier(.3,1.8,.5,1)] hover:rotate-0 hover:scale-105" style={{ ["--r" as string]: `${i % 2 ? 2 : -2}deg` }}>
              <img src={base + p.src} alt={p.es} loading="lazy" className="block h-auto w-full" />
            </button>
          ))}
        </div>
      </div>

      {/* Vista ampliada (modal de DaisyUI) */}
      {open !== null && (
        <div className="modal modal-open" role="dialog" aria-modal="true" onClick={() => setOpen(null)}>
          <div className="modal-box max-w-2xl border-4 border-[#f42d2e] bg-[#fdebbe] p-4 text-center text-[#f42d2e]" onClick={(e) => e.stopPropagation()}>
            <img src={base + posts[open].src} alt={posts[open].es} className="mx-auto max-h-[70vh] max-w-full rounded-xl border-4 border-[#f42d2e]" />
            <p className="mt-3 font-display text-2xl">{posts[open][lang]}</p>
            <div className="modal-action justify-center">
              <button onClick={() => setOpen(null)} className="rounded-full border-4 border-[#f42d2e] bg-[#ffaabf] px-5 py-1 font-display">✕ {t.close}</button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}