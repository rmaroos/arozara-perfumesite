import type { Metadata } from "next";
import { ItemList } from "@/components/Store";
import BagSummary from "@/components/BagSummary";

export const metadata: Metadata = { title: "Your Bag" };

export default function BagPage() {
  return (
    <main className="doc">
      <h1>Your Bag</h1>
      <ItemList view="bag" />
      <BagSummary />
    </main>
  );
}
