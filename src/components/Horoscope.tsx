import { useState } from "react";
import { useLang } from "../useLang";
import { signs } from "../horoscope";

type Art = { url: string; title: string; artist: string };
const rand = (n: number) => Math.floor(Math.random() * n);

// API externa (sin key): Art Institute of Chicago. Trae una obra al azar para acompañar la frase.
async function fetchArt(): Promise<Art | null> {
  try {
    const res = await fetch(`https://api.artic.edu/api/v1/artworks?page=${1 + rand(40)}&limit=12&fields=title,artist_title,image_id`);
    const json = await res.json();
    const withImg = json.data.filter((a: any) => a.image_id);
    const a = withImg[rand(withImg.length)];
    return { url: `${json.config.iiif_url}/${a.image_id}/full/400,/0/default.jpg`, title: a.title, artist: a.artist_title ?? "" };
  } catch {
    return null;
  }
}

export default function Horoscope() {
  const { lang, t } = useLang();
  const [sign, setSign] = useState<number | null>(null);
  const [idx, setIdx] = useState(0);
  const [art, setArt] = useState<Art | null>(null);

  const draw = async (s: number, prev = -1) => {
    let n = rand(3);
    if (n === prev) n = (n + 1) % 3;
    setSign(s);
    setIdx(n);
    setArt(null);
    setArt(await fetchArt());
  };

  return (
    <div className="max-w-3xl mx-auto text-ink">
      <div className="flex flex-wrap justify-center gap-3">
        {signs.map((s, i) => (
          <button
            key={s.en}
            onClick={() => draw(i)}
            aria-pressed={sign === i}
            className={`font-display text-lg rounded-full border-4 border-ink px-4 py-1 shadow-[3px_3px_0_var(--color-ink)] transition hover:-translate-y-1 hover:rotate-2 ${sign === i ? "bg-tangerine" : "bg-sun"}`}
          >
            {s.sym} {s[lang]}
          </button>
        ))}
      </div>

      {sign !== null && (
        <div className="mt-10 grid sm:grid-cols-[14rem_1fr] gap-6 items-center text-left" aria-live="polite">
          <div className="-rotate-3 bg-paper border-4 border-ink p-2 pb-8 shadow-[6px_6px_0_var(--color-ink)]">
            {art ? (
              <>
                <img src={art.url} alt={art.title} className="aspect-square w-full object-cover" />
                <p className="font-hand text-lg leading-tight mt-1">{art.title}{art.artist && ` · ${art.artist}`}</p>
              </>
            ) : (
              <div className="aspect-square grid place-items-center bg-bubble text-6xl">{signs[sign].sym}</div>
            )}
          </div>
          <div>
            <p className="font-hand text-4xl leading-snug">{signs[sign].phrases[lang][idx]}</p>
            <button onClick={() => draw(sign, idx)} className="mt-5 font-display text-lg bg-bubble border-4 border-ink rounded-full px-5 py-1 shadow-[3px_3px_0_var(--color-ink)] hover:-translate-y-0.5 transition">
              ✨ {t("stars.btn")}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
