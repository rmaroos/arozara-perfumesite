import { SectionHead } from "@/components/home/Section";
import { PRODUCTS, REVIEWS } from "@/lib/site";

export default function Reviews() {
  if (REVIEWS.length === 0) return null;
  const average = REVIEWS.reduce((s, r) => s + r.rating, 0) / REVIEWS.length;
  return (
    <section className="section">
      <SectionHead eyebrow={`${average.toFixed(1)} out of 5 · ${REVIEWS.length} reviews`} title="In their words" />
      <div className="reviews">
        {REVIEWS.map((r) => (
          <figure key={`${r.author}-${r.productId}`}>
            <span className="stars" role="img" aria-label={`${r.rating} out of 5`}>{"★".repeat(r.rating)}{"☆".repeat(5 - r.rating)}</span>
            <blockquote>{r.text}</blockquote>
            <figcaption>{r.author} · {PRODUCTS.find((p) => p.id === r.productId)?.name}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
