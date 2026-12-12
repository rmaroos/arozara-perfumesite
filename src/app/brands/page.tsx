import type { Metadata } from "next";
import Link from "next/link";
import BrandLogo from "@/components/BrandLogo";
import { BRANDS, PRODUCTS } from "@/lib/site";

export const metadata: Metadata = { title: "Brands" };

export default function BrandsPage() {
  return (
    <main className="section">
      <div className="section-head"><h1>Brands</h1></div>
      <ul className="brand-index">
        {[...BRANDS].sort((a, b) => a.name.localeCompare(b.name)).map((b) => {
          const count = PRODUCTS.filter((p) => p.brand === b.slug).length;
          return (
            <li key={b.slug}>
              <Link href={`/shop?brand=${b.slug}`}>
                <BrandLogo {...b} />
                <small>{count === 0 ? "None listed yet" : `${count} ${count === 1 ? "fragrance" : "fragrances"}`}</small>
              </Link>
            </li>
          );
        })}
      </ul>
    </main>
  );
}
