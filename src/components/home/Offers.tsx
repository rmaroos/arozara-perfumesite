import Image from "next/image";
import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import Reveal from "@/components/Reveal";
import { SectionHead } from "@/components/home/Section";
import { findImage } from "@/lib/images";
import { onSale } from "@/lib/product";
import { OFFERS, PRODUCTS } from "@/lib/site";

/** Offer banners, then the bottles that are really discounted right now. */
export default function Offers() {
  const sale = PRODUCTS.filter(onSale);
  // top up to a full row of four with other bottles if fewer are discounted
  const discounted = [...sale, ...PRODUCTS.filter((p) => !sale.includes(p))].slice(0, 4);

  return (
    <section className="section offers">
      <SectionHead title="Offers worth a look" />
      <div className="offer-grid">
        {OFFERS.map((o, i) => {
          const photo = findImage(`offer-${o.slug}-cutout`);
          return (
            <Reveal key={o.slug} delay={(i % 3) * 90} className={i < 3 ? "offer-cell top" : "offer-cell bottom"}>
              <Link href={o.href} className={`offer offer-${o.slug}`}>
                <span className="offer-copy">
                  <h3>{o.title}</h3>
                  <span className="offer-btn">{o.cta}</span>
                </span>
                {photo && <span className="offer-art"><Image src={photo} alt="" fill sizes="(max-width: 760px) 90vw, 30vw" /></span>}
              </Link>
            </Reveal>
          );
        })}
      </div>

      {discounted.length > 0 && (
        <div className="offer-products">
          {discounted.map((p, i) => (
            <Reveal key={p.id} delay={(i % 4) * 90}>
              <ProductCard product={p} hideBrand />
            </Reveal>
          ))}
        </div>
      )}
    </section>
  );
}
