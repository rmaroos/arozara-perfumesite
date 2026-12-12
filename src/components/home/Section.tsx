import Reveal from "@/components/Reveal";
import ProductCard from "@/components/ProductCard";
import LoadMore from "@/components/home/LoadMore";
import type { Product } from "@/lib/site";

export function SectionHead({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <Reveal className="section-head">
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
    </Reveal>
  );
}

export function ProductSection({ eyebrow, title, href, items }: { eyebrow: string; title: string; href: string; items: Product[] }) {
  return (
    <section className="section">
      <SectionHead eyebrow={eyebrow} title={title} />
      <LoadMore
        href={href}
        cards={items.map((p, i) => (
          <Reveal key={p.id} delay={(i % 4) * 90}>
            <ProductCard product={p} hideBrand />
          </Reveal>
        ))}
      />
    </section>
  );
}
