import { useEffect, useState } from "react";
import { useLang } from "../useLang";

const base = "/trabajos/palabreandonos/";
type Screen = "home" | "entradas" | "elenco";

const txt = {
  es: {
    tag: "Diseño web · Teatro", title: "Palabreándonos",
    p: "Diseño web para una performance teatral en el Teatro Tadrón: información de la obra, elenco, galería, ubicación y reserva de entradas. Pensado para transmitir el clima de barrio de la obra, en versión web y celular.",
    hint: "Probalo: scrolleá la pantalla, tocá el ícono de la entrada o “Ver más” en el elenco.",
    chips: ["Adobe XD", "Web", "Celular"], sent: "¡Reserva enviada! 🎟️",
    back: "Volver", tickets: "Reservar entradas", more: "Ver más del elenco", close: "Cerrar", send: "Enviar",
  },
  en: {
    tag: "Web design · Theater", title: "Palabreándonos",
    p: "Web design for a theater performance at Teatro Tadrón: show information, cast, gallery, location and ticket booking. Designed to convey the neighborhood feel of the play, in desktop and mobile versions.",
    hint: "Try it: scroll the screen, tap the ticket icon or “Ver más” in the cast section.",
    chips: ["Adobe XD", "Web", "Mobile"], sent: "Booking sent! 🎟️",
    back: "Back", tickets: "Book tickets", more: "More about the cast", close: "Close", send: "Send",
  },
};

// Zona tocable sobre la imagen (posición y tamaño en % de la imagen)
function Hot({ l, t, w, h, label, onClick, pulse }: { l: number; t: number; w: number; h: number; label: string; onClick: () => void; pulse?: boolean }) {
  return (
    <button aria-label={label} title={label} onClick={onClick} className="absolute rounded-lg" style={{ left: `${l}%`, top: `${t}%`, width: `${w}%`, height: `${h}%` }}>
      {pulse && <span className="pointer-events-none absolute inset-0 animate-ping rounded-lg border-4 border-[#e0234e]" />}
    </button>
  );
}

