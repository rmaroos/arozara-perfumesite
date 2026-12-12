import type { Metadata } from "next";
import CheckoutForm from "@/components/CheckoutForm";

export const metadata: Metadata = { title: "Checkout", robots: { index: false } };

export default function CheckoutPage() {
  return (
    <main className="doc wide">
      <h1>Checkout</h1>
      <CheckoutForm />
    </main>
  );
}
