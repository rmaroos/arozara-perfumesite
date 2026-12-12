import Link from "next/link";
import Media from "@/components/Media";
import Reveal from "@/components/Reveal";
import { AddButton, WishButton } from "@/components/Store";
import { BRANDS, type Product } from "@/lib/site";
import Price from "@/components/Price";
import { defaultVariant } from "@/lib/product";

/** `still` shows the cards at once, for listings where people are choosing rather than browsing. */
export function ProductGrid({ items, hideBrand, still }: { items: Product[]; hideBrand?: boolean; still?: boolean }) {
  if (still) {
    return (
      <div className="grid">
        {items.map((p) => <ProductCard key={p.id} product={p} hideBrand={hideBrand} />)}
      </div>
    );
  }
  return (
    <div className="grid">
      {items.map((p, i) => (
        <Reveal key={p.id} delay={(i % 4) * 90}>
          <ProductCard product={p} hideBrand={hideBrand} />
        </Reveal>
      ))}
    </div>
  );
}

export default function ProductCard({ product: p, hideBrand }: { product: Product; hideBrand?: boolean }) {
  const brand = BRANDS.find((b) => b.slug === p.brand)?.name;
  const v = defaultVariant(p);
  const soldOut = v.stock === 0;
  return (
    <article className="card">
      <div className="card-media">
        <Link href={`/product/${p.id}`} tabIndex={-1} aria-hidden>
          <Media id={p.image} alt={p.name} sizes="(max-width: 900px) 50vw, 25vw" />
        </Link>
        {soldOut && <span className="tag">Out of stock</span>}
        <WishButton id={p.id} name={p.name} />
        {!soldOut && <AddButton id={v.key} name={p.name} />}
      </div>
      {!hideBrand && <p className="card-brand">{brand}</p>}
      <h3><Link href={`/product/${p.id}`}>{p.name}</Link></h3>
      <p className="card-row">
        <span>{v.volume}</span>
        <Price price={v.price} originalPrice={v.originalPrice} />
      </p>
    </article>
  );
}
