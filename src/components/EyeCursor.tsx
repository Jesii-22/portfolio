import { useEffect, useRef, useState } from "react";

// Cursor de ojo turco: sigue al mouse con retraso, crece sobre lo clickeable. Solo en dispositivos con mouse.
export default function EyeCursor() {
  const ref = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);

  useEffect(() => {
    if (!matchMedia("(pointer: fine)").matches) return;
    setOn(true);
    document.documentElement.classList.add("eye-cursor");
    let x = -100, y = -100, cx = -100, cy = -100, big = false, raf = 0;
    const move = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      big = !!(e.target as HTMLElement).closest("a,button,[data-grab]");
    };
    const tick = () => {
      const tilt = Math.max(-40, Math.min(40, (x - cx) * 2));
      cx += (x - cx) * 0.25;
      cy += (y - cy) * 0.25;
      if (ref.current) ref.current.style.transform = `translate(${cx - 20}px, ${cy - 20}px) rotate(${tilt}deg) scale(${big ? 1.7 : 1})`;
      raf = requestAnimationFrame(tick);
    };
    window.addEventListener("pointermove", move);
    raf = requestAnimationFrame(tick);
    return () => {
      window.removeEventListener("pointermove", move);
      cancelAnimationFrame(raf);
      document.documentElement.classList.remove("eye-cursor");
    };
  }, []);

  if (!on) return null;
  return (
    <div ref={ref} className="fixed top-0 left-0 z-[9999] pointer-events-none will-change-transform" aria-hidden="true">
      <svg width="40" height="40" viewBox="0 0 40 40">
        <circle cx="20" cy="20" r="19" fill="#1c3f9e" stroke="#1d1030" strokeWidth="2" />
        <circle cx="20" cy="20" r="13" fill="#fff" />
        <circle cx="20" cy="20" r="9" fill="#4fc3f7" />
        <circle cx="20" cy="20" r="4.5" fill="#0b0b2a" />
      </svg>
    </div>
  );
}
