import { useEffect, useRef, useState } from "react";
import { useLang } from "../useLang";

// "¿Arrancamos tu proyecto?": brief para clientes en una ventana emergente (modal de DaisyUI).
// Se abre con cualquier botón que tenga el atributo data-brief (en Contacto y en "Abierta a nuevas oportunidades").
// Al final arma un mensaje con todas las respuestas y abre WhatsApp con mi número, listo para enviar.

const PHONE = "5491126444064";
const GROUPS: Record<string, { es: string[]; en: string[] }> = {
  diseno: { es: ["Identidad de marca o logo", "Web o app", "Piezas para imprimir"], en: ["Brand identity or logo", "Website or app", "Print pieces"] },
  redes: { es: ["Manejo de redes", "Contenido y carruseles", "Video y reels"], en: ["Social media management", "Content and carousels", "Video and reels"] },
  grafica: { es: ["Cartel o lona", "Ploteo de vidriera o vehículo", "Stickers", "Folletos y tarjetas"], en: ["Sign or banner", "Window or vehicle vinyl", "Stickers", "Flyers and cards"] },
  marte: { es: ["Lámpara", "Maceta", "Decoración", "Organizador", "Portacelular u objeto chico", "Regalo personalizado"], en: ["Lamp", "Planter", "Home decor", "Organizer", "Phone stand or small object", "Custom gift"] },
};
const LOOK: { id: string; es: string; en: string }[] = [
  { id: "diseno", es: "Diseño", en: "Design" },
  { id: "redes", es: "Redes y video", en: "Social media & video" },
  { id: "grafica", es: "Gráfica", en: "Signage & print" },
  { id: "marte", es: "MARTE (impresión 3D)", en: "MARTE (3D printing)" },
  { id: "otra", es: "Otra cosa", en: "Something else" },
];
const STYLES = { es: ["Minimal", "Colorido", "Elegante", "Divertido", "Natural", "Atrevido"], en: ["Minimal", "Colorful", "Elegant", "Playful", "Natural", "Bold"] };
const WHEN = { es: ["Lo antes posible", "Este mes", "En 1 a 3 meses", "Sin apuro"], en: ["As soon as possible", "This month", "In 1 to 3 months", "No rush"] };
const T = {
  es: {
    title: "¿Arrancamos tu proyecto?", sub: "Contame un poco y te armo una propuesta ✦", step: "Paso", of: "de", back: "← Atrás", next: "Siguiente →", see: "Ver mi mensaje ✦", close: "Cerrar",
    talk: "Lo charlamos", none: "Sin preferencia",
    q: [
      ["¡Hola! ¿Cómo te llamás?", "Te contesto por WhatsApp"],
      ["¿Qué estás buscando?", "Podés elegir varias"],
      ["¿Qué necesitás?", "Elegí lo que vaya, o contame"],
      ["¿Qué estilo te gusta?", "Elegí opciones y, si querés, subí imágenes de referencia"],
      ["¿Qué colores van con vos?", "Tocá la paleta para elegir hasta 5, o escribí el código exacto"],
      ["¿Para cuándo y con qué presupuesto?", "Aproximado. El presupuesto lo podés dejar sin elegir"],
      ["Contame tu idea", "Lo que se te ocurra, aunque sea corto"],
    ],
    err: ["Contame tu nombre y tu WhatsApp", "Elegí al menos una", "Elegí una opción o contame qué necesitás", "Elegí un estilo o subí una referencia", "", "Contame para cuándo lo necesitás", ""],
    name: "Tu nombre o el de tu marca", wa: "Tu WhatsApp", waPh: "Ej.: 11 2345-6789", other: "Contame qué necesitás", more: "Algo más", otherPh: "Ej.: un mural, un regalo para un evento…",
    upload: "＋ Subir referencias (hasta 6)", noColors: "Todavía no elegiste colores (es opcional)", code: "Código exacto (HEX o RGB)", add: "Agregar", badCode: "Ese código no lo entiendo. Probá con #FF6A13 o 255, 106, 19",
    whenL: "¿Para cuándo?", budgetL: "Presupuesto", idea: "Tu idea",
    done: "¡Listo", doneSub: "Tocá el botón y mandame el mensaje por WhatsApp", preview: "Así me llega tu mensaje", imgs: "WhatsApp no deja adjuntar imágenes desde la web: cuando se abra el chat, mandame tus referencias ahí mismo.",
    send: "Enviar por WhatsApp", edit: "← Corregir algo",
  },
  en: {
    title: "Shall we start your project?", sub: "Tell me a bit and I'll put together a proposal ✦", step: "Step", of: "of", back: "← Back", next: "Next →", see: "See my message ✦", close: "Close",
    talk: "Let's talk about it", none: "No preference",
    q: [
      ["Hi! What's your name?", "I'll reply on WhatsApp"],
      ["What are you looking for?", "You can pick more than one"],
      ["What do you need?", "Pick what fits, or tell me"],
      ["What style do you like?", "Pick options and, if you want, upload reference images"],
      ["Which colors feel like you?", "Tap the palette to pick up to 5, or type the exact code"],
      ["When and what budget?", "Approximate. You can leave the budget blank"],
      ["Tell me your idea", "Whatever comes to mind, even if it's short"],
    ],
    err: ["Tell me your name and WhatsApp", "Pick at least one", "Pick an option or tell me what you need", "Pick a style or upload a reference", "", "Tell me when you need it", ""],
    name: "Your name or your brand's", wa: "Your WhatsApp", waPh: "E.g. +54 11 2345-6789", other: "Tell me what you need", more: "Something else", otherPh: "E.g. a mural, a gift for an event…",
    upload: "＋ Upload references (up to 6)", noColors: "No colors picked yet (optional)", code: "Exact code (HEX or RGB)", add: "Add", badCode: "I can't read that code. Try #FF6A13 or 255, 106, 19",
    whenL: "When?", budgetL: "Budget", idea: "Your idea",
    done: "Done", doneSub: "Tap the button and send me the message on WhatsApp", preview: "This is how your message reaches me", imgs: "WhatsApp doesn't allow attaching images from the web: when the chat opens, send me your references right there.",
    send: "Send on WhatsApp", edit: "← Edit something",
  },
};

