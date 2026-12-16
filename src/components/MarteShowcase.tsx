import { useEffect, useRef, useState, type PointerEvent as RPointerEvent } from "react";
import { useLang } from "../useLang";

const base = "/trabajos/marte/";
const IG = "https://www.instagram.com/marte.estudi0/";
const MODEL_VIEWER = "https://cdn.jsdelivr.net/npm/@google/model-viewer@4.0.0/dist/model-viewer.min.js";

type T2 = { es: string; en: string };
type Media = { id: string; video?: boolean; label: T2; group?: { id: string; video?: boolean }[]; idx?: number };

// Fotos vivas de la lámpara (foto + clip corto del mismo momento)
const lamp: Media[] = [
  { id: "lampara-noche", video: true, label: { es: "Encendida de noche", en: "Lit at night" } },
  { id: "lampara-perfil", video: true, label: { es: "La forma triangular", en: "The triangular shape" } },
  { id: "lamparas-par", video: true, label: { es: "En par", en: "As a pair" } },
  { id: "lampara-arriba", video: true, label: { es: "Vista de arriba", en: "Top view" } },
  { id: "lampara-detalle", video: true, label: { es: "Los volúmenes", en: "The volumes" } },
  { id: "lampara-textura", video: true, label: { es: "La textura tejida", en: "The woven texture" } },
];
const taller: Media[] = [
  { id: "organizador", video: true, label: { es: "Organizador giratorio", en: "Rotating organizer" } },
  { id: "base-imprimiendo", label: { es: "Base de lámpara en la impresora", en: "Lamp base printing" } },
  { id: "pantalla-nube", label: { es: "Pantalla nube", en: "Cloud lampshade" } },
  { id: "ganchos", video: true, label: { es: "Ganchos", en: "Hooks" } },
];
// Colección: productos de MARTE (foto principal + fotos o clips extra)
type Product = { id: string; wide?: boolean; name: T2; desc: T2; more?: { id: string; video?: boolean }[] };
const products: Product[] = [
  { id: "macetas-onda", wide: true, more: [{ id: "macetas-onda-2" }],
    name: { es: "Macetas onduladas", en: "Wavy planters" },
    desc: { es: "Macetas con líneas onduladas que juegan con la luz y la sombra.", en: "Planters with wavy lines that play with light and shadow." } },
  { id: "maceta-terra",
    name: { es: "Maceta Terra", en: "Terra planter" },
    desc: { es: "Maceta con plato y una textura fina en relieve.", en: "A planter with its saucer and a fine raised texture." } },
  { id: "organizador-render", more: [{ id: "organizador-imprimiendo", video: true }, { id: "organizador-imprimiendo-2", video: true }],
    name: { es: "Organizador giratorio", en: "Rotating organizer" },
    desc: { es: "Organizador de maquillaje que gira, con lugar para brochas, labiales y paletas.", en: "A rotating makeup organizer with room for brushes, lipsticks and palettes." } },
  { id: "portarrollos", more: [{ id: "portarrollos-vacio" }],
    name: { es: "Portarrollos", en: "Paper towel holder" },
    desc: { es: "Portarrollos de cocina con tapa que se encastra en el eje para cambiar el rollo fácil.", en: "A kitchen paper towel holder with a cap that locks onto the rod for easy roll changes." } },
  { id: "porta-termo", more: [{ id: "porta-termo-2" }],
    name: { es: "Porta termo", en: "Thermos holder" },
    desc: { es: "Base con manija para llevar el termo a mano.", en: "A base with a handle to carry your thermos around." } },
  { id: "llavero-pared",
    name: { es: "Llavero de pared", en: "Wall key holder" },
    desc: { es: "Estante con forma de nube y ganchos para las llaves.", en: "A cloud-shaped shelf with hooks for your keys." } },
  { id: "ganchos-tornillo",
    name: { es: "Ganchos tornillo", en: "Screw hooks" },
    desc: { es: "Ganchos de pared con forma de tornillo, en colores pastel.", en: "Screw-shaped wall hooks in pastel colors." } },
  { id: "pantalla-nube-2",
    name: { es: "Pantalla nube", en: "Cloud lampshade" },
    desc: { es: "Pantalla de lámpara con ondas, en blanco con aro negro.", en: "A wavy lampshade in white with a black ring." } },
];

