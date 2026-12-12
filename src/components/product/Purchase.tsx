"use client";
import { useEffect, useRef, useState } from "react";
import { AddButton, WishButton } from "@/components/Store";
import { defaultVariant, variantsOf } from "@/lib/product";
import type { Product } from "@/lib/site";
import Price from "@/components/Price";

/** Price, size, stock, quantity and purchase actions, plus the sticky bar on small screens. */
export default function Purchase({ product }: { product: Product }) {
  const variants = variantsOf(product);
  const [key, setKey] = useState(defaultVariant(product).key);
  const [qty, setQty] = useState(1);
  const [past, setPast] = useState(false);
  const actions = useRef<HTMLDivElement>(null);

  const v = variants.find((x) => x.key === key) ?? variants[0];
  const soldOut = v.stock === 0;
  const max = v.stock ?? 10;
  const amount = Math.min(qty, Math.max(max, 1));
  const availability =
    v.stock === undefined ? "Availability is confirmed when you order"
    : soldOut ? "Out of stock"
    : v.stock <= 3 ? `Only ${v.stock} left`
    : "In stock";

  // The sticky bar appears once the main button has scrolled away above the screen.
  useEffect(() => {
    const el = actions.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setPast(!e.isIntersecting && e.boundingClientRect.top < 0));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div className="purchase">
      <p className="product-price">
        <Price price={v.price} originalPrice={v.originalPrice} />
      </p>

      {v.volume && (
        <fieldset className="sizes">
          <legend>Size</legend>
          {variants.map((x) => (
            <label key={x.key}>
              <input type="radio" name="size" checked={x.key === v.key} onChange={() => { setKey(x.key); setQty(1); }} />
              <span>{x.volume}</span>
            </label>
          ))}
        </fieldset>
      )}

      <p className={`stock${soldOut ? " out" : ""}`} role="status">{availability}</p>

      <div className="product-actions" ref={actions}>
        <div className="qty" role="group" aria-label="Quantity">
          <button onClick={() => setQty(amount - 1)} disabled={soldOut || amount <= 1} aria-label="Decrease quantity">−</button>
          <span aria-live="polite">{amount}</span>
          <button onClick={() => setQty(amount + 1)} disabled={soldOut || amount >= max} aria-label="Increase quantity">+</button>
        </div>
        <AddButton id={v.key} name={product.name} qty={amount} soldOut={soldOut} className="btn" />
        <WishButton id={product.id} name={product.name} />
      </div>

      <div className={`sticky-bar${past ? " show" : ""}`} inert={!past}>
        <div>
          <strong>{product.name}</strong>
          <span>{v.volume && `${v.volume} · `}<Price price={v.price} originalPrice={v.originalPrice} /></span>
        </div>
        <AddButton id={v.key} name={product.name} qty={amount} soldOut={soldOut} className="btn" />
      </div>
    </div>
  );
}
