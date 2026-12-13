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
  const discounted = PRODUCTS.filter(onSale).slice(0, 4);

  return (
    <section className="section offers">
      <SectionHead title="Offers worth a look" />
      <div className="offer-grid">
        {OFFERS.map((o, i) => {
          const photo = findImage(`offer-${o.slug}`);
          return (
            <Reveal key={o.slug} delay={(i % 3) * 90} className={i < 3 ? "offer-cell top" : "offer-cell bottom"}>
              <Link href={o.href} className={`offer offer-${o.slug}`}>
                {photo && <Image src={photo} alt="" fill sizes={i < 3 ? "(max-width: 760px) 100vw, 33vw" : "(max-width: 760px) 100vw, 50vw"} />}
                <span className="offer-copy">
                  <h3>{o.title}</h3>
                  <span className="offer-btn">{o.cta}</span>
                </span>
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
