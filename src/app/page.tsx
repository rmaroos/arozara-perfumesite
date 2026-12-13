import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import BrandLogo from "@/components/BrandLogo";
import Media from "@/components/Media";
import PromiseSection from "@/components/PromiseSection";
import Reveal from "@/components/Reveal";
import Hero from "@/components/home/Hero";
import MoodPicker from "@/components/home/MoodPicker";
import { ProductSection, SectionHead } from "@/components/home/Section";
import Reviews from "@/components/home/Reviews";
import GoogleReviews from "@/components/home/GoogleReviews";
import Offers from "@/components/home/Offers";
import { findImage } from "@/lib/images";
import { BEST_SELLERS, BRANDS, CATEGORIES, COLLECTIONS, FAMILIES, NEW_ARRIVALS } from "@/lib/site";

export default function Home() {
  // promise.* is a transparent cut-out that stands free; promise-photo.* is a photo with a background and sits in an arch
  const cutout = findImage("promise");
  const promise = cutout ?? findImage("promise-photo");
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
        <SectionHead title="Find your place to begin" />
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

      <ProductSection title="Best Sellers" href="/shop?list=best" items={BEST_SELLERS} />

      <section className="editorial">
        <Reveal className="editorial-copy">
          <h2>Every Fragrance Tells a Different Story.</h2>
          <Link href="/shop" className="btn light">Shop Fragrances</Link>
        </Reveal>
      </section>

      <Offers />

      <section className="section">
        <SectionHead title="Follow the notes you love" />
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

      <ProductSection title="New Arrivals" href="/shop?list=new" items={NEW_ARRIVALS} />

      <PromiseSection
        showcase={BEST_SELLERS.slice(0, 3).flatMap((p) => { const src = findImage(p.image, "showcase"); return src ? [{ id: p.id, name: p.name, src, href: `/product/${p.id}` }] : []; })}
        badge={findImage("badge") ?? true}
        image={promise}
        cutout={!!cutout}
        lead="We sell genuine fragrances from established houses, and we describe them plainly."
        items={[
          { icon: "genuine", title: "Genuine fragrances", text: "Original perfumes from their brands. No imitations presented as the real thing." },
          { icon: "details", title: "Transparent details", text: "Brand, size and price are shown as we have them, so you know what you are choosing." },
          { icon: "independent", title: "Independent retailer", text: "We curate across brands. Listing a brand does not mean we are affiliated with or authorised by it." },
          { icon: "support", title: "Customer support", text: <>Questions about a bottle or an order? <Link href="/contact">Contact us</Link> and we will help.</> },
        ]}
      />

      <section id="discovery" className="discovery">
        <SectionHead title="Which one are you today?" />
        <Reveal>
          <MoodPicker moods={COLLECTIONS.map((c) => ({ ...c, photo: findImage(c.slug, "Moods") }))} />
        </Reveal>
      </section>

      <Reviews />
      <Suspense fallback={null}>
        <GoogleReviews />
      </Suspense>
    </main>
  );
}
