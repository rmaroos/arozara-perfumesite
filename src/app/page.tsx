import Image from "next/image";
import Link from "next/link";
import BrandLogo from "@/components/BrandLogo";
import Media from "@/components/Media";
import Reveal from "@/components/Reveal";
import Hero from "@/components/home/Hero";
import { ProductSection, SectionHead } from "@/components/home/Section";
import Reviews from "@/components/home/Reviews";
import Instagram from "@/components/home/Instagram";
import { findImage } from "@/lib/images";
import { BEST_SELLERS, BRANDS, CATEGORIES, COLLECTIONS, FAMILIES, NEW_ARRIVALS } from "@/lib/site";

export default function Home() {
  return (
    <main>
      <Hero />

      {/* two identical rows make the loop seamless; the copy is hidden from keyboard and screen readers */}
      <section id="brands" className="brands" aria-label="Brands">
        <div className="brands-track">
          {[false, true].map((copy) => (
            <ul key={String(copy)} aria-hidden={copy || undefined}>
              {BRANDS.map((b) => (
                <li key={b.slug}>
                  <Link href={`/shop?brand=${b.slug}`} tabIndex={copy ? -1 : undefined}><BrandLogo {...b} /></Link>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </section>

      <section className="section">
        <SectionHead eyebrow="Shop by Category" title="Find your place to begin" />
        <div className="categories">
          {CATEGORIES.map((c, i) => (
            <Reveal key={c.slug} delay={i * 100}>
              <Link href={`/shop?category=${c.slug}`} className="category">
                <div className="category-img">
                  <Media id={c.image} alt={c.alt} position={c.position} fillParent sizes="(max-width: 760px) 100vw, 33vw" />
                  <div className="category-copy">
                    <h3>{c.label}</h3>
                    <i aria-hidden>→</i>
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <ProductSection eyebrow="Most Loved" title="Best Sellers" href="/shop?list=best" items={BEST_SELLERS} />

      <section className="editorial">
        <Media id="story" alt="Perfume bottles on dark marble with rose petals and amber" fillParent sizes="100vw" />
        <Reveal className="editorial-copy">
          <h2>Every Fragrance Tells a Different Story.</h2>
          <Link href="/shop" className="btn light">Shop Fragrances</Link>
        </Reveal>
      </section>

      <section className="section">
        <SectionHead eyebrow="Explore by Fragrance Family" title="Follow the notes you love" />
        <div className="families">
          {FAMILIES.map((f, i) => {
            const photo = findImage(`family-${f.slug}`);
            return (
              <Reveal key={f.slug} delay={i * 60}>
                <Link href={`/shop?family=${f.slug}`} className="family" style={{ background: f.tone }}>
                  {photo && <Image src={photo} alt="" fill sizes="(max-width: 760px) 50vw, (max-width: 1100px) 33vw, 17vw" />}
                  <h3>{f.label}</h3>
                  <p>{f.note}</p>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </section>

      <ProductSection eyebrow="Just In" title="New Arrivals" href="/shop?list=new" items={NEW_ARRIVALS} />

      <section className="promise">
        <Reveal>
          <p className="eyebrow">Our Promise</p>
          <h2>Authenticity, Without Compromise.</h2>
        </Reveal>
        <Reveal delay={120}>
          <p className="lead">We sell genuine fragrances from established houses, and we describe them plainly.</p>
          <dl>
            <div><dt>Genuine fragrances</dt><dd>Original perfumes from their brands. No imitations presented as the real thing.</dd></div>
            <div><dt>Transparent details</dt><dd>Brand, size and price are shown as we have them, so you know what you are choosing.</dd></div>
            <div><dt>Independent retailer</dt><dd>We curate across brands. Listing a brand does not mean we are affiliated with or authorised by it.</dd></div>
          </dl>
        </Reveal>
      </section>

      <section className="discovery">
        <SectionHead eyebrow="Fragrance Discovery" title="Which one are you today?" />
        <ol>
          {COLLECTIONS.map((c, i) => (
            <li key={c.slug}>
              <Reveal delay={i * 70}>
                <Link href={`/shop?collection=${c.slug}`}>
                  <h3>{c.label}</h3>
                  <p>{c.note}</p>
                  <span className="link">Discover</span>
                </Link>
              </Reveal>
            </li>
          ))}
        </ol>
      </section>

      <Reviews />
      <Instagram />
    </main>
  );
}
