"use client";
import Link from "next/link";
import { useState, type ReactNode } from "react";

const STEP = 4;

/** Four cards, then one "Load more" for four further, then "View all" for the full list. */
export default function LoadMore({ cards, href }: { cards: ReactNode[]; href: string }) {
  const [more, setMore] = useState(false);
  const canLoad = !more && cards.length > STEP;
  return (
    <>
      <div className="grid">{cards.slice(0, more ? STEP * 2 : STEP)}</div>
      <div className="section-more">
        {canLoad ? (
          <button type="button" className="more-btn" onClick={() => setMore(true)}>Load more</button>
        ) : (
          <Link href={href} className="more-btn">View all</Link>
        )}
      </div>
    </>
  );
}
