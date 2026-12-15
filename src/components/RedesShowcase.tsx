import { useEffect, useRef, useState } from "react";
import { useLang } from "../useLang";

// Redes y video: cada cuenta que manejo, con sus reels en un celular y sus carruseles como un posteo de Instagram.
type T2 = { es: string; en: string };
type Reel = { src: string; poster: string; sound?: boolean };
type Account = {
  id: string;
  name: string;
  handle: string;
  logo: string;
  tag: T2;
  desc: T2;
  did: T2[];
  reels: Reel[];
  carousel?: string[];
  more?: { href: string; label: T2 };
  live?: boolean; // la cuenta ya tiene publicaciones (muestra el link a Instagram)
};

const accounts: Account[] = [
  {
    id: "cg",
    name: "CG Asesor Inmobiliario",
    handle: "cg.asesorinmobiliario",
    logo: "/trabajos/redes/cg/logo.png",
    tag: { es: "Clienta · Cuenta en lanzamiento", en: "Client · Account launching soon" },
    desc: {
      es: "Una arquitecta con más de 30 años de experiencia que asesora en la compra y venta de propiedades en zona oeste. Estoy armando su cuenta desde cero, con un tono profesional y didáctico. Estas son las primeras piezas, listas para el lanzamiento.",
      en: "An architect with over 30 years of experience who advises on buying and selling property in western Buenos Aires. I'm building her account from scratch, with a professional, educational tone. These are the first pieces, ready for launch.",
    },
    did: [
      { es: "Armado de la cuenta y estrategia", en: "Account setup and strategy" },
      { es: "Diseño de carruseles", en: "Carousel design" },
      { es: "Reel editado con voz en off", en: "Reel edited with voice-over" },
    ],
    reels: [{ src: "/trabajos/redes/cg/reel.mp4", poster: "/trabajos/redes/cg/reel.jpg", sound: true }],
    carousel: [1, 2, 3, 4, 5].map((n) => `/trabajos/redes/cg/carrusel-${n}.jpg`),
  },
  {
    id: "marte-redes",
    name: "MARTE estudio",
    handle: "marte.estudi0",
    logo: "/logos/marte.png",
    tag: { es: "Emprendimiento propio", en: "My own business" },
    desc: {
      es: "Mi emprendimiento de impresión 3D, de punta a punta: personalizo y armo los productos, los fotografío, edito los videos, pienso la estrategia de redes y me ocupo de la comunicación con quienes nos escriben.",
      en: "My 3D printing business, end to end: I customize and assemble the products, photograph them, edit the videos, plan the social strategy and handle the conversations with everyone who reaches out.",
    },
    did: [
      { es: "Diseño y armado de productos", en: "Product design and assembly" },
      { es: "Pedidos personalizados", en: "Custom orders" },
      { es: "Fotos de producto", en: "Product photos" },
      { es: "Edición de video", en: "Video editing" },
      { es: "Estrategia y comunicación", en: "Strategy and communication" },
    ],
    reels: [
      { src: "/trabajos/marte/ig/reel.mp4", poster: "/trabajos/marte/ig/reel.jpg", sound: true },
      { src: "/trabajos/marte/abanicos-reel.mp4", poster: "/trabajos/marte/abanicos-reel-t.jpg" },
    ],
    live: true,
    more: { href: "#marte", label: { es: "Ver todo MARTE ↓", en: "See all of MARTE ↓" } },
  },
];

const txt = {
  es: { tag: "Contenido que se mueve", title: "Redes y video", p: "Estrategia, diseño y edición para cuentas reales: la de una clienta y la de mi propio emprendimiento.", did: "Qué hice", sound: "Activar sonido", mute: "Silenciar", swipe: "Deslizá →", prev: "Anterior", next: "Siguiente", ig: "Ver en Instagram ↗" },
  en: { tag: "Content that moves", title: "Social & video", p: "Strategy, design and editing for real accounts: a client's and my own business's.", did: "What I did", sound: "Turn sound on", mute: "Mute", swipe: "Swipe →", prev: "Previous", next: "Next", ig: "See on Instagram ↗" },
};

// Un celular que reproduce el reel cuando aparece en pantalla (sin sonido hasta que lo activás)
function Phone({ reel, label, t }: { reel: Reel; label: string; t: (typeof txt)["es"] }) {
  const video = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);

  useEffect(() => {
    const v = video.current!;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) v.play().catch(() => {});
      else { v.pause(); v.muted = true; setMuted(true); }
    }, { threshold: 0.4 });
    io.observe(v);
    return () => io.disconnect();
  }, []);

  const toggle = () => {
    const v = video.current!;
    v.muted = !v.muted;
    setMuted(v.muted);
    if (!v.muted) v.play().catch(() => {});
  };

  return (
    <div className="relative mx-auto w-56 shrink-0 rotate-(--r) transition duration-300 ease-[cubic-bezier(.3,1.8,.5,1)] hover:rotate-0 hover:scale-105 sm:w-60">
      <div className="relative aspect-9/16 overflow-hidden rounded-[2.4rem] border-[10px] border-ink bg-ink shadow-[8px_8px_0_var(--color-ink)]">
        <video ref={video} src={reel.src} poster={reel.poster} muted loop playsInline preload="metadata" aria-label={label} className="h-full w-full object-cover" />
        <span aria-hidden="true" className="absolute left-1/2 top-1.5 h-4 w-20 -translate-x-1/2 rounded-full bg-ink" />
        {reel.sound && (
          <button onClick={toggle} aria-label={muted ? t.sound : t.mute} title={muted ? t.sound : t.mute}
            className="absolute bottom-3 right-3 grid h-10 w-10 place-items-center rounded-full border-2 border-paper bg-ink/70 text-lg text-paper backdrop-blur transition hover:scale-110">
            {muted ? "🔇" : "🔊"}
          </button>
        )}
      </div>
    </div>
  );
}

