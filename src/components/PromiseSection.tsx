import type { ReactNode } from "react";
import Reveal from "@/components/Reveal";

/* line drawings on a 48px grid; the a-* classes give each one a looping motion (globals.css) */
const ICONS = {
  // the tick draws itself inside the shield
  genuine: <><path d="M24 5 39 11v11c0 10-6 17-15 21C15 39 9 32 9 22V11z" /><path className="a-draw" pathLength={1} d="m16 24 6 6 11-12" /></>,
  // the price tag swings from its hole
  details: <g className="a-swing"><path d="M9 9h15l16 16-15 15L9 24z" /><circle cx="17" cy="17" r="2.75" /><path d="m22 27 6-6M27 31l5-5" /></g>,
  // bottles from different houses rise one after another
  independent: <><path d="M4 41h40" /><path className="a-hop" d="M7 27h9v10H7zM9.5 27v-5h4v5" /><path className="a-hop" d="M19.5 19h9v18h-9zM22 19v-7h4v7" /><path className="a-hop" d="M32 24h9v13h-9zM34.5 24v-5h4v5" /></>,
  // the lid lifts off the parcel
  packaging: <><path d="M9 22v17h30V22M24 22v17" /><g className="a-lift"><path d="M7 15h34v7H7zM24 15v7M24 15c-9 1-10-9-4-8 3 .5 4 5 4 8 0-3 1-7.5 4-8 6-1 5 9-4 8" /></g></>,
  // someone is typing a reply
  support: <><path d="M7 10h34v24H22l-10 8v-8H7z" /><path className="a-dot" strokeWidth="4" d="M16 22h.1" /><path className="a-dot" strokeWidth="4" d="M24 22h.1" /><path className="a-dot" strokeWidth="4" d="M32 22h.1" /></>,
};

type Item = { icon: keyof typeof ICONS; title: string; text: ReactNode };

export default function PromiseSection({ id, lead, items }: { id?: string; lead?: string; items: Item[] }) {
  return (
    <section id={id} className="promise">
      <Reveal>
        <p className="eyebrow">Our Promise</p>
        <h2>Authenticity, Without Compromise.</h2>
        {lead && <p className="lead">{lead}</p>}
      </Reveal>
      <Reveal delay={120}>
        <dl>
          {items.map((item) => (
            <div key={item.title}>
              <span className="promise-icon" aria-hidden>
                <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">{ICONS[item.icon]}</svg>
              </span>
              <dt>{item.title}</dt>
              <dd>{item.text}</dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </section>
  );
}