// Perfil de Instagram tal como está hoy (portadas sacadas del perfil @marte.estudi0)
const igPosts: { id: string; es: string; en: string; reel?: boolean }[] = [
  { id: "organizador", es: "Organizador giratorio", en: "Rotating organizer" },
  { id: "gancho", es: "Gancho tornillo", en: "Screw hook" },
  { id: "lampara", es: "Lámpara Órbita", en: "Órbita lamp" },
  { id: "maceta", es: "Maceta Terra", en: "Terra planter" },
  { id: "reel", es: "Reel · Así nace la lámpara", en: "Reel · How the lamp is made", reel: true },
];
const igStats = { posts: 5, followers: 54, following: 4 };

const about = {
  es: {
    title: "Somos MARTE estudio",
    lead: "En MARTE estudio creemos que los objetos cotidianos pueden ser mucho más que funcionales: pueden transformar espacios, transmitir ideas y expresar personalidad.",
    body: [
      "Somos un estudio creativo dedicado al diseño y desarrollo de objetos, accesorios y piezas de iluminación que combinan estética, funcionalidad y creatividad. Exploramos formas, colores, materiales y tecnologías para crear productos que aporten algo diferente a cada espacio.",
      "Trabajamos principalmente con diseño y fabricación mediante impresión 3D, una herramienta que nos permite experimentar, materializar ideas y desarrollar piezas originales, cuidando cada detalle del proceso.",
      "Nuestra inspiración nace de la posibilidad de crear sin límites, jugar con lo cotidiano y encontrar nuevas formas de habitar los espacios. Nos interesa el diseño contemporáneo, las formas simples con identidad y los colores que se convierten en protagonistas.",
    ],
    close: "MARTE es un espacio de exploración y creación donde cada objeto tiene una intención: iluminar, organizar, decorar o simplemente despertar algo.",
    originT: "Cómo nació",
    origin: "Compramos una impresora 3D con ganas de hacer piezas de iluminación y diseño. Somos un arquitecto y una diseñadora multimedial, y quisimos unir esos dos universos. El nombre también los une: MARzeniuk + duARTE.",
    bio: ["✨ Piezas que transforman espacios", "🧡 Impresión 3D · Iluminación · Diseño", "🚀 Buenos Aires", "📩 Consultas y pedidos por DM ⬇️"],
    follow: "Seguir", posts: "publicaciones", followers: "seguidores", following: "seguidos", highlight: "Clientes", watch: "Ver reel",
  },
  en: {
    title: "We are MARTE estudio",
    lead: "At MARTE estudio we believe everyday objects can be much more than functional: they can transform spaces, convey ideas and express personality.",
    body: [
      "We are a creative studio devoted to designing and developing objects, accessories and lighting pieces that blend aesthetics, function and creativity. We explore shapes, colors, materials and technologies to create products that bring something different to every space.",
      "We work mainly with design and fabrication through 3D printing, a tool that lets us experiment, bring ideas to life and develop original pieces, caring for every detail of the process.",
      "Our inspiration comes from the chance to create without limits, play with the everyday and find new ways of inhabiting spaces. We're drawn to contemporary design, simple shapes with identity and colors that take center stage.",
    ],
    close: "MARTE is a space for exploration and creation where every object has an intention: to light, organize, decorate or simply spark something.",
    originT: "How it started",
    origin: "We bought a 3D printer wanting to make lighting and design pieces. We're an architect and a multimedia designer, and we wanted to bring those two worlds together. The name does it too: MARzeniuk + duARTE.",
    bio: ["✨ Pieces that transform spaces", "🧡 3D printing · Lighting · Design", "🚀 Buenos Aires", "📩 Questions & orders via DM ⬇️"],
    follow: "Follow", posts: "posts", followers: "followers", following: "following", highlight: "Clients", watch: "Watch reel",
  },
};

