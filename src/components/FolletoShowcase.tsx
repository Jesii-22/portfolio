import { useState, type CSSProperties } from "react";
import { useLang } from "../useLang";

const base = "/trabajos/moda-medio-ambiente/";
const FIGMA = "https://www.figma.com/proto/PKHrtOB1g3HYIRMSF11Mou/infografia-DI?page-id=0%3A1&node-id=148%3A79&viewport=-233%2C-192%2C0.14&scaling=scale-down&starting-point-node-id=148%3A79&show-proto-sidebar=1";

const txt = {
  es: {
    tag: "Infografía digital · Campaña", title: "El verdadero precio del estilo",
    p: "Una campaña para concientizar sobre el impacto de la moda en el medio ambiente: un cartel en la vía pública con un QR que lleva a una infografía animada e interactiva, y un folleto para seguir informándose.",
    figma: "Ver la infografía interactiva →", open: "Abrir folleto", close: "Cerrar folleto", flip: "Dar vuelta", hint: "Tocá el folleto para abrirlo",
    poster: "Cartel en la vía pública: el QR lleva a la infografía.",
  },
  en: {
    tag: "Digital infographic · Campaign", title: "The true price of style",
    p: "A campaign to raise awareness about fashion's impact on the environment: a street poster with a QR code that leads to an animated, interactive infographic, and a flyer to keep learning more.",
    figma: "See the interactive infographic →", open: "Open flyer", close: "Close flyer", flip: "Flip", hint: "Tap the flyer to open it",
    poster: "Street poster: the QR code leads to the infographic.",
  },
};

const faceBase: CSSProperties = { position: "absolute", inset: 0, backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden", overflow: "hidden", borderRadius: "2px 6px 6px 2px", boxShadow: "inset 0 0 0 1px rgba(0,0,0,.12)" };
const spineLeft = "linear-gradient(to right, rgba(0,0,0,.24), rgba(0,0,0,0) 14%)";
const spineRight = "linear-gradient(to left, rgba(0,0,0,.24), rgba(0,0,0,0) 14%)";

function Face({ src, back, shade }: { src: string; back?: boolean; shade: string }) {
  return (
    <div style={{ ...faceBase, transform: back ? "rotateY(180deg)" : undefined }}>
      <img src={base + src} alt="" draggable={false} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
      <div style={{ position: "absolute", inset: 0, background: shade, pointerEvents: "none" }} />
    </div>
  );
}

// Folleto en 3D: se abre al tocarlo, se puede dar vuelta y sigue al mouse.
export default function FolletoShowcase() {
  const { lang } = useLang();
  const t = txt[lang];
  const [open, setOpen] = useState(false);
  const [flipped, setFlipped] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const toggleOpen = () => { setFlipped(false); setOpen((o) => !o); };
  const flip = () => { setOpen(false); setFlipped((f) => !f); };

  return (
    <section id="moda" className="bg-[#e6e6e1] text-ink px-6 py-24">
      <style>{`
        @keyframes fv-sway { 0%,100% { transform: rotateY(-9deg) rotateX(2deg); } 50% { transform: rotateY(9deg) rotateX(-1deg); } }
        .fv-sway { animation: fv-sway 7s ease-in-out infinite; transform-style: preserve-3d; }
        @media (prefers-reduced-motion: reduce) { .fv-sway { animation: none; } }
      `}</style>

      <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">
        <div>
          <p className="font-hand text-3xl text-[#2fa893]">{t.tag}</p>
          <h2 className="font-display text-5xl md:text-6xl leading-none text-[#e0234e]">{t.title}</h2>
          <p className="mt-5 text-lg leading-relaxed max-w-[46ch]">{t.p}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={FIGMA} target="_blank" rel="noopener noreferrer" className="rounded-full border-4 border-ink bg-[#3bb8a6] px-6 py-2 font-display text-lg shadow-[4px_4px_0_var(--color-ink)] transition hover:-translate-y-1 hover:rotate-1">{t.figma}</a>
          </div>
        </div>

        <div>
          <div
            data-grab
            role="button"
            tabIndex={0}
            aria-label={open ? t.close : t.open}
            onClick={toggleOpen}
            onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), toggleOpen())}
            onPointerMove={(e) => {
              if (e.pointerType !== "mouse") return;
              const r = e.currentTarget.getBoundingClientRect();
              setTilt({ x: ((e.clientX - r.left) / r.width - 0.5) * 20, y: -((e.clientY - r.top) / r.height - 0.5) * 14 });
            }}
            onPointerLeave={() => setTilt({ x: 0, y: 0 })}
            className="relative grid place-items-center cursor-pointer"
            style={{ ["--w" as string]: "clamp(150px, 22vw, 240px)", height: "calc(var(--w) * 1.414 + 70px)", perspective: "1600px" }}
          >
            {/* sombra en el piso */}
            <div aria-hidden="true" className="absolute bottom-3 left-1/2 h-6 -translate-x-1/2 rounded-full bg-black/35 blur-md transition-all duration-700" style={{ width: open ? "calc(var(--w) * 2.1)" : "calc(var(--w) * 1.1)" }} />
            <div className="fv-sway" style={{ transformStyle: "preserve-3d" }}>
              <div
                style={{
                  position: "relative", width: "var(--w)", height: "calc(var(--w) * 1.414)", transformStyle: "preserve-3d",
                  transform: `translateX(${open ? "calc(var(--w) / 2)" : "0px"}) rotateX(${tilt.y}deg) rotateY(${tilt.x + (flipped ? 180 : 0)}deg)`,
                  transition: "transform .8s cubic-bezier(.4,.1,.2,1)",
                }}
              >
                {/* hoja de atrás: interior derecho / contratapa */}
                <div style={{ position: "absolute", inset: 0, transformStyle: "preserve-3d" }}>
                  <Face src="interior-der.jpg" shade={spineLeft} />
                  <Face src="contratapa.jpg" back shade={spineRight} />
                </div>
                {/* tapa: se abre desde el lomo (borde izquierdo) */}
                <div style={{ position: "absolute", inset: 0, transformStyle: "preserve-3d", transformOrigin: "left center", transform: `translateZ(1px) rotateY(${open ? -180 : 0}deg)`, transition: "transform .9s cubic-bezier(.4,.1,.2,1)" }}>
                  <Face src="tapa.jpg" shade={spineLeft} />
                  <Face src="interior-izq.jpg" back shade={spineRight} />
                </div>
              </div>
            </div>
          </div>
          <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
            <button onClick={toggleOpen} className="rounded-full border-4 border-ink bg-[#e0234e] px-5 py-1 font-display text-white shadow-[3px_3px_0_var(--color-ink)] transition hover:-translate-y-0.5">{open ? t.close : t.open}</button>
            <button onClick={flip} className="rounded-full border-4 border-ink bg-paper px-5 py-1 font-display shadow-[3px_3px_0_var(--color-ink)] transition hover:-translate-y-0.5">↻ {t.flip}</button>
          </div>
          <p className="mt-3 text-center font-hand text-2xl text-[#2fa893]">{t.hint}</p>
        </div>
      </div>

      <figure className="mx-auto mt-20 max-w-4xl">
        <img src={base + "cartel.jpg"} alt={t.poster} loading="lazy" className="w-full h-auto rotate-1 rounded-2xl border-4 border-ink shadow-[8px_8px_0_var(--color-ink)]" />
        <figcaption className="mt-5 text-center font-hand text-3xl">{t.poster}</figcaption>
      </figure>
    </section>
  );
}