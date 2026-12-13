import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { ProductGrid } from "@/components/ProductCard";
import FilterBar, { type Field } from "@/components/FilterBar";
import { variantsOf, defaultVariant, onSale } from "@/lib/product";
import { BEST_SELLERS, BRANDS, CATEGORIES, COLLECTIONS, FAMILIES, NEW_ARRIVALS, PRODUCTS, type Product } from "@/lib/site";

export const metadata: Metadata = { title: "Shop" };

type Query = Awaited<PageProps<"/shop">["searchParams"]>;
type Selected = Record<string, string>;
type Group = { key: string; label: string; all: string; options: { value: string; label: string; match: (p: Product) => boolean }[] };

/** Sections reached from the header. They are already a selection, so they show no filters. */
const SECTIONS: Group[] = [
  { key: "category", label: "For", all: "Everyone", options: CATEGORIES.map((c) => ({ value: c.slug, label: c.label, match: (p) => p.gender === c.slug })) },
  {
    key: "list",
    label: "Highlights",
    all: "All",
    options: [
      { value: "new", label: "New Arrivals", match: (p) => NEW_ARRIVALS.includes(p) },
      { value: "best", label: "Best Sellers", match: (p) => BEST_SELLERS.includes(p) },
      { value: "sale", label: "On Offer", match: onSale },
    ],
  },
];

/** The dropdowns on the main shop page. */
const FILTERS: Group[] = [
  { key: "brand", label: "Brand", all: "All brands", options: BRANDS.map((b) => ({ value: b.slug, label: b.name, match: (p) => p.brand === b.slug })) },
  { key: "family", label: "Family", all: "All families", options: FAMILIES.map((f) => ({ value: f.slug, label: f.label, match: (p) => !!p.families?.includes(f.slug) })) },
  { key: "collection", label: "Collection", all: "All collections", options: COLLECTIONS.map((c) => ({ value: c.slug, label: c.label, match: (p) => !!p.collections?.includes(c.slug) })) },
  { key: "stock", label: "Availability", all: "All", options: [{ value: "in", label: "In stock", match: (p) => variantsOf(p).some((v) => v.stock !== 0) }] },
];

const GROUPS = [...SECTIONS, ...FILTERS];

const price = (p: Product) => defaultVariant(p).price;
const SORTS = [
  { value: "", label: "Featured", compare: null },
  { value: "price-up", label: "Price: low to high", compare: (a: Product, b: Product) => price(a) - price(b) },
  { value: "price-down", label: "Price: high to low", compare: (a: Product, b: Product) => price(b) - price(a) },
  { value: "name", label: "Name: A to Z", compare: (a: Product, b: Product) => a.name.localeCompare(b.name) },
];

/** Keeps only the filters we recognise, so a mistyped URL cannot empty the page. */
function read(query: Query): Selected {
  const one = (key: string) => [query[key]].flat()[0]?.trim() ?? "";
  const selected: Selected = {};
  for (const g of GROUPS) if (g.options.some((o) => o.value === one(g.key))) selected[g.key] = one(g.key);
  if (SORTS.some((s) => s.value && s.value === one("sort"))) selected.sort = one("sort");
  if (one("q")) selected.q = one("q");
  return selected;
}

/** Products matching the search and every filter except `skip`. */
function matching(selected: Selected, skip?: string) {
  const needle = (selected.q ?? "").toLowerCase();
  return PRODUCTS.filter((p) => {
    const text = `${p.name} ${BRANDS.find((b) => b.slug === p.brand)?.name ?? ""} ${p.families?.join(" ") ?? ""}`;
    return (
      text.toLowerCase().includes(needle) &&
      GROUPS.every((g) => g.key === skip || !selected[g.key] || g.options.find((o) => o.value === selected[g.key])!.match(p))
    );
  });
}

async function Results({ searchParams }: Pick<PageProps<"/shop">, "searchParams">) {
  const selected = read(await searchParams);
  const sort = SORTS.find((s) => s.value === (selected.sort ?? ""))!;
  const found = matching(selected);
  const items = sort.compare ? [...found].sort(sort.compare) : found;

  const active = GROUPS.flatMap((g) => g.options.filter((o) => o.value === selected[g.key]).map((o) => o.label));
  if (selected.q) active.push(`“${selected.q}”`);
  const title = active.join(" · ") || "All Fragrances";
  const isSection = SECTIONS.some((g) => selected[g.key]);

  // only choices that would show something are offered, so no filter leads to an empty page
  const fields: Field[] = FILTERS.map((g) => {
    const pool = matching(selected, g.key);
    const options = g.options
      .map((o) => ({ value: o.value, label: o.label, count: pool.filter(o.match).length }))
      .filter((o) => o.count > 0 || selected[g.key] === o.value)
      .map((o) => ({ value: o.value, label: `${o.label} (${o.count})` }));
    return { key: g.key, label: g.label, all: g.all, value: selected[g.key] ?? "", options };
  }).filter((f) => f.options.length > 0);
  fields.push({
    key: "sort",
    label: "Sort",
    all: SORTS[0].label,
    value: sort.value,
    options: SORTS.slice(1).map(({ value, label }) => ({ value, label })),
  });

  return (
    <>
      <div className="section-head">
        <h1>{title}</h1>
        <p role="status">{items.length} {items.length === 1 ? "fragrance" : "fragrances"}</p>
      </div>
      {!isSection && <FilterBar fields={fields} search={selected.q ?? ""} />}
      {items.length > 0 ? (
        <ProductGrid items={items} still />
      ) : (
        <>
          <div className="empty">
            <p>{selected.q ? `No fragrances match “${selected.q}”. Try another name or brand.` : "Nothing is listed in this selection yet."}</p>
            <Link href="/shop" className="link">View all fragrances</Link>
          </div>
          <h2 className="flt-suggest">You may like</h2>
          <ProductGrid items={BEST_SELLERS} still />
        </>
      )}
    </>
  );
}

export default function Shop({ searchParams }: PageProps<"/shop">) {
  return (
    <main className="section shop">
      <Suspense fallback={<p className="empty">Loading fragrances…</p>}>
        <Results searchParams={searchParams} />
      </Suspense>
    </main>
  );
}
