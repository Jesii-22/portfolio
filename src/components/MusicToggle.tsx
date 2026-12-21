import { useEffect, useRef, useState } from "react";
import { useLang } from "../useLang";

// Música de fondo opcional, compuesta en el momento con Web Audio (sin archivo y sin derechos de autor):
// acordes suaves tipo lo-fi + una melodía de campanitas, con eco.
// Arranca apagada (los navegadores no dejan sonar sin un toque). Si la dejaste prendida,
// en la próxima página vuelve a sonar apenas tocás o hacés clic en cualquier lado.

const BPM = 76;
const BEAT = 60 / BPM;
// Fmaj7 – Em7 – Dm7 – Cmaj7 (en Hz, octava media)
const CHORDS = [
  [174.61, 220.0, 261.63, 329.63],
  [164.81, 196.0, 246.94, 293.66],
  [146.83, 174.61, 220.0, 261.63],
  [130.81, 164.81, 196.0, 246.94],
];
const ARP = [0, 2, 1, 3, 2, 1, 3, 2]; // orden de las notas del acorde en la melodía

function makeEngine() {
  const AC = window.AudioContext || (window as any).webkitAudioContext;
  const ctx: AudioContext = new AC();
  const master = ctx.createGain();
  master.gain.value = 0;
  const tone = ctx.createBiquadFilter();
  tone.type = "lowpass";
  tone.frequency.value = 2200;
  // reverb simple con ruido que se apaga
  const verb = ctx.createConvolver();
  const len = ctx.sampleRate * 2.5;
  const ir = ctx.createBuffer(2, len, ctx.sampleRate);
  for (let c = 0; c < 2; c++) {
    const d = ir.getChannelData(c);
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.5);
  }
  verb.buffer = ir;
  const wet = ctx.createGain();
  wet.gain.value = 0.45;
  // eco para la melodía
  const delay = ctx.createDelay();
  delay.delayTime.value = BEAT * 0.75;
  const fb = ctx.createGain();
  fb.gain.value = 0.32;
  delay.connect(fb).connect(delay);

  tone.connect(master);
  tone.connect(verb).connect(wet).connect(master);
  delay.connect(tone);
  master.connect(ctx.destination);

  const pad = (f: number, t: number, dur: number) => {
    for (const det of [-6, 6]) {
      const o = ctx.createOscillator();
      o.type = "triangle";
      o.frequency.value = f;
      o.detune.value = det;
      const g = ctx.createGain();
      g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(0.05, t + 1.2);
      g.gain.setValueAtTime(0.05, t + dur - 1);
      g.gain.linearRampToValueAtTime(0, t + dur + 0.6);
      o.connect(g).connect(tone);
      o.start(t);
      o.stop(t + dur + 0.7);
    }
  };
  const bell = (f: number, t: number) => {
    const o = ctx.createOscillator();
    o.type = "sine";
    o.frequency.value = f;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(0.09, t + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0005, t + 1.4);
    o.connect(g);
    g.connect(tone);
    g.connect(delay);
    o.start(t);
    o.stop(t + 1.5);
  };

  let bar = 0;
  let next = ctx.currentTime + 0.1;
  let timer = 0;
  const schedule = () => {
    while (next < ctx.currentTime + 0.6) {
      const chord = CHORDS[bar % CHORDS.length];
      const barLen = BEAT * 4;
      pad(chord[0] / 2, next, barLen); // bajo
      chord.forEach((f) => pad(f, next, barLen));
      ARP.forEach((n, i) => {
        if (i % 2 && Math.random() < 0.3) return; // a veces deja huecos, así no suena robótica
        bell(chord[n] * 2, next + i * (BEAT / 2));
      });
      next += barLen;
      bar++;
    }
  };
  return {
    start() {
      ctx.resume();
      schedule();
      timer = window.setInterval(schedule, 200);
      master.gain.cancelScheduledValues(ctx.currentTime);
      master.gain.setValueAtTime(master.gain.value, ctx.currentTime);
      master.gain.linearRampToValueAtTime(0.5, ctx.currentTime + 2.5); // entra despacio
    },
    stop() {
      clearInterval(timer);
      master.gain.cancelScheduledValues(ctx.currentTime);
      master.gain.setValueAtTime(master.gain.value, ctx.currentTime);
      master.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.8);
      window.setTimeout(() => ctx.suspend(), 900);
    },
  };
}

export default function MusicToggle() {
  const { lang } = useLang();
  const [on, setOn] = useState(false);
  const engine = useRef<ReturnType<typeof makeEngine> | null>(null);

  const play = () => {
    engine.current ??= makeEngine();
    engine.current.start();
    setOn(true);
  };
  const pause = () => {
    engine.current?.stop();
    setOn(false);
  };
  const toggle = () => {
    if (on) { pause(); localStorage.setItem("music", "off"); }
    else { play(); localStorage.setItem("music", "on"); }
  };

  // Si alguien pone play en Spotify, la música de fondo se apaga
  const onRef = useRef(false);
  onRef.current = on;
  useEffect(() => {
    const stop = () => { if (onRef.current) { pause(); localStorage.setItem("music", "off"); } };
    addEventListener("music-pause", stop);
    return () => removeEventListener("music-pause", stop);
  }, []);

  // Si la dejó prendida, vuelve a sonar con el primer toque en la página
  useEffect(() => {
    if (localStorage.getItem("music") !== "on") return;
    const resume = (e: Event) => {
      if ((e.target as HTMLElement).closest("[data-music]")) return; // el propio botón ya lo maneja
      play();
      off();
    };
    const off = () => ["pointerdown", "keydown"].forEach((t) => removeEventListener(t, resume));
    ["pointerdown", "keydown"].forEach((t) => addEventListener(t, resume, { once: true }));
    return off;
  }, []);

  const label = lang === "es" ? (on ? "Apagar música" : "Prender música") : on ? "Turn music off" : "Turn music on";
  return (
    <button
      data-music
      onClick={toggle}
      aria-pressed={on}
      aria-label={label}
      title={label}
      className="flex h-[42px] items-center gap-2 rounded-full border-2 border-ink bg-bubble px-3 font-display text-sm text-ink shadow-[3px_3px_0_var(--color-ink)] transition hover:-translate-y-0.5"
    >
      {/* barritas de ecualizador: se mueven cuando suena */}
      <span aria-hidden="true" className="flex h-4 items-end gap-[3px]">
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className={`w-[3px] rounded-full bg-ink ${on ? "music-bar" : ""}`}
            style={{ height: on ? undefined : "4px", animationDelay: `${i * -0.35}s` }}
          />
        ))}
      </span>
      <span className="hidden sm:inline">♪</span>
    </button>
  );
}
