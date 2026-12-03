import { useEffect, useRef } from "react";

const colors = ["#ff6a13", "#ffc53d", "#ff9cc8", "#7ea6d8", "#7a4a24"];
const base = [
  ["Gráfica", "🎨"], ["Redes", "📱"], ["MARTE 3D", "🧊"], ["Web & UI", "💻"],
  ["Cartelería", "🪧"], ["Audiovisual", "🎬"], ["Facultad", "🎓"], ["Marca", "✨"],
].map(([name, emoji], i) => ({ name, emoji, color: colors[i % colors.length] }));
const loop = [...base, ...base]; // duplicado para el scroll infinito

// Carrusel infinito: deriva solo, se frena al pasar el mouse, se arrastra con inercia y las tarjetas rebotan.
export default function ProjectCarousel() {
  const el = useRef<HTMLDivElement>(null);
  const s = useRef({ down: false, x: 0, left: 0, lastX: 0, v: 0, hover: false });

  useEffect(() => {
    const node = el.current!;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    const tick = () => {
      const st = s.current;
      const half = node.scrollWidth / 2;
      if (!st.down) {
        if (Math.abs(st.v) > 0.2) {
          node.scrollLeft -= st.v;
          st.v *= 0.95;
        } else if (!st.hover && !reduce) node.scrollLeft += 0.8;
      }
      if (node.scrollLeft >= half) node.scrollLeft -= half;
      else if (node.scrollLeft < 1) node.scrollLeft += half;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  const end = () => { s.current.down = false; };

  return (
    <div
      ref={el}
      data-grab
      className="flex gap-8 overflow-x-hidden px-6 py-10 select-none"
      style={{ scrollBehavior: "auto" }}
      onPointerDown={(e) => { Object.assign(s.current, { down: true, x: e.clientX, left: el.current!.scrollLeft, lastX: e.clientX, v: 0 }); }}
      onPointerMove={(e) => {
        const st = s.current;
        if (!st.down) return;
        el.current!.scrollLeft = st.left - (e.clientX - st.x);
        st.v = e.clientX - st.lastX;
        st.lastX = e.clientX;
      }}
      onPointerUp={end}
      onPointerLeave={() => { end(); s.current.hover = false; }}
      onPointerEnter={() => { s.current.hover = true; }}
    >
      {loop.map((w, i) => (
        <article
          key={i}
          className="bob group shrink-0 w-72 h-96 rounded-3xl border-4 border-ink p-5 flex flex-col justify-between text-ink shadow-[8px_8px_0_var(--color-ink)] rotate-(--r) transition duration-300 ease-[cubic-bezier(.3,1.8,.5,1)] hover:rotate-0 hover:scale-110 hover:-translate-y-4"
          style={{ background: w.color, ["--r" as string]: `${i % 2 ? 3 : -3}deg`, ["--d" as string]: `${(i % 5) * -0.6}s` }}
        >
          <span className="text-8xl transition duration-300 ease-[cubic-bezier(.3,1.8,.5,1)] group-hover:rotate-[20deg] group-hover:scale-125">{w.emoji}</span>
          <div>
            <span className="font-hand text-2xl">placeholder</span>
            <h3 className="font-display text-4xl">{w.name}</h3>
          </div>
        </article>
      ))}
    </div>
  );
}