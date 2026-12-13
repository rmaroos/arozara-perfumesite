"use client";
import { useEffect, useState } from "react";

export type CardReview = { author: string; rating: number; text: string; when: string };

const stars = (n: number) => "\u2605".repeat(Math.round(n)) + "\u2606".repeat(5 - Math.round(n));
const initials = (name: string) => name.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]!.toUpperCase()).join("");
const EVERY = 4500;

/** Desktop: all cards fan out. Phones: a stack of cards; the top one slides to the back on its own, a tap or a dot brings another forward. */
export default function ReviewCards({ reviews }: { reviews: CardReview[] }) {
  const [active, setActive] = useState(0);
  const [round, setRound] = useState(0);

  useEffect(() => {
    if (reviews.length < 2) return;
    const small = window.matchMedia("(max-width: 900px)");
    if (!small.matches) return;
    const t = setTimeout(() => setActive((i) => (i + 1) % reviews.length), EVERY);
    return () => clearTimeout(t);
  }, [active, round, reviews.length]);

  return (
    <>
      <div className="gr-fan">
        {reviews.map((r, i) => (
          <figure
            key={`${i}-${r.author}`}
            className={`gr-card c${i % 5}${i === active ? " is-active" : ""}`}
            style={{ "--p": (i - active + reviews.length) % reviews.length } as React.CSSProperties}
            onClick={() => { setActive((a) => (a + 1) % reviews.length); setRound((n) => n + 1); }}
          >
            <span className="stars" role="img" aria-label={`${r.rating} out of 5`}>{stars(r.rating)}</span>
            <blockquote>{r.text}</blockquote>
            <figcaption>
              <span className="gr-av" aria-hidden="true">{initials(r.author)}</span>
              <span><b>{r.author}</b>{r.when && <small>{r.when}</small>}</span>
            </figcaption>
          </figure>
        ))}
      </div>
      <div className="gr-dots" role="group" aria-label="Choose a review">
        {reviews.map((r, i) => (
          <button key={i} type="button" aria-label={`Review ${i + 1}`} aria-current={i === active} onClick={() => { setActive(i); setRound((n) => n + 1); }} />
        ))}
      </div>
    </>
  );
}
