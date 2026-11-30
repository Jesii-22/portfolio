import { useRef, useState } from "react";

const items = [
  { c: "☀️", x: 6, y: 14, r: -12, s: 110 },
  { c: "🪩", x: 74, y: 8, r: 8, s: 100 },
  { c: "🧿", x: 84, y: 62, r: -6, s: 90 },
  { c: "🌼", x: 8, y: 68, r: 14, s: 100 },
  { c: "📷", x: 40, y: 78, r: -8, s: 84 },
  { c: "🍒", x: 62, y: 80, r: 10, s: 76 },
  { c: "⭐", x: 30, y: 10, r: 18, s: 64 },
  { c: "🎨", x: 90, y: 30, r: -14, s: 72 },
];
const clamp = (n: number) => Math.min(92, Math.max(0, n));

export default function Stickers() {
  const [pos, setPos] = useState(items.map(({ x, y }) => ({ x, y })));
  const box = useRef<HTMLDivElement>(null);
  const drag = useRef<number | null>(null);

  const move = (e: React.PointerEvent) => {
    if (drag.current === null || !box.current) return;
    const b = box.current.getBoundingClientRect();
    const i = drag.current;
    setPos((p) =>
      p.map((q, k) =>
        k === i ? { x: clamp(((e.clientX - b.left) / b.width) * 100 - 4), y: clamp(((e.clientY - b.top) / b.height) * 100 - 4) } : q,
      ),
    );
  };

  return (
    <div ref={box} className="absolute inset-0 z-10 pointer-events-none" onPointerMove={move} onPointerUp={() => (drag.current = null)}>
      {items.map((it, i) => (
        <div
          key={i}
          data-grab
          className="sticker absolute select-none cursor-grab active:cursor-grabbing pointer-events-auto drop-shadow-[4px_5px_0_rgba(29,16,48,.45)]"
          style={{ left: `${pos[i].x}%`, top: `${pos[i].y}%`, fontSize: it.s, lineHeight: 1, ["--i" as string]: i, ["--r" as string]: `${it.r}deg` }}
          onPointerDown={(e) => {
            drag.current = i;
            (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
          }}
        >
          {it.c}
        </div>
      ))}
    </div>
  );
}
