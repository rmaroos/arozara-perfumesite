"use client";
import { useEffect, useState, type ReactNode } from "react";

const KEY = "arozara-recent";

/** Remembers this visit in the browser and shows the cards for earlier ones. */
export default function RecentlyViewed({ currentId, cards }: { currentId: string; cards: Record<string, ReactNode> }) {
  const [ids, setIds] = useState<string[]>([]);

  useEffect(() => {
    // deferred so the list is read after the page has hydrated
    const timer = setTimeout(() => {
      let history: string[] = [];
      try {
        history = JSON.parse(localStorage.getItem(KEY) ?? "[]");
        localStorage.setItem(KEY, JSON.stringify([currentId, ...history.filter((id) => id !== currentId)].slice(0, 9)));
      } catch {
        // storage blocked: nothing to show
      }
      setIds(history.filter((id) => id !== currentId && id in cards).slice(0, 4));
    });
    return () => clearTimeout(timer);
  }, [currentId, cards]);

  if (ids.length === 0) return null;
  return (
    <section className="section">
      <div className="section-head"><h2>Recently Viewed</h2></div>
      <div className="grid">
        {ids.map((id) => <div key={id}>{cards[id]}</div>)}
      </div>
    </section>
  );
}
