import Image from "next/image";
import Link from "next/link";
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

export type ShowcaseItem = { id: string; name: string; src: string; href: string };
type Item = { icon: keyof typeof ICONS; title: string; text: ReactNode };


/** A still round badge: double gold ring, text on the curve, the AROZARA wordmark in the middle. A file at /public/images/badge.* replaces it. */
function Badge({ src }: { src?: string | null }) {
  if (src) return <div className="promise-art emblem"><Image src={src} alt="AROZARA, genuine fragrances" fill sizes="(max-width: 900px) 70vw, 22vw" /></div>;
  return (
    <div className="promise-art emblem" role="img" aria-label="AROZARA, genuine fragrances">
      <svg viewBox="0 0 200 200" aria-hidden="true">
        <defs>
          <radialGradient id="badge-fill" cx="50%" cy="38%" r="70%"><stop offset="0" stopColor="#fffaf2" /><stop offset="1" stopColor="#f3e0c2" /></radialGradient>
          <path id="badge-top" d="M16 100A84 84 0 0 1 184 100" />
          <path id="badge-bottom" d="M9 100A91 91 0 0 0 191 100" />
        </defs>
        <circle cx="100" cy="100" r="97" className="badge-ring" />
        <circle cx="100" cy="100" r="79" className="badge-ring thin" />
        <circle cx="100" cy="100" r="76" fill="url(#badge-fill)" className="badge-ring thin" />
        <text><textPath href="#badge-top" startOffset="50%" textAnchor="middle">GENUINE FRAGRANCES</textPath></text>
        <text><textPath href="#badge-bottom" startOffset="50%" textAnchor="middle">INDEPENDENT RETAILER</textPath></text>
        <path d="M12 100l3.5-3.5L19 100l-3.5 3.5zM181 100l3.5-3.5 3.5 3.5-3.5 3.5z" className="badge-dot" />
      </svg>
      <span className="logo-crop emblem-logo">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/Arozara Logo.png" alt="" width={2172} height={724} />
      </span>
    </div>
  );
}

/** A few real bottles from the shop, fanned out; transparent copies of the product photos. Each links to its product. */
function Showcase({ items }: { items: ShowcaseItem[] }) {
  return (
    <div className="promise-art showcase">
      {items.map((p, i) => (
        <Link key={p.id} href={p.href} className={`show show-${i}`} aria-label={p.name}>
          <Image src={p.src} alt="" fill sizes="(max-width: 900px) 45vw, 15vw" />
        </Link>
      ))}
    </div>
  );
}

function Points({ items, className }: { items: Item[]; className?: string }) {
  return (
    <dl className={className}>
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
  );
}

/** The points split either side of the centre: a photo (in an arch) if `image` is given, else the badge. Without `badge` or `image` they sit in one row. */
export default function PromiseSection({ id, lead, items, image, cutout, showcase, badge }: { id?: string; lead?: string; items: Item[]; image?: string | null; cutout?: boolean; showcase?: ShowcaseItem[]; badge?: boolean | string | null }) {
  const half = Math.ceil(items.length / 2);
  const centred = !!(image || badge || showcase?.length);
  return (
    <section id={id} className={centred ? "promise has-image" : "promise"}>
      <Reveal>
        <h2>Authenticity, Without Compromise.</h2>
        {lead && <p className="lead">{lead}</p>}
      </Reveal>
      <Reveal delay={120}>
        {centred ? (
          <div className="promise-stage">
            <Points items={items.slice(0, half)} className="promise-col" />
            {image ? <div className={cutout ? "promise-art cutout" : "promise-art framed"}><Image src={image} alt="" fill sizes="(max-width: 760px) 70vw, 28vw" /></div> : showcase?.length ? <Showcase items={showcase} /> : <Badge src={typeof badge === "string" ? badge : null} />}
            <Points items={items.slice(half)} className="promise-col" />
          </div>
        ) : (
          <Points items={items} />
        )}
      </Reveal>
    </section>
  );
}
