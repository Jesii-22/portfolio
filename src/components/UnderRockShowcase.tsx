import { useState } from "react";
import { useLang } from "../useLang";

const base = "/trabajos/underrock/";
const PROTO = "https://www.figma.com/proto/ElHagcXGyfveGNSLhXpRTd/pantalla-media-alta-UnderRock?node-id=53-918&p=f&t=D3jEOpNxWrRkPy3i-1&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=199%3A2364";
const DESIGN = "https://www.figma.com/design/ElHagcXGyfveGNSLhXpRTd/pantalla-media-alta-UnderRock?node-id=0-1&t=xCO3g58gP4ZKck8L-1";
const EMBED = `https://www.figma.com/embed?embed_host=share&url=${encodeURIComponent(PROTO)}`;

const slides = [
  { src: "problema.jpg", es: "El problema", en: "The problem" },
  { src: "investigacion.jpg", es: "Investigación", en: "Research" },
  { src: "solucion.jpg", es: "La solución", en: "The solution" },
  { src: "version-2.jpg", es: "Versión 2.0", en: "Version 2.0" },
];

const txt = {
  es: {
    tag: "UX / UI · App · UMAI UX Challenge 2022", title: "UnderRock",
    p: "Una app que facilita encontrar recitales nocturnos de bandas de rock under en el momento que quieras. Nació de una investigación: 9 de cada 10 personas encuestadas creen que hay poca información sobre estos recitales.",
    role: "Mi rol: UX Designer, en un equipo de 5 personas.",
    proto: "Abrir el prototipo en Figma ↗", design: "Ver los diseños en Figma ↗",
    hint: "Probá el prototipo: tocá y navegá la app.", fallback: "Si el prototipo no carga, abrilo en Figma.", play: "▶ Probar la app", loading: "Cargando el prototipo…",
    deck: "Presentación del proyecto", prev: "Anterior", next: "Siguiente",
  },
  en: {
    tag: "UX / UI · App · UMAI UX Challenge 2022", title: "UnderRock",
    p: "An app that makes it easy to find late-night shows by underground rock bands, whenever you want. It started with research: 9 out of 10 people surveyed think there is little information about these shows.",
    role: "My role: UX Designer, in a team of 5.",
    proto: "Open the prototype in Figma ↗", design: "See the designs in Figma ↗",
    hint: "Try the prototype: tap and navigate the app.", fallback: "If the prototype doesn't load, open it in Figma.", play: "▶ Try the app", loading: "Loading the prototype…",
    deck: "Project presentation", prev: "Previous", next: "Next",
  },
};

// Proyecto UX/UI: prototipo de Figma funcionando dentro de un celular + las diapositivas clave de la presentación.
export default function UnderRockShowcase() {
  const { lang } = useLang();
  const t = txt[lang];
  const [i, setI] = useState(0);
  // El prototipo de Figma es pesado: se carga recién cuando alguien toca "Probar la app"
  const [play, setPlay] = useState(false);
  const [ready, setReady] = useState(false);
  const go = (d: number) => setI((n) => (n + d + slides.length) % slides.length);
  const link = "rounded-full border-4 border-white px-5 py-2 font-display transition hover:-translate-y-1";

  return (
    <section id="underrock" className="bg-black text-white px-6 py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">
        <div>
          <p className="font-hand text-3xl text-[#9b7bd9]">{t.tag}</p>
          <h2 className="font-display text-6xl md:text-8xl leading-none text-[#e8202a]">{t.title}</h2>
          <p className="mt-5 text-lg leading-relaxed max-w-[46ch]">{t.p}</p>
          <p className="mt-3 font-semibold text-[#9b7bd9]">{t.role}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={PROTO} target="_blank" rel="noopener noreferrer" className={`${link} bg-[#e8202a]`}>{t.proto}</a>
            <a href={DESIGN} target="_blank" rel="noopener noreferrer" className={`${link} bg-black`}>{t.design}</a>
          </div>
        </div>

        <div className="text-center">
          <div className="mx-auto rounded-[2.4rem] border-[6px] border-[#2a2a2e] bg-[#2a2a2e] shadow-[10px_10px_0_#9b7bd9]" style={{ width: "clamp(240px, 70vw, 300px)", aspectRatio: "9 / 19" }}>
            <div className="relative h-full w-full overflow-hidden rounded-[1.9rem] bg-black">
              {play && <iframe title="UnderRock — prototipo en Figma" src={EMBED} allowFullScreen onLoad={() => setReady(true)} className="h-full w-full border-0 bg-black" />}
              {(!play || !ready) && (
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-6 bg-[radial-gradient(circle_at_50%_35%,#2a1440,#000_70%)] px-6">
                  <span className="font-display text-5xl leading-none text-[#e8202a]">UnderRock</span>
                  {play ? (
                    <span className="flex flex-col items-center gap-3 text-sm text-white/80">
                      <span className="h-8 w-8 animate-spin rounded-full border-4 border-white/20 border-t-[#e8202a]" />{t.loading}
                    </span>
                  ) : (
                    <button onClick={() => setPlay(true)} className="rounded-full border-4 border-white bg-[#e8202a] px-6 py-2 font-display text-lg transition hover:scale-105">{t.play}</button>
                  )}
                </div>
              )}
            </div>
          </div>
          <p className="mt-6 font-hand text-2xl text-[#9b7bd9]">{t.hint}</p>
          <p className="text-sm opacity-70">{t.fallback}</p>
        </div>
      </div>

      {/* Presentación */}
      <div className="mx-auto mt-20 max-w-3xl">
        <h3 className="font-display text-3xl text-center">{t.deck}</h3>
        <div className="relative mt-6 overflow-hidden rounded-2xl border-4 border-white bg-black">
          <img key={slides[i].src} src={base + slides[i].src} alt={slides[i][lang]} className="block h-auto w-full" style={{ animation: "ur-in .4s ease-out both" }} />
          <button onClick={() => go(-1)} aria-label={t.prev} className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full border-4 border-black bg-white px-3 py-1 font-display text-black transition hover:scale-110">‹</button>
          <button onClick={() => go(1)} aria-label={t.next} className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full border-4 border-black bg-white px-3 py-1 font-display text-black transition hover:scale-110">›</button>
        </div>
        <div className="mt-4 flex items-center justify-center gap-3">
          {slides.map((s, n) => (
            <button key={s.src} onClick={() => setI(n)} aria-label={s[lang]} aria-current={n === i} className={`h-3 rounded-full transition-all ${n === i ? "w-8 bg-[#e8202a]" : "w-3 bg-white/40 hover:bg-white/70"}`} />
          ))}
        </div>
        <p className="mt-3 text-center font-hand text-2xl text-[#9b7bd9]">{slides[i][lang]}</p>
      </div>
      <style>{`@keyframes ur-in { from { opacity: 0; transform: scale(.98); } to { opacity: 1; transform: none; } } @media (prefers-reduced-motion: reduce) { img { animation: none !important; } }`}</style>
    </section>
  );
}