type Ref = { name: string; url: string };
const empty = { i: 0, name: "", contact: "", look: [] as string[], needs: [] as string[], other: "", styles: [] as string[], colors: [] as string[], code: "", when: "", budget: "", idea: "", done: false };

const toHex = (r: number, g: number, b: number) => "#" + [r, g, b].map((v) => Math.round(v).toString(16).padStart(2, "0")).join("").toUpperCase();
function parseColor(t: string): string | null {
  t = t.trim();
  let m = t.match(/^#?([0-9a-f]{6}|[0-9a-f]{3})$/i);
  if (m) { let h = m[1]; if (h.length === 3) h = [...h].map((c) => c + c).join(""); return "#" + h.toUpperCase(); }
  m = t.match(/^(?:rgb\()?\s*(\d{1,3})\s*[, ]\s*(\d{1,3})\s*[, ]\s*(\d{1,3})\s*\)?$/i);
  if (m && [m[1], m[2], m[3]].every((v) => +v <= 255)) return toHex(+m[1], +m[2], +m[3]);
  return null;
}

const chipCls = (on: boolean) =>
  `min-h-11 rounded-full border-[3px] border-ink px-4 py-2 text-sm font-bold text-ink shadow-[3px_3px_0_var(--color-ink)] transition hover:-translate-y-0.5 ${on ? "-rotate-2 bg-sun" : "bg-white"}`;
const btnCls = "min-h-12 rounded-full border-[3px] border-ink px-5 py-2 font-display text-lg text-ink shadow-[4px_4px_0_var(--color-ink)] transition hover:-translate-y-0.5 disabled:opacity-40";
const inputCls = "w-full rounded-2xl border-[3px] border-ink bg-white px-4 py-3 text-base text-ink focus:outline-3 focus:outline-tangerine";

function Spectrum({ onPick, label }: { onPick: (hex: string) => void; label: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current!;
    const paint = () => {
      const w = (c.width = c.clientWidth), h = (c.height = c.clientHeight), x = c.getContext("2d", { willReadFrequently: true })!;
      const g = x.createLinearGradient(0, 0, w, 0);
      for (let i = 0; i <= 12; i++) g.addColorStop(i / 12, `hsl(${i * 30},100%,50%)`);
      x.fillStyle = g; x.fillRect(0, 0, w, h);
      const v = x.createLinearGradient(0, 0, 0, h);
      v.addColorStop(0, "#fff"); v.addColorStop(0.12, "rgba(255,255,255,.85)"); v.addColorStop(0.5, "rgba(255,255,255,0)");
      v.addColorStop(0.5, "rgba(0,0,0,0)"); v.addColorStop(0.92, "rgba(0,0,0,.9)"); v.addColorStop(1, "#000");
      x.fillStyle = v; x.fillRect(0, 0, w, h);
    };
    paint();
    const ro = new ResizeObserver(paint);
    ro.observe(c);
    return () => ro.disconnect();
  }, []);
  const pick = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const c = ref.current!, r = c.getBoundingClientRect();
    const d = c.getContext("2d")!.getImageData(Math.min(c.width - 1, Math.max(0, e.clientX - r.left)), Math.min(c.height - 1, Math.max(0, e.clientY - r.top)), 1, 1).data;
    onPick(toHex(d[0], d[1], d[2]));
  };
  return <canvas ref={ref} onPointerUp={pick} aria-label={label} className="mt-1 block h-40 w-full cursor-crosshair touch-none rounded-2xl border-[3px] border-ink" />;
}