// Un posteo de Instagram con carrusel: flechitas, puntitos y deslizar con el dedo
function Post({ a, t }: { a: Account; t: (typeof txt)["es"] }) {
  const slides = a.carousel!;
  const [i, setI] = useState(0);
  const touch = useRef<number | null>(null);
  const n = slides.length;
  const go = (d: number) => setI((v) => Math.min(n - 1, Math.max(0, v + d)));
  const arrow = "absolute top-1/2 z-10 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-full bg-paper/85 text-ink shadow transition hover:scale-110 disabled:opacity-0";

  return (
    <div className="mx-auto w-72 shrink-0 overflow-hidden rounded-2xl border-4 border-ink bg-white text-ink shadow-[8px_8px_0_var(--color-ink)] sm:w-80">
      <div className="flex items-center gap-2 px-3 py-2">
        <img src={a.logo} alt="" className="h-8 w-8 rounded-full border border-ink/20 object-cover" />
        <span className="text-sm font-semibold">{a.handle}</span>
        <span className="ml-auto text-lg leading-none">···</span>
      </div>
      <div className="relative aspect-3/4 overflow-hidden bg-ink"
        onTouchStart={(e) => (touch.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          if (touch.current === null) return;
          const dx = e.changedTouches[0].clientX - touch.current;
          if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
          touch.current = null;
        }}>
        <div className="flex h-full transition-transform duration-500 ease-[cubic-bezier(.3,1.2,.5,1)]" style={{ transform: `translateX(-${i * 100}%)` }}>
          {slides.map((src, k) => <img key={src} src={src} alt={`${a.name} ${k + 1}/${n}`} loading="lazy" draggable={false} className="h-full w-full shrink-0 object-cover" />)}
        </div>
        <span className="absolute right-2 top-2 rounded-full bg-ink/70 px-2 text-xs text-paper">{i + 1}/{n}</span>
        <button onClick={() => go(-1)} disabled={i === 0} aria-label={t.prev} className={`${arrow} left-2`}>‹</button>
        <button onClick={() => go(1)} disabled={i === n - 1} aria-label={t.next} className={`${arrow} right-2`}>›</button>
      </div>
      <div className="flex items-center gap-3 px-3 py-2 text-xl">
        <span>♡</span><span>💬</span><span>✈︎</span>
        <span className="mx-auto flex gap-1">
          {slides.map((s, k) => <span key={s} className={`h-1.5 w-1.5 rounded-full ${k === i ? "bg-[#0095f6]" : "bg-ink/25"}`} />)}
        </span>
        <span>🔖</span>
      </div>
      {i === 0 && <p className="px-3 pb-2 font-hand text-xl text-tangerine">{t.swipe}</p>}
    </div>
  );
}

export default function RedesShowcase() {
  const { lang } = useLang();
  const t = txt[lang];

  return (
    <section id="redes" className="bg-bubble px-6 py-24 text-ink">
      <div className="mx-auto max-w-2xl text-center">
        <p className="font-hand text-3xl">{t.tag}</p>
        <h2 className="font-display text-5xl leading-none md:text-7xl">{t.title}</h2>
        <p className="mt-4 text-lg leading-relaxed">{t.p}</p>
      </div>

      <div className="mx-auto mt-14 flex max-w-6xl flex-col gap-14">
        {accounts.map((a, idx) => (
          <article key={a.id} className="grid items-center gap-10 rounded-[2rem] border-4 border-ink bg-paper p-6 shadow-[10px_10px_0_var(--color-ink)] md:p-10 lg:grid-cols-[1fr_auto]">
            <div>
              <div className="flex items-center gap-4">
                <img src={a.logo} alt={a.name} className="h-16 w-16 shrink-0 rounded-full border-4 border-ink bg-white object-contain" />
                <div>
                  <h3 className="font-display text-3xl leading-tight">{a.name}</h3>
                  <span className="badge mt-1 h-auto border-2 border-ink bg-sun py-1 text-left font-semibold leading-tight">{a.tag[lang]}</span>
                </div>
              </div>
              <p className="mt-5 text-lg leading-relaxed">{a.desc[lang]}</p>
              <p className="mt-6 font-hand text-2xl text-tangerine">{t.did}</p>
              <ul className="mt-2 flex flex-wrap gap-2">
                {a.did.map((d) => <li key={d.es} className="badge badge-lg h-auto border-2 border-ink bg-white py-1">{d[lang]}</li>)}
              </ul>
              <div className="mt-6 flex flex-wrap gap-4 font-display">
                {a.live && <a href={`https://www.instagram.com/${a.handle}/`} target="_blank" rel="noopener" className="underline decoration-4 decoration-bubble underline-offset-4 hover:decoration-tangerine">{t.ig}</a>}
                {a.more && <a href={a.more.href} className="underline decoration-4 decoration-sun underline-offset-4 hover:decoration-tangerine">{a.more.label[lang]}</a>}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-8" style={{ ["--r" as string]: `${idx % 2 ? 2 : -2}deg` }}>
              {a.reels.map((r, k) => (
                <div key={r.src} style={{ ["--r" as string]: `${k % 2 ? 3 : -3}deg` }}>
                  <Phone reel={r} label={`${a.name} reel ${k + 1}`} t={t} />
                </div>
              ))}
              {a.carousel && <Post a={a} t={t} />}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
