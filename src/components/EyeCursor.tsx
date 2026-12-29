import { useEffect, useRef, useState } from "react";

// Cursor de ojo turco: sigue al mouse con retraso, crece sobre lo clickeable. Solo en dispositivos con mouse.
// Al moverse deja algunos destellos ✦ y al hacer clic tira una lluvia chiquita de brillos.
export default function EyeCursor() {
  const ref = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);

  useEffect(() => {
    if (!matchMedia("(pointer: fine)").matches) return;
    setOn(true);
    document.documentElement.classList.add("eye-cursor");
    let x = -100, y = -100, cx = -100, cy = -100, big = false, raf = 0;
    let lx = 0, ly = 0, alive = 0;
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const colors = ["#ffc53d", "#ff9cc8", "#ffffff", "#7ea6d8", "#ff6a13"];
    const spark = (px: number, py: number, dx = 0, dy = -22) => {
      if (calm || alive > 14) return;
      const s = document.createElement("span");
      s.className = "spark";
      s.textContent = Math.random() < 0.7 ? "✦" : "✧";
      s.style.color = colors[Math.floor(Math.random() * colors.length)];
      s.style.setProperty("--x", `${px - 6 + (Math.random() * 16 - 8)}px`);
      s.style.setProperty("--y", `${py - 8 + (Math.random() * 16 - 8)}px`);
      s.style.setProperty("--dx", `${dx}px`);
      s.style.setProperty("--dy", `${dy}px`);
      s.style.setProperty("--s", `${10 + Math.random() * 10}px`);
      alive++;
      s.addEventListener("animationend", () => { s.remove(); alive--; });
      document.body.appendChild(s);
    };
    const move = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      big = !!(e.target as HTMLElement).closest("a,button,[data-grab]");
      // un destello cada tanto mientras se mueve (no en cada píxel, para que sea sutil)
      if (Math.hypot(x - lx, y - ly) > 70) {
        lx = x;
        ly = y;
        if (Math.random() < 0.55) spark(x + 14, y + 14);
      }
    };
    const click = (e: PointerEvent) => {
      for (let k = 0; k < 7; k++) {
        const a = (k / 7) * Math.PI * 2;
        spark(e.clientX, e.clientY, Math.cos(a) * 34, Math.sin(a) * 34);
      }
    };
    const tick = () => {
      const tilt = Math.max(-40, Math.min(40, (x - cx) * 2));
      cx += (x - cx) * 0.25;
      cy += (y - cy) * 0.25;
      if (ref.current) ref.current.style.transform = `translate(${cx - 20}px, ${cy - 20}px) rotate(${tilt}deg) scale(${big ? 1.7 : 1})`;
      raf = requestAnimationFrame(tick);
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerdown", click);
    raf = requestAnimationFrame(tick);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", click);
      cancelAnimationFrame(raf);
      document.documentElement.classList.remove("eye-cursor");
    };
  }, []);

  if (!on) return null;
  return (
    <div ref={ref} className="eye-dot fixed top-0 left-0 z-9999 pointer-events-none will-change-transform" aria-hidden="true">
      <svg width="40" height="40" viewBox="0 0 40 40">
        <circle cx="20" cy="20" r="19" fill="#1c3f9e" stroke="#1d1030" strokeWidth="2" />
        <circle cx="20" cy="20" r="13" fill="#fff" />
        <circle cx="20" cy="20" r="9" fill="#4fc3f7" />
        <circle cx="20" cy="20" r="4.5" fill="#0b0b2a" />
      </svg>
    </div>
  );
}