export default function BriefModal() {
  const { lang } = useLang();
  const t = T[lang];
  const dlg = useRef<HTMLDialogElement>(null);
  const [s, setS] = useState({ ...empty });
  const [refs, setRefs] = useState<Ref[]>([]);
  const [err, setErr] = useState("");
  const set = (p: Partial<typeof empty>) => { setErr(""); setS((o) => ({ ...o, ...p })); };

  // Cualquier botón con data-brief abre la ventana
  useEffect(() => {
    const open = (e: MouseEvent) => {
      const b = (e.target as HTMLElement).closest("[data-brief]");
      if (!b) return;
      e.preventDefault();
      dlg.current?.showModal();
    };
    document.addEventListener("click", open);
    return () => document.removeEventListener("click", open);
  }, []);

  const small = s.look.includes("grafica") || s.look.includes("marte");
  const budgets = small
    ? ["$12.000 a $25.000", "$25.000 a $100.000", "$100.000 a $300.000", lang === "es" ? "Más de $300.000" : "Over $300.000", t.talk]
    : [lang === "es" ? "Menos de $100.000" : "Under $100.000", "$100.000 a $300.000", lang === "es" ? "Más de $300.000" : "Over $300.000", t.talk];
  const toggle = (key: "look" | "needs" | "styles", v: string) => {
    const a = s[key];
    const next = a.includes(v) ? a.filter((x) => x !== v) : [...a, v];
    if (key === "look") {
      const ok = next.flatMap((g) => GROUPS[g]?.[lang] ?? []);
      const smallNext = next.includes("grafica") || next.includes("marte");
      set({ look: next, needs: s.needs.filter((n) => ok.includes(n)), budget: smallNext === small ? s.budget : "" });
    } else set({ [key]: next } as Partial<typeof empty>);
  };
  const addColor = (h: string | null) => {
    if (!h) return setErr(t.badCode);
    if (!s.colors.includes(h) && s.colors.length < 5) set({ colors: [...s.colors, h], code: "" });
  };
  const lookNames = s.look.map((id) => LOOK.find((l) => l.id === id)![lang]);
  const message = () =>
    (lang === "es"
      ? `¡Hola Jesi! Soy ${s.name}.\n\n✦ Busco: ${lookNames.join(", ")}\n✦ Necesito: ${[...s.needs, s.other.trim()].filter(Boolean).join(", ")}\n✦ Estilo: ${s.styles.join(", ") || "te paso referencias"}\n✦ Colores: ${s.colors.join(", ") || t.none}\n✦ Para cuándo: ${s.when}\n✦ Presupuesto: ${s.budget || t.talk}\n✦ Mi idea: ${s.idea || "—"}\n\nMi WhatsApp: ${s.contact}`
      : `Hi Jesi! I'm ${s.name}.\n\n✦ Looking for: ${lookNames.join(", ")}\n✦ I need: ${[...s.needs, s.other.trim()].filter(Boolean).join(", ")}\n✦ Style: ${s.styles.join(", ") || "I'll send references"}\n✦ Colors: ${s.colors.join(", ") || t.none}\n✦ When: ${s.when}\n✦ Budget: ${s.budget || t.talk}\n✦ My idea: ${s.idea || "—"}\n\nMy WhatsApp: ${s.contact}`) +
    (refs.length ? (lang === "es" ? `\n\n(Te mando ${refs.length} imagen${refs.length > 1 ? "es" : ""} de referencia acá abajo)` : `\n\n(I'll send ${refs.length} reference image${refs.length > 1 ? "s" : ""} below)`) : "");

  const invalid = [
    !(s.name.trim() && s.contact.replace(/\D/g, "").length >= 8),
    !s.look.length,
    !s.needs.length && !s.other.trim(),
    !s.styles.length && !refs.length,
    false,
    !s.when,
    false,
  ];
  const go = () => {
    if (invalid[s.i]) return setErr(t.err[s.i]);
    if (s.i === 6) set({ done: true });
    else set({ i: s.i + 1 });
  };
  const reset = () => { refs.forEach((r) => URL.revokeObjectURL(r.url)); setRefs([]); setS({ ...empty }); setErr(""); };

  const chips = (list: string[], picked: (v: string) => boolean, onTap: (v: string) => void) => (
    <div className="flex flex-wrap gap-2.5">
      {list.map((v) => (
        <button key={v} type="button" aria-pressed={picked(v)} onClick={() => onTap(v)} className={chipCls(picked(v))}>{v}</button>
      ))}
    </div>
  );
  const label = "mt-3 mb-1 block font-bold";

  const body = () => {
    switch (s.i) {
      case 0:
        return (<>
          <label htmlFor="b-name" className={label}>{t.name}</label>
          <input id="b-name" className={inputCls} value={s.name} onChange={(e) => set({ name: e.target.value })} autoComplete="name" />
          <label htmlFor="b-wa" className={label}>{t.wa}</label>
          <input id="b-wa" type="tel" inputMode="tel" className={inputCls} placeholder={t.waPh} value={s.contact} onChange={(e) => set({ contact: e.target.value })} autoComplete="tel" />
        </>);
      case 1:
        return chips(LOOK.map((l) => l[lang]), (v) => s.look.includes(LOOK.find((l) => l[lang] === v)!.id), (v) => toggle("look", LOOK.find((l) => l[lang] === v)!.id));
      case 2:
        return (<>
          {s.look.filter((g) => GROUPS[g]).map((g) => (
            <div key={g}>
              <span className={label}>{LOOK.find((l) => l.id === g)![lang]}</span>
              {chips(GROUPS[g][lang], (v) => s.needs.includes(v), (v) => toggle("needs", v))}
            </div>
          ))}
          {s.look.includes("otra") && (<>
            <label htmlFor="b-other" className={label}>{s.look.length > 1 ? t.more : t.other}</label>
            <input id="b-other" className={inputCls} placeholder={t.otherPh} value={s.other} onChange={(e) => set({ other: e.target.value })} />
          </>)}
        </>);
      case 3:
        return (<>
          {chips(STYLES[lang], (v) => s.styles.includes(v), (v) => toggle("styles", v))}
          <label className="mt-4 inline-flex min-h-12 cursor-pointer items-center gap-2 rounded-2xl border-[3px] border-dashed border-ink bg-white px-4 py-2 font-bold text-ink">
            {t.upload}
            <input type="file" accept="image/*" multiple className="hidden" onChange={(e) => {
              const add = [...(e.target.files ?? [])].filter((f) => f.type.startsWith("image/")).slice(0, 6 - refs.length).map((f) => ({ name: f.name, url: URL.createObjectURL(f) }));
              setRefs([...refs, ...add]); setErr(""); e.target.value = "";
            }} />
          </label>
          <div className="mt-3 flex flex-wrap gap-2.5">
            {refs.map((r, i) => (
              <figure key={r.url} className="relative m-0 h-20 w-20 overflow-hidden rounded-xl border-[3px] border-ink bg-white">
                <img src={r.url} alt={r.name} className="h-full w-full object-cover" />
                <button type="button" aria-label="×" onClick={() => { URL.revokeObjectURL(r.url); setRefs(refs.filter((_, j) => j !== i)); }}
                  className="absolute right-0.5 top-0.5 grid h-6 w-6 place-items-center rounded-full border-2 border-ink bg-paper text-sm font-bold text-ink">×</button>
              </figure>
            ))}
          </div>
        </>);
      case 4:
        return (<>
          <Spectrum onPick={(h) => addColor(h)} label={t.q[4][0]} />
          <div className="mt-3 flex flex-wrap items-center gap-2.5">
            {s.colors.length ? s.colors.map((h) => (
              <div key={h} className="text-center">
                <button type="button" title="×" aria-label={`× ${h}`} onClick={() => set({ colors: s.colors.filter((c) => c !== h) })}
                  className="grid h-12 w-12 place-items-center rounded-full border-[3px] border-ink text-lg text-white shadow-[3px_3px_0_var(--color-ink)] [text-shadow:0_0_4px_#000]" style={{ background: h }}>✦</button>
                <small className="mt-0.5 block text-[11px]">{h}</small>
              </div>
            )) : <span className="text-sm opacity-60">{t.noColors}</span>}
          </div>
          <label htmlFor="b-code" className={label}>{t.code}</label>
          <div className="flex gap-2">
            <input id="b-code" className={inputCls} placeholder="#FF6A13 / rgb(255, 106, 19)" value={s.code} onChange={(e) => set({ code: e.target.value })}
              onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); addColor(parseColor(s.code)); } }} />
            <button type="button" className={chipCls(false)} onClick={() => addColor(parseColor(s.code))}>{t.add}</button>
          </div>
        </>);
      case 5:
        return (<>
          <span className={label}>{t.whenL}</span>
          {chips(WHEN[lang], (v) => s.when === v, (v) => set({ when: v }))}
          <span className={label}>{t.budgetL}</span>
          {chips(budgets, (v) => s.budget === v, (v) => set({ budget: s.budget === v ? "" : v }))}
        </>);
      default:
        return (<>
          <label htmlFor="b-idea" className={label}>{t.idea}</label>
          <textarea id="b-idea" rows={4} className={inputCls} value={s.idea} onChange={(e) => set({ idea: e.target.value })} />
        </>);
    }
  };

  return (
    <dialog ref={dlg} className="modal" aria-labelledby="brief-title">
      <div className="modal-box relative max-h-[92vh] w-[min(640px,94vw)] max-w-none overflow-y-auto rounded-4xl border-4 border-ink bg-paper p-6 text-ink shadow-[8px_8px_0_var(--color-sun)] md:p-8">
        <form method="dialog">
          <button aria-label={t.close} className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full border-[3px] border-ink bg-white font-display text-lg text-ink">✕</button>
        </form>
        <h2 id="brief-title" className="pr-12 font-display text-3xl leading-tight md:text-4xl">{t.title}</h2>
        <p className="font-hand text-2xl text-tangerine">{t.sub}</p>

        {s.done ? (
          <div className="mt-4">
            <p className="text-center font-display text-3xl">{t.done}, {s.name.split(" ")[0]}! ✦</p>
            <p className="text-center font-hand text-2xl">{t.doneSub}</p>
            <div className="mt-4 rounded-2xl border-[3px] border-dashed border-ink bg-white p-4">
              <p className="mb-2 border-b border-ink/15 pb-2 text-xs opacity-70">{t.preview}</p>
              <p className="whitespace-pre-wrap rounded-2xl rounded-bl-sm bg-[#e7ffdb] p-3 text-sm">{message()}</p>
              {refs.length > 0 && (<>
                <p className="mt-3 text-xs">{t.imgs}</p>
                <div className="mt-2 flex flex-wrap gap-2">{refs.map((r) => <img key={r.url} src={r.url} alt="" className="h-14 w-14 rounded-lg border-2 border-ink object-cover" />)}</div>
              </>)}
            </div>
            <a href={`https://wa.me/${PHONE}?text=${encodeURIComponent(message())}`} target="_blank" rel="noopener noreferrer"
              className={`${btnCls} mt-4 block bg-[#25d366] text-center`}>{t.send}</a>
            <div className="mt-4 flex justify-between gap-3">
              <button type="button" className={`${btnCls} bg-transparent shadow-none`} onClick={() => set({ done: false })}>{t.edit}</button>
              <button type="button" className={`${btnCls} bg-bubble`} onClick={reset}>↺</button>
            </div>
          </div>
        ) : (
          <div className="mt-4">
            <div className="mb-4 h-3 overflow-hidden rounded-full border-[3px] border-ink bg-white">
              <i className="block h-full bg-tangerine transition-all duration-500" style={{ width: `${((s.i + 1) / 7) * 100}%` }} />
            </div>
            <p className="text-sm font-bold opacity-60">{t.step} {s.i + 1} {t.of} 7</p>
            <h3 className="font-display text-2xl md:text-3xl">{t.q[s.i][0]}</h3>
            <p className="mb-3 font-hand text-2xl">{t.q[s.i][1]}</p>
            {body()}
            <p className="mt-2 min-h-5 text-sm text-[#c1121f]">{err}</p>
            <div className="mt-4 flex justify-between gap-3">
              <button type="button" className={`${btnCls} bg-transparent shadow-none`} disabled={!s.i} onClick={() => set({ i: s.i - 1 })}>{t.back}</button>
              <button type="button" className={`${btnCls} bg-sun`} onClick={go}>{s.i === 6 ? t.see : t.next}</button>
            </div>
          </div>
        )}
      </div>
      <form method="dialog" className="modal-backdrop bg-ink/70"><button aria-label={t.close}>close</button></form>
    </dialog>
  );
}
