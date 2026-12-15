import { useEffect, useRef, useState } from "react";
import { useLang } from "../useLang";

type Txt = { name: string; desc: string };
type Props = { roman: string; art: string; color: string; es: Txt; en: Txt };

// Carta de tarot que se da vuelta:
// - compu: al pasar el mouse
// - celular: sola, cuando la carta llega al centro de la pantalla
// - en los dos: también al tocarla
export default function TarotCard({ roman, art, color, es, en }: Props) {
  const [flipped, setFlipped] = useState(false);
  const { lang } = useLang();
  const txt = lang === "es" ? es : en;
  const ref = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!matchMedia("(hover: none)").matches) return;
    const io = new IntersectionObserver(([e]) => setFlipped(e.isIntersecting), { rootMargin: "-42% 0px -42% 0px" });
    io.observe(ref.current!);
    return () => io.disconnect();
  }, []);

  const face = "absolute inset-0 rounded-2xl border-4 border-ink p-4 sm:p-5 flex flex-col [backface-visibility:hidden]";

  return (
    <button
      ref={ref}
      onClick={() => setFlipped((f) => !f)}
      onPointerEnter={(e) => e.pointerType === "mouse" && setFlipped(true)}
      onPointerLeave={(e) => e.pointerType === "mouse" && setFlipped(false)}
      aria-label={txt.name}
      aria-pressed={flipped}
      className="h-72 w-full max-w-64 [perspective:1000px] transition duration-300 hover:-translate-y-2 sm:h-96 focus-visible:outline-4 focus-visible:outline-sun"
    >
      <div className="relative h-full w-full transition-transform duration-700 ease-[cubic-bezier(.3,1.3,.5,1)] [transform-style:preserve-3d]" style={{ transform: flipped ? "rotateY(180deg)" : "none" }}>
        <div className={`${face} items-center justify-between text-ink`} style={{ background: color }}>
          <span className="font-display text-lg sm:text-xl">{roman}</span>
          {art.startsWith("/") ? <img src={art} alt="" className="h-28 w-28 object-contain sm:h-40 sm:w-40" /> : <span className="font-display text-6xl leading-none tracking-tight drop-shadow-[4px_4px_0_rgba(29,16,48,.18)] sm:text-8xl">{art}</span>}
          <span className="font-display text-xl text-center sm:text-2xl">{txt.name}</span>
          <span aria-hidden="true" className="absolute bottom-3 right-3 text-lg opacity-50">↻</span>
        </div>
        <div className={`${face} bg-paper text-ink justify-center text-left`} style={{ transform: "rotateY(180deg)" }}>
          <span className="font-display text-xl mb-2 sm:text-2xl sm:mb-3">{txt.name}</span>
          <span className="font-hand text-xl leading-snug sm:text-2xl">{txt.desc}</span>
        </div>
      </div>
    </button>
  );
}
