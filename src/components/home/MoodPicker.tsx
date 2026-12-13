"use client";
import Image from "next/image";
import Link from "next/link";
import MoodArt from "./MoodArt";
import { useEffect, useState } from "react";

type Mood = { slug: string; label: string; note: string; photo?: string | null };

const INTERVAL = 5000;

/** A circle that cycles through the personalities on its own; the buttons jump to one and the circle, line and shop link follow. */
export default function MoodPicker({ moods }: { moods: Mood[] }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [round, setRound] = useState(0); // restarts the ring after a manual pick
  const mood = moods[index] ?? moods[0];

  useEffect(() => {
    if (paused || moods.length < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setTimeout(() => setIndex((i) => (i + 1) % moods.length), INTERVAL);
    return () => clearTimeout(t);
  }, [index, round, paused, moods.length]);

  const pick = (i: number) => {
    setIndex(i);
    setRound((r) => r + 1);
  };

  return (
    <div className="mood" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}>
      <div className="mood-orb">
        <svg className="mood-ring" viewBox="0 0 100 100" aria-hidden="true">
          <circle cx="50" cy="50" r="49" className="track" />
          <circle
            key={`${index}-${round}`}
            cx="50"
            cy="50"
            r="49"
            pathLength={1}
            className={paused ? "bar still" : "bar"}
            style={{ animationDuration: `${INTERVAL}ms` }}
          />
        </svg>
        <div className="mood-stage">
          {moods.map((m, i) => (
            <div key={m.slug} className={i === index ? `mood-art ${m.slug} on` : `mood-art ${m.slug}`}>
              {m.photo ? <Image src={m.photo} alt="" fill sizes="(max-width: 900px) 80vw, 26rem" /> : <MoodArt slug={m.slug} />}
            </div>
          ))}
        </div>
      </div>

      <div className="mood-choices" role="group" aria-label="Choose a personality">
        {moods.map((m, i) => (
          <button key={m.slug} type="button" aria-pressed={i === index} onClick={() => pick(i)}>
            {m.label}
          </button>
        ))}
      </div>

      <p className="mood-note" aria-live="polite" key={mood.slug}>{mood.note}</p>
      <Link href={`/shop?collection=${mood.slug}`} className="btn">Shop this mood</Link>
    </div>
  );
}