// Mockup interactivo: compu + celular con el diseño web, navegable con las zonas tocables.
export default function WebMockupShowcase() {
  const { lang } = useLang();
  const t = txt[lang];
  const [screen, setScreen] = useState<Screen>("home");
  const [sent, setSent] = useState(false);

  useEffect(() => {
    if (!sent) return;
    const id = setTimeout(() => { setSent(false); setScreen("home"); }, 1800);
    return () => clearTimeout(id);
  }, [sent]);

  return (
    <section id="palabreandonos" className="bg-[#ddd6c0] text-ink px-6 py-24 overflow-hidden">
      <style>{`
        @keyframes wm-in { from { opacity: 0; transform: scale(.97); } to { opacity: 1; transform: none; } }
        .wm-in { animation: wm-in .35s ease-out both; }
        @media (prefers-reduced-motion: reduce) { .wm-in { animation: none; } }
      `}</style>

      <div className="mx-auto max-w-2xl text-center">
        <p className="font-hand text-3xl text-[#5c7068]">{t.tag}</p>
        <h2 className="font-display text-6xl md:text-7xl leading-none text-[#a84f5e]">{t.title}</h2>
        <p className="mt-5 text-lg leading-relaxed">{t.p}</p>
        <ul className="mt-5 flex flex-wrap justify-center gap-2">
          {t.chips.map((c) => <li key={c} className="rounded-full border-4 border-ink bg-[#8fa098] px-4 py-0.5 font-display">{c}</li>)}
        </ul>
      </div>

      <div className="relative mx-auto mt-14 mb-16 w-full max-w-215">
        {/* Compu */}
        <div className="rounded-t-[1.4rem] border-4 border-ink bg-[#1b1b1f] p-[2.2%] pb-[2.4%] shadow-[10px_10px_0_var(--color-ink)]">
          <div className="mx-auto mb-[1.2%] h-1.5 w-1.5 rounded-full bg-[#4b4b55]" aria-hidden="true" />
          <div className="relative flex flex-col overflow-hidden rounded-md bg-[#ddd6c0]" style={{ aspectRatio: "16 / 10" }}>
            {/* barra del navegador */}
            <div className="flex h-6 shrink-0 items-center gap-1.5 bg-[#e9e5d6] px-3" aria-hidden="true">
              <span className="h-2 w-2 rounded-full bg-[#e0234e]" /><span className="h-2 w-2 rounded-full bg-sun" /><span className="h-2 w-2 rounded-full bg-[#3bb8a6]" />
              <span className="ml-3 rounded-full bg-white/80 px-3 text-[10px] leading-4 text-ink/70">palabreandonos.com</span>
            </div>
            <div className="relative min-h-0 flex-1">
              {/* inicio (se mantiene montado para conservar el scroll) */}
              <div className="absolute inset-0 overflow-y-auto" style={{ scrollbarWidth: "thin" }}>
                <div className="relative">
                  <img src={base + "home.jpg"} alt="" draggable={false} className="block h-auto w-full" />
                  <Hot l={34} t={22.7} w={36} h={2.5} label={t.tickets} onClick={() => setScreen("entradas")} pulse />
                  <Hot l={42} t={35.6} w={16} h={1.6} label={t.more} onClick={() => setScreen("elenco")} pulse />
                </div>
              </div>

              {screen === "entradas" && (
                <div className="wm-in absolute inset-0 overflow-y-auto bg-[#ddd6c0]">
                  <div className="relative">
                    <img src={base + "entradas.jpg"} alt="" draggable={false} className="block h-auto w-full" />
                    <Hot l={2.2} t={3.3} w={3.1} h={5.6} label={t.close} onClick={() => setScreen("home")} />
                    <Hot l={22.7} t={85.6} w={10.4} h={5.6} label={t.send} onClick={() => setSent(true)} pulse />
                  </div>
                  {sent && <div className="wm-in absolute inset-0 grid place-items-center bg-black/30"><p className="rounded-full border-4 border-ink bg-[#3bb8a6] px-6 py-2 font-display text-lg md:text-2xl">{t.sent}</p></div>}
                </div>
              )}

              {screen === "elenco" && (
                <div className="wm-in absolute inset-0 overflow-y-auto bg-[#ddd6c0]">
                  <div className="relative">
                    <img src={base + "elenco.jpg"} alt="" draggable={false} className="block h-auto w-full" />
                    <Hot l={2.1} t={0.9} w={3.2} h={4.5} label={t.close} onClick={() => setScreen("home")} />
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
        {/* base de la compu */}
        <div className="relative mx-auto -mt-px h-4 w-[112%] translate-x-[-5.4%] rounded-b-[1.2rem] border-4 border-t-0 border-ink bg-[#c9c9d0]" aria-hidden="true">
          <div className="mx-auto h-1.5 w-[16%] rounded-b-lg bg-[#9a9aa5]" />
        </div>

        {/* Celular */}
        <div className="relative mx-auto mt-10 w-[44%] max-w-[190px] rounded-4xl border-[5px] border-[#1b1b1f] bg-[#1b1b1f] shadow-[8px_8px_0_rgba(29,16,48,.55)] md:absolute md:-bottom-10 md:-right-12 md:mt-0 md:w-[22%]" style={{ aspectRatio: "9 / 19.5" }}>
          <div className="absolute left-1/2 top-1 z-10 h-1.5 w-1/3 -translate-x-1/2 rounded-full bg-[#1b1b1f]" aria-hidden="true" />
          <div className="h-full overflow-y-auto rounded-[1.6rem] bg-[#ddd6c0]" style={{ scrollbarWidth: "none" }}>
            <img src={base + "movil.jpg"} alt="" draggable={false} className="block h-auto w-full" />
          </div>
        </div>
      </div>

      <p className="text-center font-hand text-3xl text-[#5c7068]">{t.hint}</p>
    </section>
  );
}