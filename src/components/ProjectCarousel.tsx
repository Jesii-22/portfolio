import { useEffect, useRef, useState } from "react";
import { useLang } from "../useLang";

const colors = ["#ff6a13", "#ffc53d", "#ff9cc8", "#7ea6d8", "#7a4a24"];
// Cada tarjeta muestra una foto real de un trabajo de ese rubro
const base = [
  ["Diseño", "Design", "/trabajos/sushi-vegano/packaging.jpg", "/proyectos#sushi", "Sushi Vegano"],
  ["Redes", "Social", "/trabajos/redes/cg/carrusel-1.jpg", "/proyectos#redes", "CG Asesor Inmobiliario"],
  ["MARTE 3D", "MARTE 3D", "/trabajos/marte/lampara-noche-t.jpg", "/proyectos#marte", "Lámpara Órbita"],
  ["Web & UI", "Web & UI", "/trabajos/palabreandonos/home.jpg", "/proyectos#palabreandonos", "Palabreándonos"],
  ["Cartelería", "Signage", "/trabajos/grafica/la-taba/1-t.jpg", "/proyectos#grafica", "La Taba"],
  ["Multimedial", "Multimedia", "/trabajos/amor-moderno/post-3.jpg", "/proyectos#amor-moderno", "Amor moderno"],
].map(([es, en, img, href, work], i) => ({ es, en, img, href, work, color: colors[i % colors.length] }));
const loop = [...base, ...base]; // duplicado para el scroll infinito

// Carrusel de trabajos.
// - En compu: infinito, deriva solo, se arrastra con el mouse (con inercia) y se frena al pasar el mouse.
// - En el celu: quieto, se desliza con el dedo y se acomoda tarjeta por tarjeta.
//   Sin movimiento automático ni "saltos": en iOS eso hacía rebotar la página y dejaba el carrusel vacío.
export default function ProjectCarousel() {
  const { lang } = useLang();
  const el = useRef<HTMLDivElement>(null);
  const s = useRef({ down: false, x: 0, left: 0, lastX: 0, v: 0, moved: 0, hover: false, touch: false, visible: false });
  const [touchMode, setTouchMode] = useState(false);

  useEffect(() => {
    if (matchMedia("(hover: none)").matches) { setTouchMode(true); return; } // celu: carrusel nativo, sin deriva
    const node = el.current!;
    const st = s.current;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let release = 0;
    const tick = () => {
      raf = 0;
      if (!st.visible) return;
      const half = node.scrollWidth / 2;
      if (!st.down && !st.touch) {
        if (Math.abs(st.v) > 0.2) {
          node.scrollLeft -= st.v;
          st.v *= 0.95;
        } else if (!st.hover && !reduce) node.scrollLeft += 0.8;
        if (node.scrollLeft >= half) node.scrollLeft -= half;
        else if (node.scrollLeft < 1) node.scrollLeft += half;
      }
      raf = requestAnimationFrame(tick);
    };
    const io = new IntersectionObserver(([e]) => {
      st.visible = e.isIntersecting;
      if (st.visible && !raf) raf = requestAnimationFrame(tick);
    });
    io.observe(node);
    // El dedo toma el control; al soltar, espera un toque antes de volver a derivar
    const onTouchStart = () => { st.touch = true; clearTimeout(release); };
    const onTouchEnd = () => { clearTimeout(release); release = window.setTimeout(() => (st.touch = false), 1500); };
    node.addEventListener("touchstart", onTouchStart, { passive: true });
    node.addEventListener("touchend", onTouchEnd, { passive: true });
    node.addEventListener("touchcancel", onTouchEnd, { passive: true });
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      clearTimeout(release);
      node.removeEventListener("touchstart", onTouchStart);
      node.removeEventListener("touchend", onTouchEnd);
      node.removeEventListener("touchcancel", onTouchEnd);
    };
  }, []);

  const end = () => { s.current.down = false; };

  return (
    <div
      ref={el}
      data-grab
      className={`flex gap-8 overflow-x-auto px-6 py-10 select-none [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${touchMode ? "snap-x snap-mandatory overscroll-x-contain scroll-px-6" : ""}`}
      style={{ scrollBehavior: "auto" }}
      onPointerDown={(e) => {
        if (e.pointerType !== "mouse") return;
        Object.assign(s.current, { down: true, x: e.clientX, left: el.current!.scrollLeft, lastX: e.clientX, v: 0, moved: 0 });
      }}
      onPointerMove={(e) => {
        const st = s.current;
        if (!st.down || e.pointerType !== "mouse") return;
        el.current!.scrollLeft = st.left - (e.clientX - st.x);
        st.v = e.clientX - st.lastX;
        st.moved += Math.abs(st.v);
        st.lastX = e.clientX;
      }}
      onPointerUp={end}
      onPointerCancel={end}
      onPointerLeave={(e) => { end(); if (e.pointerType === "mouse") s.current.hover = false; }}
      onPointerEnter={(e) => { if (e.pointerType === "mouse") s.current.hover = true; }}
    >
      {(touchMode ? base : loop).map((w, i) => (
        <a
          key={i}
          href={w.href}
          draggable={false}
          onClick={(e) => { if (s.current.moved > 6) e.preventDefault(); }}
          className={`${touchMode ? "snap-center" : "bob"} group shrink-0 w-72 rounded-3xl border-4 border-ink p-5 flex flex-col gap-4 text-ink shadow-[8px_8px_0_var(--color-ink)] rotate-(--r) transition duration-300 ease-[cubic-bezier(.3,1.8,.5,1)] hover:rotate-0 hover:scale-110 hover:-translate-y-4`}
          style={{ background: w.color, ["--r" as string]: `${i % 2 ? 3 : -3}deg`, ["--d" as string]: `${(i % 5) * -0.6}s` }}
        >
          <span className="relative block aspect-4/5 w-full -rotate-2 overflow-hidden rounded-2xl border-4 border-ink bg-paper shadow-[4px_4px_0_var(--color-ink)] transition duration-300 ease-[cubic-bezier(.3,1.8,.5,1)] group-hover:rotate-0">
            <img src={w.img} alt={w.work} loading="lazy" draggable={false} className="h-full w-full object-cover transition duration-500 group-hover:scale-110" />
            <span className="absolute bottom-2 left-2 rounded-full bg-paper/90 px-2.5 py-0.5 text-xs font-semibold text-ink">{w.work}</span>
          </span>
          <div>
            <span className="font-hand text-2xl leading-none">{lang === "es" ? "Ver proyectos →" : "View projects →"}</span>
            <h3 className="font-display text-4xl">{w[lang]}</h3>
          </div>
        </a>
      ))}
    </div>
  );
}