const txt = {
  es: {
    tag: "Impresión 3D · Emprendimiento propio",
    p: "MARTE estudio es nuestro emprendimiento de impresión 3D: objetos de decoración, iluminación y souvenirs. También hacemos pedidos personalizados: si tenés una idea, la diseñamos y la imprimimos.",
    chips: ["Decoración", "Iluminación", "Souvenirs", "Pedidos personalizados"],
    lampTitle: "Lámpara Órbita",
    lampP: "Una lámpara de mesa en dos piezas: base y pantalla triangular con textura tejida, que deja pasar la luz de forma suave.",
    credit: "Impresión MARTE estudio",
    lightOn: "Prender la luz",
    lightOff: "Apagar la luz",
    drag: "Arrastrá para girarla",
    loading: "Cargando modelo 3D…",
    taller: "En el taller",
    tallerP: "Piezas en proceso y recién salidas de la impresora.",
    custom: "Pedidos personalizados",
    fans: "Abanicos personalizados",
    fansP: "Abanicos con alas de libélula, en rosa y en violeta con blanco, impresos a pedido.",
    fairy: "Haditas navideñas",
    fairyP: "Souvenir para una peluquera y sus clientas: una hadita, en sintonía con la temática de su logo, sobre una tarjeta de agradecimiento para colgar en el árbol.",
    hearts: "Llaveros corazón",
    heartsP: "Llaveros con la inicial de cada clienta, hechos a pedido para una manicurista.",
    pasta: "Bowl de pasta",
    pastaP: "Bowl con rotini, tenedor y caja de pasta, todo impreso en 3D.",
    collection: "Colección MARTE",
    collectionP: "Objetos para decorar, organizar e iluminar.",
    birth: "Cartel de nacimiento",
    birthP: "Cartel personalizado para la puerta del cuarto, con el nombre del bebé, la fecha, la hora, el peso y la medida. Lo acompañan un globo aerostático, nubes, estrellas y un osito.",
    igTitle: "Seguinos en Instagram",
    igBtn: "Ver @marte.estudi0 ↗",
    close: "Cerrar",
  },
  en: {
    tag: "3D printing · Our own venture",
    p: "MARTE estudio is our 3D printing venture: home decor, lighting and souvenirs. We also take custom orders: if you have an idea, we design it and print it.",
    chips: ["Decor", "Lighting", "Souvenirs", "Custom orders"],
    lampTitle: "Órbita lamp",
    lampP: "A two-piece table lamp: a base and a triangular shade with a woven texture that softly diffuses the light.",
    credit: "Printed by MARTE estudio",
    lightOn: "Turn the light on",
    lightOff: "Turn the light off",
    drag: "Drag to rotate it",
    loading: "Loading 3D model…",
    taller: "In the workshop",
    tallerP: "Pieces in progress and fresh off the printer.",
    custom: "Custom orders",
    fans: "Custom fans",
    fansP: "Dragonfly-wing fans in pink and in purple with white, printed to order.",
    fairy: "Christmas fairies",
    fairyP: "A souvenir for a hairdresser and her clients: a little fairy, matching the theme of her logo, on a thank-you card to hang on the tree.",
    hearts: "Heart keychains",
    heartsP: "Keychains with each client's initial, made to order for a nail artist.",
    pasta: "Pasta bowl",
    pastaP: "A bowl of rotini, a fork and a pasta box, all 3D printed.",
    collection: "MARTE collection",
    collectionP: "Objects to decorate, organize and light up.",
    birth: "Birth sign",
    birthP: "A custom sign for the nursery door with the baby's name, date, time, weight and length, along with a hot-air balloon, clouds, stars and a teddy bear.",
    igTitle: "Follow us on Instagram",
    igBtn: "See @marte.estudi0 ↗",
    close: "Close",
  },
};

// Video corto que se reproduce solo cuando está a la vista
function Live({ id, className = "" }: { id: string; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? v.play().catch(() => {}) : v.pause()), { threshold: 0.3 });
    io.observe(v);
    return () => io.disconnect();
  }, []);
  return <video ref={ref} src={`${base}${id}.mp4`} poster={`${base}${id}-t.jpg`} muted loop playsInline preload="none" className={className} />;
}

