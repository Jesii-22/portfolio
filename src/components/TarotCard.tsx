import { useState } from "react";
import { useLang } from "../useLang";

type Txt = { name: string; desc: string };
type Props = { roman: string; art: string; color: string; es: Txt; en: Txt };

export default function TarotCard({ roman, art, color, es, en }: Props) {
  const [flipped, setFlipped] = useState(false);
  const { lang } = useLang();
  const txt = lang === "es" ? es : en;
  const face = "absolute inset-0 rounded-2xl border-4 border-ink p-5 flex flex-col [backface-visibility:hidden]";

  return (
    <button
      onClick={() => setFlipped((f) => !f)}
      aria-label={txt.name}
      className="h-96 w-full max-w-64 [perspective:1000px] transition duration-300 hover:-translate-y-2 hover:-rotate-2 focus-visible:outline-4 focus-visible:outline-sun"
    >
      <div className="relative h-full w-full transition-transform duration-700 [transform-style:preserve-3d]" style={{ transform: flipped ? "rotateY(180deg)" : "none" }}>
        <div className={`${face} items-center justify-between text-ink`} style={{ background: color }}>
          <span className="font-display text-xl">{roman}</span>
          {art.startsWith("/") ? <img src={art} alt="" className="h-40 w-40 object-contain drop-shadow-[3px_3px_0_rgba(29,16,48,.25)]" /> : <span className="font-display text-8xl leading-none tracking-tight drop-shadow-[4px_4px_0_rgba(29,16,48,.18)]">{art}</span>}
          <span className="font-display text-2xl text-center">{txt.name}</span>
        </div>
        <div className={`${face} bg-paper text-ink justify-center text-left`} style={{ transform: "rotateY(180deg)" }}>
          <span className="font-display text-2xl mb-3">{txt.name}</span>
          <span className="font-hand text-2xl leading-snug">{txt.desc}</span>
        </div>
      </div>
    </button>
  );
}
