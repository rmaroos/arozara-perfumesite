import type { Metadata } from "next";
import { ItemList } from "@/components/Store";

export const metadata: Metadata = { title: "Wishlist" };

export default function WishlistPage() {
  return (
    <main className="doc">
      <h1>Wishlist</h1>
      <ItemList view="wishlist" />
    </main>
  );
}
