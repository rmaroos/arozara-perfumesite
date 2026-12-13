import Link from "next/link";
import Logo from "@/components/Logo";
import Newsletter from "@/components/Newsletter";
import { BRAND, BRANDS, SOCIAL } from "@/lib/site";
import { INFO_PAGES } from "@/lib/pages";

const info = (slugs: string[]) =>
  INFO_PAGES.filter((p) => slugs.includes(p.slug)).map((p) => <Link key={p.slug} href={`/${p.slug}`}>{p.title}</Link>);

export default function SiteFooter() {
  const social = SOCIAL.filter((s) => s.href);
  // the place the map shows; this does not put an address on the contact page
  const mapQuery = "Mavadippalli, Ampara, Sri Lanka";
  return (
    <>
      <Newsletter />
      <footer className="footer">
        <div className="f-brand">
          <Logo invert />
          <p>A multi-brand fragrance boutique in Sri Lanka.</p>
          <div className="f-map">
            <iframe title="Map" loading="lazy" src={`https://www.google.com/maps?q=${encodeURIComponent(mapQuery)}&output=embed`} />
            <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapQuery)}`} target="_blank" rel="noreferrer">
              <span>Mavadippalli, Ampara</span>
              <span aria-hidden="true">Open in Maps →</span>
            </a>
          </div>
        </div>
        <nav aria-label="Shop">
          <h2>Shop</h2>
          <Link href="/shop">All Fragrances</Link>
          <Link href="/shop?category=him">For Him</Link>
          <Link href="/shop?category=her">For Her</Link>
          <Link href="/shop?category=unisex">Unisex</Link>
          <Link href="/shop?list=new">New Arrivals</Link>
        </nav>
        <nav aria-label="Brands">
          <h2>Brands</h2>
          {BRANDS.slice(0, 6).map((b) => <Link key={b.slug} href={`/shop?brand=${b.slug}`}>{b.name}</Link>)}
          <Link href="/brands">All Brands</Link>
        </nav>
        <nav aria-label="Company">
          <h2>Company</h2>
          {info(["about", "contact", "faqs"])}
        </nav>
        <nav aria-label="Policies">
          <h2>Policies</h2>
          {info(["shipping", "returns", "privacy", "terms"])}
        </nav>
        <div className="f-base">
          <small>© 2026 {BRAND}. All rights reserved. Prices in Sri Lankan rupees. Brand names are trademarks of their respective owners.</small>
          {social.length > 0 && (
            <p>{social.map((s) => <a key={s.label} href={s.href} target="_blank" rel="noreferrer">{s.label}</a>)}</p>
          )}
        </div>
      </footer>
    </>
  );
}
