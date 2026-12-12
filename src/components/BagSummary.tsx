"use client";
import Link from "next/link";
import { useStore } from "@/components/Store";
import { formatPrice } from "@/lib/shop";

export default function BagSummary() {
  const { count, subtotal } = useStore();
  if (count === 0) return null;
  return (
    <div className="summary">
      <p><span>Subtotal</span><span>{formatPrice(subtotal)}</span></p>
      <p><span>Delivery</span><span>Chosen at checkout</span></p>
      <Link href="/checkout" className="btn">Checkout</Link>
    </div>
  );
}
