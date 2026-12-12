import { formatPrice } from "@/lib/shop";

/** The selling price, preceded by the struck-through original only when there is a real discount. */
export default function Price({ price, originalPrice }: { price: number; originalPrice?: number }) {
  return (
    <span className="price">
      {originalPrice !== undefined && originalPrice > price && (
        <s aria-label={`Was ${formatPrice(originalPrice)}`}>{formatPrice(originalPrice)}</s>
      )}
      <span>{formatPrice(price)}</span>
    </span>
  );
}
