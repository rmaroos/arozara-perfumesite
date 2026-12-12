"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

type Mood = { slug: string; label: string; note: string; photo: string | null };

/** Pick a personality: the picture, line and shop button follow the choice. */
export default function MoodPicker({ moods }: { moods: Mood[] }) {
  const [active, setActive] = useState(moods[0]?.slug);
  const mood = moods.find((m) => m.slug === active) ?? moods[0];

  return (
    <div className="mood">
      {/* every picture stays mounted so switching is a soft cross-fade */}
      <div className="mood-stage">
        {moods.map((m) => (
          <div key={m.slug} className={m === mood ? `mood-art ${m.slug} on` : `mood-art ${m.slug}`}>
            {m.photo && <Image src={m.photo} alt="" fill sizes="(max-width: 900px) 100vw, 40vw" />}
          </div>
        ))}
      </div>
      <div className="mood-panel">
        <div className="mood-choices" role="group" aria-label="Choose a personality">
          {moods.map((m) => (
            <button key={m.slug} type="button" aria-pressed={m === mood} onClick={() => setActive(m.slug)}>
              {m.label}
            </button>
          ))}
        </div>
        <p aria-live="polite">{mood.note}</p>
        <Link href={`/shop?collection=${mood.slug}`} className="btn">Shop this mood</Link>
      </div>
    </div>
  );
}