// Carrusel de fotos dentro de una tarjeta: flechitas finas, puntitos y deslizar con el dedo
type Slide = { id: string; video?: boolean };
// Con mouse: al entrar pasa a la siguiente foto, si te quedás quieta siguen pasando solas
// (cuando hay más de 2) y al salir vuelve a la primera.
function Slides({ items, alt, big = false, className = "aspect-4/5", onOpen }: { items: Slide[]; alt: string; big?: boolean; className?: string; onOpen: (k: number) => void }) {
  const [i, setI] = useState(0);
  const touch = useRef<number | null>(null);
  const timer = useRef<number | undefined>(undefined);
  const n = items.length;
  const go = (d: number) => setI((v) => (v + d + n) % n);
  const stop = () => window.clearInterval(timer.current);
  useEffect(() => stop, []);
  const enter = (e: RPointerEvent) => {
    if (e.pointerType !== "mouse" || n < 2) return;
    setI(1);
    if (n > 2 && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
      stop();
      timer.current = window.setInterval(() => go(1), 1800);
    }
  };
  const leave = (e: RPointerEvent) => {
    if (e.pointerType !== "mouse") return;
    stop();
    setI(0);
  };
  // Tocar una flechita frena el pase automático para no pelearse con el clic
  const manual = (d: number) => { stop(); go(d); };
  const arrow = "absolute top-1/2 z-10 grid h-9 w-9 -translate-y-1/2 place-items-center text-white opacity-70 drop-shadow-[0_1px_3px_rgba(0,0,0,.6)] transition hover:scale-125 hover:opacity-100 focus-visible:opacity-100";
  return (
    <div
      className={`group/sl relative w-full overflow-hidden rounded-xl ${className}`}
      onPointerEnter={enter}
      onPointerLeave={leave}
      onTouchStart={(e) => (touch.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touch.current === null) return;
        const dx = e.changedTouches[0].clientX - touch.current;
        if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
        touch.current = null;
      }}
    >
      <div className="flex h-full transition-transform duration-500 ease-[cubic-bezier(.3,1.2,.5,1)]" style={{ transform: `translateX(-${i * 100}%)` }}>
        {items.map((s, k) => (
          <button key={s.id} onClick={() => { stop(); onOpen(k); }} aria-label={`${alt} ${k + 1}/${n}`} tabIndex={k === i ? 0 : -1} className="relative h-full w-full shrink-0">
            {s.video ? (
              <Live id={s.id} className="absolute inset-0 h-full w-full object-cover" />
            ) : (
              <img src={`${base}${big ? s.id : `${s.id}-t`}.jpg`} alt={k === 0 ? alt : ""} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover/sl:scale-[1.03]" />
            )}
          </button>
        ))}
      </div>
      {n > 1 && (
        <>
          <button onClick={() => manual(-1)} aria-label="Anterior / Previous" className={`${arrow} left-1`}>
            <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M15 5l-7 7 7 7" /></svg>
          </button>
          <button onClick={() => manual(1)} aria-label="Siguiente / Next" className={`${arrow} right-1`}>
            <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M9 5l7 7-7 7" /></svg>
          </button>
          <div className="pointer-events-none absolute inset-x-0 bottom-2.5 flex justify-center gap-1.5">
            {items.map((s, k) => (
              <span key={s.id} className={`h-1.5 rounded-full bg-white shadow-[0_0_3px_rgba(0,0,0,.5)] transition-all duration-300 ${k === i ? "w-5 opacity-100" : "w-1.5 opacity-60"}`} />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

// Visor 3D (model-viewer se carga una sola vez desde CDN). Botón para prender la luz:
// cambia el brillo propio (emissive) de la pantalla y la lamparita, y oscurece el fondo.
function Lamp3D({ hint, loading, on: onTxt, off: offTxt }: { hint: string; loading: string; on: string; off: string }) {
  const [ready, setReady] = useState(false);
  const [lit, setLit] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (customElements.get("model-viewer")) return setReady(true);
    let s = document.querySelector<HTMLScriptElement>("script[data-model-viewer]");
    if (!s) {
      s = document.createElement("script");
      s.type = "module";
      s.src = MODEL_VIEWER;
      s.dataset.modelViewer = "1";
      document.head.appendChild(s);
    }
    customElements.whenDefined("model-viewer").then(() => setReady(true));
  }, []);
  useEffect(() => {
    const mv = box.current?.querySelector("model-viewer") as any;
    if (!mv) return;
    const apply = () => {
      for (const m of mv.model?.materials ?? []) {
        if (m.name === "pantalla") m.setEmissiveFactor(lit ? [1, 0.93, 0.8] : [0, 0, 0]);
        if (m.name === "lamparita") m.setEmissiveFactor(lit ? [1, 0.92, 0.7] : [0, 0, 0]);
      }
      mv.exposure = lit ? 0.75 : 1.05;
    };
    if (mv.loaded) apply();
    mv.addEventListener("load", apply);
    return () => mv.removeEventListener("load", apply);
  }, [ready, lit]);
  const html = `<model-viewer src="${base}lampara.glb" alt="Lámpara Órbita impresa en 3D" camera-controls disable-pan touch-action="pan-y"
    auto-rotate auto-rotate-delay="1500" rotation-per-second="18deg" camera-target="0m 0.16m 0m" camera-orbit="25deg 75deg auto"
    min-camera-orbit="auto 20deg auto" max-camera-orbit="auto 100deg auto" shadow-intensity="1" shadow-softness="0.8"
    exposure="1.05" environment-image="neutral" interaction-prompt="none" style="width:100%;height:100%;background:transparent;--poster-color:transparent"></model-viewer>`;
  return (
    <div className="relative h-105 md:h-130 rounded-4xl border-4 border-[#3b38c9] shadow-[8px_8px_0_#3b38c9] overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_38%,#ff9a52_0%,#f26a10_55%,#c94f05_100%)]" />
      <div className={`absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,#7a3d14_0%,#2a1640_50%,#140a22_100%)] transition-opacity duration-700 ${lit ? "opacity-100" : "opacity-0"}`} />
      <div ref={box} className="relative h-full w-full">
        {ready ? <div className="h-full w-full" dangerouslySetInnerHTML={{ __html: html }} /> : <p className="grid h-full place-items-center font-hand text-2xl text-white">{loading}</p>}
      </div>
      <button
        onClick={() => setLit((v) => !v)}
        aria-pressed={lit}
        className="absolute right-3 top-3 flex items-center gap-2 rounded-full bg-paper px-4 py-1.5 font-display text-sm text-[#3b38c9] shadow-[3px_3px_0_#3b38c9] transition hover:-translate-y-0.5"
      >
        <span className={`h-2.5 w-2.5 rounded-full transition ${lit ? "bg-sun shadow-[0_0_8px_3px_#ffc53d]" : "bg-[#3b38c9]/30"}`} />
        {lit ? offTxt : onTxt}
      </button>
      <span className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-[#3b38c9] px-4 py-1 font-display text-sm text-paper">↻ {hint}</span>
    </div>
  );
}

export default function MarteShowcase() {
  const { lang } = useLang();
  const t = txt[lang];
  const a = about[lang];
  const [open, setOpen] = useState<Media | null>(null);
  const modalTouch = useRef<number | null>(null);
  const hearts: Slide[] = [{ id: "llavero-corazon" }, { id: "llaveros-corazon" }];
  const fairies: Slide[] = ["hadita-arbol", "haditas-tarjetas", "haditas-tarjetas-2", "hadita-llaves", "hadita"].map((id) => ({ id }));

  // Abre la vista grande con todo el grupo de fotos, para poder pasarlas ahí también
  const showGroup = (group: Slide[], k: number, label: T2) => setOpen({ id: group[k].id, video: group[k].video, label, group, idx: k });
  const step = (d: number) =>
    setOpen((o) => {
      if (!o?.group || o.group.length < 2) return o;
      const k = ((o.idx ?? 0) + d + o.group.length) % o.group.length;
      return { ...o, id: o.group[k].id, video: o.group[k].video, idx: k };
    });

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const tile = "group relative block w-full overflow-hidden rounded-2xl border-4 border-[#3b38c9] bg-white shadow-[5px_5px_0_#3b38c9] transition duration-300 ease-[cubic-bezier(.3,1.8,.5,1)] hover:-translate-y-1 hover:rotate-1";
  const cap = "absolute inset-x-0 bottom-0 bg-[#3b38c9]/90 px-3 py-1.5 text-left font-display text-sm text-paper";
  const card = "rounded-3xl border-4 border-[#3b38c9] bg-white p-4 shadow-[6px_6px_0_#3b38c9]";

  return (
    <section id="marte" className="bg-[#f6efe2] px-6 py-24 text-ink">
      {/* Presentación + Instagram */}
      <div className="mx-auto grid max-w-6xl items-start gap-12 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <img src="/logos/marte.png" alt="MARTE estudio" className="w-60 md:w-72" />
          <p className="mt-6 font-hand text-3xl text-[#f26a10]">{t.tag}</p>
          <h3 className="mt-1 font-display text-4xl leading-tight text-[#3b38c9] md:text-5xl">{a.title}</h3>
          <p className="mt-5 text-xl font-semibold leading-relaxed">{a.lead}</p>
          {a.body.map((p) => <p key={p.slice(0, 20)} className="mt-4 max-w-[62ch] leading-relaxed">{p}</p>)}
          <p className="mt-6 border-l-4 border-[#f26a10] pl-4 font-hand text-2xl leading-snug text-[#3b38c9]">{a.close}</p>
          <p className="mt-6 text-sm leading-relaxed opacity-80"><span className="font-display text-base text-[#3b38c9]">{a.originT} · </span>{a.origin}</p>
          <ul className="mt-6 flex flex-wrap gap-2">
            {t.chips.map((c) => <li key={c} className="badge badge-lg border-4 border-[#3b38c9] bg-paper px-4 py-4 font-display text-[#3b38c9]">{c}</li>)}
          </ul>
        </div>

        {/* Perfil de Instagram (como se ve hoy) */}
        <div className="mx-auto w-full max-w-md rounded-4xl border-4 border-[#3b38c9] bg-white p-4 text-left shadow-[8px_8px_0_#3b38c9] lg:sticky lg:top-24">
          <a href={IG} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-1.5 font-semibold"><img src="/logos/instagram.png" alt="" className="h-5 w-5" />marte.estudi0</a>
          <div className="mt-4 flex items-center gap-4">
            <div className="grid h-20 w-20 shrink-0 place-items-center rounded-full bg-[#3b38c9] p-2"><img src="/logos/marte.png" alt="MARTE estudio" className="w-full brightness-0 invert" /></div>
            <div className="grid flex-1 grid-cols-3 text-center text-sm">
              {([[igStats.posts, a.posts], [igStats.followers, a.followers], [igStats.following, a.following]] as const).map(([n, l]) => (
                <div key={l}><p className="text-lg font-bold">{n}</p><p className="opacity-70">{l}</p></div>
              ))}
            </div>
          </div>
          <p className="mt-3 font-semibold">MARTE estudio 🪐</p>
          {a.bio.map((l) => <p key={l} className="text-sm leading-snug">{l}</p>)}
          <a href={IG} target="_blank" rel="noopener noreferrer" className="mt-4 block rounded-xl bg-[#0095f6] py-1.5 text-center font-semibold text-white transition hover:brightness-110">{a.follow}</a>
          <div className="mt-4 flex flex-col items-start">
            <div className="grid h-16 w-16 place-items-center rounded-full border-2 border-[#dbdbdb] p-0.5"><img src={`${base}ig/clientes.jpg`} alt="" className="h-full w-full rounded-full object-cover" /></div>
            <p className="mt-1 w-16 text-center text-xs">💬 {a.highlight}</p>
          </div>
          <div className="mt-4 grid grid-cols-3 gap-0.5">
            {igPosts.map((p) => {
              const inner = (
                <>
                  <img src={`${base}ig/${p.id}.jpg`} alt={p[lang]} loading="lazy" className="h-full w-full object-cover transition duration-300 group-hover:scale-105 group-hover:brightness-90" />
                  {p.reel && <span aria-hidden="true" className="absolute right-1.5 top-1.5 grid h-6 w-6 place-items-center rounded bg-white/90 text-xs text-[#3b38c9]">▶</span>}
                </>
              );
              return p.reel ? (
                <button key={p.id} onClick={() => setOpen({ id: "ig/reel", video: true, label: { es: p.es, en: p.en } })} aria-label={a.watch} className="group relative block aspect-3/4 overflow-hidden">{inner}</button>
              ) : (
                <a key={p.id} href={IG} target="_blank" rel="noopener noreferrer" aria-label={p[lang]} className="group relative block aspect-3/4 overflow-hidden">{inner}</a>
              );
            })}
          </div>
          <a href={IG} target="_blank" rel="noopener noreferrer" className="mt-4 block text-center font-display text-[#3b38c9] hover:underline">{t.igBtn}</a>
        </div>
      </div>

      {/* Lámpara 3D + fotos vivas */}
      <div className="mx-auto mt-24 grid max-w-6xl items-start gap-10 lg:grid-cols-2">
        <Lamp3D hint={t.drag} loading={t.loading} on={t.lightOn} off={t.lightOff} />
        <div>
          <h3 className="font-display text-5xl leading-none text-[#3b38c9]">{t.lampTitle}</h3>
          <p className="mt-4 text-lg leading-relaxed">{t.lampP}</p>
          <p className="mt-2 text-sm opacity-70">{t.credit}</p>
          <div className="mt-6 grid grid-cols-3 gap-3">
            {lamp.map((m) => (
              <button key={m.id} onClick={() => setOpen(m)} aria-label={m.label[lang]} className={`${tile} aspect-3/4`}>
                <Live id={m.id} className="absolute inset-0 h-full w-full object-cover" />
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Colección MARTE */}
      <div className="mx-auto mt-24 max-w-6xl">
        <h3 className="text-center font-display text-4xl text-[#3b38c9]">{t.collection}</h3>
        <p className="mt-2 text-center font-hand text-2xl text-[#f26a10]">{t.collectionP}</p>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((p) => (
            <article key={p.id} className={`${card} ${p.wide ? "sm:col-span-2" : ""}`}>
              <Slides items={[{ id: p.id }, ...(p.more ?? [])]} alt={p.name[lang]} big={p.wide} className={p.wide ? "aspect-4/5 sm:aspect-8/5" : "aspect-4/5"} onOpen={(k) => showGroup([{ id: p.id }, ...(p.more ?? [])], k, p.name)} />
              <h4 className="mt-3 font-display text-2xl text-[#3b38c9]">{p.name[lang]}</h4>
              <p className="mt-1">{p.desc[lang]}</p>
            </article>
          ))}
        </div>
      </div>

      {/* En el taller */}
      <div className="mx-auto mt-24 max-w-6xl">
        <h3 className="text-center font-display text-4xl text-[#3b38c9]">{t.taller}</h3>
        <p className="mt-2 text-center font-hand text-2xl text-[#f26a10]">{t.tallerP}</p>
        <div className="mt-8 grid grid-cols-2 gap-5 md:grid-cols-4">
          {taller.map((m, i) => (
            <button key={m.id} onClick={() => setOpen(m)} aria-label={m.label[lang]} className={`${tile} aspect-3/4`} style={{ rotate: `${i % 2 ? 1.5 : -1.5}deg` }}>
              {m.video ? <Live id={m.id} className="absolute inset-0 h-full w-full object-cover" /> : <img src={`${base}${m.id}-t.jpg`} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />}
              <span className={cap}>{m.label[lang]}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Pedidos personalizados */}
      <div className="mx-auto mt-24 max-w-6xl">
        <h3 className="text-center font-display text-4xl text-[#3b38c9]">{t.custom}</h3>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          <article className={`${card} md:row-span-2`}>
            <video src={`${base}abanicos-reel.mp4`} poster={`${base}abanicos-reel-t.jpg`} controls muted playsInline preload="none" className="aspect-9/16 w-full rounded-xl bg-ink object-cover" />
            <h4 className="mt-3 font-display text-2xl text-[#3b38c9]">{t.fans}</h4>
            <p className="mt-1">{t.fansP}</p>
            <div className="mt-3 grid grid-cols-3 gap-2">
              {(["abanico-violeta", "abanicos", "abanico-rosa"] as const).map((id) => (
                <button key={id} onClick={() => setOpen({ id, label: { es: t.fans, en: t.fans } })} className="aspect-square overflow-hidden rounded-lg border-2 border-[#3b38c9]">
                  <img src={`${base}${id}-t.jpg`} alt="" loading="lazy" className="h-full w-full object-cover transition hover:scale-110" />
                </button>
              ))}
            </div>
          </article>
          <article className={card}>
            <Slides items={hearts} alt={t.hearts} onOpen={(k) => showGroup(hearts, k, { es: t.hearts, en: t.hearts })} />
            <h4 className="mt-3 font-display text-2xl text-[#3b38c9]">{t.hearts}</h4>
            <p className="mt-1">{t.heartsP}</p>
          </article>
          <article className={card}>
            <button onClick={() => setOpen({ id: "pasta", video: true, label: { es: t.pasta, en: t.pasta } })} className="relative block aspect-4/5 w-full overflow-hidden rounded-xl">
              <Live id="pasta" className="absolute inset-0 h-full w-full object-cover" />
            </button>
            <h4 className="mt-3 font-display text-2xl text-[#3b38c9]">{t.pasta}</h4>
            <p className="mt-1">{t.pastaP}</p>
          </article>
          <article className={`${card} md:col-span-2`}>
            <div className="grid items-center gap-5 sm:grid-cols-2">
              <Slides items={fairies} alt={t.fairy} onOpen={(k) => showGroup(fairies, k, { es: t.fairy, en: t.fairy })} />
              <div>
                <h4 className="font-display text-2xl text-[#3b38c9]">{t.fairy}</h4>
                <p className="mt-1">{t.fairyP}</p>
              </div>
            </div>
          </article>
          <article className={`${card} md:col-span-3`}>
            <div className="grid items-center gap-5 md:grid-cols-[1fr_2fr]">
              <div>
                <h4 className="font-display text-2xl text-[#3b38c9]">{t.birth}</h4>
                <p className="mt-1">{t.birthP}</p>
              </div>
              <div className="grid grid-cols-3 gap-3">
                {(["nacimiento", "nacimiento-pared", "nacimiento-puerta"] as const).map((id, i) => (
                  <button key={id} onClick={() => setOpen({ id, label: { es: t.birth, en: t.birth } })} className="aspect-9/16 overflow-hidden rounded-xl border-2 border-[#3b38c9]" style={{ rotate: `${(i - 1) * 1.5}deg` }}>
                    <img src={`${base}${id}-t.jpg`} alt="" loading="lazy" className="h-full w-full object-cover transition hover:scale-105" />
                  </button>
                ))}
              </div>
            </div>
          </article>
        </div>
      </div>

      {/* Vista ampliada (modal de DaisyUI) */}
      {open && (
        <div className="modal modal-open" role="dialog" aria-modal="true" onClick={() => setOpen(null)}>
          <div className="modal-box max-w-3xl border-4 border-[#3b38c9] bg-[#f6efe2] p-4 text-center" onClick={(e) => e.stopPropagation()}>
            <div className="relative inline-block max-w-full"
              onTouchStart={(e) => (modalTouch.current = e.touches[0].clientX)}
              onTouchEnd={(e) => {
                if (modalTouch.current === null) return;
                const dx = e.changedTouches[0].clientX - modalTouch.current;
                if (Math.abs(dx) > 40) step(dx < 0 ? 1 : -1);
                modalTouch.current = null;
              }}>
              {open.video ? (
                <video key={open.id} src={`${base}${open.id}.mp4`} poster={`${base}${open.id}.jpg`} autoPlay muted={!open.id.startsWith("ig/")} controls={open.id.startsWith("ig/")} loop playsInline className="mx-auto max-h-[70vh] max-w-full rounded-xl border-4 border-[#3b38c9]" />
              ) : (
                <img key={open.id} src={`${base}${open.id}.jpg`} alt={open.label[lang]} className="mx-auto max-h-[70vh] max-w-full rounded-xl border-4 border-[#3b38c9]" />
              )}
              {open.group && open.group.length > 1 && (
                <>
                  {([-1, 1] as const).map((d) => (
                    <button key={d} onClick={() => step(d)} aria-label={d < 0 ? "Anterior / Previous" : "Siguiente / Next"}
                      className={`absolute top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center text-white opacity-80 drop-shadow-[0_1px_4px_rgba(0,0,0,.7)] transition hover:scale-125 hover:opacity-100 ${d < 0 ? "left-1" : "right-1"}`}>
                      <svg viewBox="0 0 24 24" className="h-8 w-8" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d={d < 0 ? "M15 5l-7 7 7 7" : "M9 5l7 7-7 7"} /></svg>
                    </button>
                  ))}
                  <div className="pointer-events-none absolute inset-x-0 bottom-3 flex justify-center gap-1.5">
                    {open.group.map((g, k) => (
                      <span key={g.id} className={`h-1.5 rounded-full bg-white shadow-[0_0_3px_rgba(0,0,0,.5)] transition-all duration-300 ${k === open.idx ? "w-5 opacity-100" : "w-1.5 opacity-60"}`} />
                    ))}
                  </div>
                </>
              )}
            </div>
            <p className="mt-3 font-display text-2xl text-[#3b38c9]">{open.label[lang]}</p>
            <div className="modal-action justify-center">
              <button onClick={() => setOpen(null)} className="rounded-full border-4 border-[#3b38c9] bg-paper px-5 py-1 font-display text-[#3b38c9]">✕ {t.close}</button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}