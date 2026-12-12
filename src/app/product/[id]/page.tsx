import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import Media from "@/components/Media";
import ProductCard, { ProductGrid } from "@/components/ProductCard";
import Gallery from "@/components/product/Gallery";
import Purchase from "@/components/product/Purchase";
import RecentlyViewed from "@/components/product/RecentlyViewed";
import Tabs from "@/components/product/Tabs";
import { findImage } from "@/lib/images";
import { INFO_PAGES } from "@/lib/pages";
import { concentrationOf, relatedTo, variantsOf } from "@/lib/product";
import { BRANDS, CATEGORIES, FAMILIES, PRODUCTS, type Product } from "@/lib/site";

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ id: p.id }));
}

async function find(params: PageProps<"/product/[id]">["params"]) {
  const { id } = await params;
  return PRODUCTS.find((p) => p.id === id);
}

export async function generateMetadata({ params }: PageProps<"/product/[id]">): Promise<Metadata> {
  const product = await find(params);
  return product ? { title: product.name, description: product.description } : {};
}

/** <image>.png is the main photo; <image>-2, -3 … -6 (bottle, box, details) join the gallery. */
const photos = (p: Product) =>
  [p.image, ...[2, 3, 4, 5, 6].map((n) => `${p.image}-${n}`)].flatMap((name) => findImage(name) ?? []);

/** Ingredient picture from /public/images/notes, e.g. "Pink pepper" is pink-pepper.jpg. */
const noteImage = (note: string) => findImage(note.trim().toLowerCase().replace(/\s+/g, "-"), "notes");

const NOTE_TIERS = [
  { key: "top", label: "Top notes", hint: "The first impression" },
  { key: "heart", label: "Heart notes", hint: "The character that follows" },
  { key: "base", label: "Base notes", hint: "What stays on the skin" },
] as const;

const STORY = [
  ["character", "Scent character"],
  ["inspiration", "Inspiration"],
  ["occasions", "When to wear it"],
  ["brand", "The house"],
] as const;

const policy = (slug: string) => INFO_PAGES.find((p) => p.slug === slug)!;

export default function ProductPage({ params }: PageProps<"/product/[id]">) {
  return (
    <Suspense fallback={<main className="page-loading" aria-busy="true" />}>
      <ProductView params={params} />
    </Suspense>
  );
}

async function ProductView({ params }: Pick<PageProps<"/product/[id]">, "params">) {
  const p = await find(params);
  if (!p) notFound();

  const brand = BRANDS.find((b) => b.slug === p.brand);
  const families = FAMILIES.filter((f) => p.families?.includes(f.slug));
  const familyNames = families.map((f) => f.label).join(", ");
  const category = CATEGORIES.find((c) => c.slug === p.gender)?.label;
  const concentration = concentrationOf(p);
  const volumes = variantsOf(p).flatMap((v) => v.volume ?? []).join(", ");
  const hasNotes = NOTE_TIERS.some((t) => p.notes?.[t.key]?.length);

  const rows = (list: [string, string | undefined][]) => list.filter((row): row is [string, string] => !!row[1]);
  const specs = rows([
    ["Brand", brand?.name],
    ["Product name", p.name],
    ["Concentration", concentration],
    ["Volume", volumes],
    ["Fragrance family", familyNames],
    ["Category", category],
    ["Country of origin", p.origin],
    ["Product code", p.sku],
  ]);

  const recent = Object.fromEntries(PRODUCTS.map((o) => [o.id, <ProductCard key={o.id} product={o} />]));

  return (
    <main className="pdp">
      <nav className="crumbs" aria-label="Breadcrumb">
        <ol>
          <li><Link href="/">Home</Link></li>
          <li><Link href="/shop">Shop</Link></li>
          {brand && <li><Link href={`/shop?brand=${brand.slug}`}>{brand.name}</Link></li>}
          <li aria-current="page">{p.name}</li>
        </ol>
      </nav>

      <div className="product">
        <div className="product-media">
          <Gallery key={p.id} images={photos(p)} name={p.name} />
        </div>
        <div className="product-info">
          {brand && <Link href={`/shop?brand=${brand.slug}`} className="eyebrow">{brand.name}</Link>}
          <h1>{p.name}</h1>
          {concentration && <p className="product-kind">{concentration}</p>}
          {p.description && <p className="product-desc">{p.description}</p>}
          <Purchase key={p.id} product={p} />
          <section className="notes" aria-label="Fragrance notes">
            {hasNotes ? (
              NOTE_TIERS.map((t) => p.notes?.[t.key]?.length ? (
                <div key={t.key}>
                  <header>
                    <h2>{t.label}</h2>
                    <p>{t.hint}</p>
                  </header>
                  <ul>
                    {p.notes[t.key]!.map((n) => {
                      const image = noteImage(n);
                      return (
                        <li key={n}>
                          <span style={image ? undefined : { background: families[0]?.tone }}>
                            {image && <Image src={image} alt="" fill sizes="72px" />}
                          </span>
                          {n}
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ) : null)
            ) : (
              <p className="pending">The notes for this fragrance are not listed yet. <Link href="/contact">Ask us about it</Link>.</p>
            )}
          </section>
          <Tabs
            key={`tabs-${p.id}`}
            tabs={[
              { label: "Specifications", content: <dl>{specs.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl> },
              ...["shipping", "returns"].map((slug) => ({
                label: slug === "shipping" ? "Shipping" : "Returns",
                content: (
                  <table className="info-table">
                    <tbody>
                      {policy(slug).sections.map((s) => (
                        <tr key={s.heading}>
                          <th scope="row">{s.heading}</th>
                          <td>{s.text}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                ),
              })),
            ]}
          />
        </div>
      </div>

      <section className="about" aria-labelledby="about-title">
        <div className="about-img">
          <Media id="story" alt="Perfume bottles on dark marble with rose petals and amber" fillParent sizes="(max-width: 760px) 100vw, 50vw" />
        </div>
        <div className="about-copy">
          <p className="eyebrow">About the Fragrance</p>
          <h2 id="about-title">{p.name}</h2>
          {p.about ? (
            <>
              {p.about.intro && <p className="lead">{p.about.intro}</p>}
              {STORY.map(([key, label]) => p.about![key] && (
                <div key={key}><h3>{label}</h3><p>{p.about![key]}</p></div>
              ))}
            </>
          ) : (
            <p className="pending">Its story is still being written. <Link href="/contact">Ask us how it wears</Link>.</p>
          )}
        </div>
      </section>

      <section id="authenticity" className="promise">
        <div>
          <p className="eyebrow">Our Promise</p>
          <h2>Authenticity, Without Compromise.</h2>
        </div>
        <dl>
          <div><dt>Genuine fragrances</dt><dd>Original perfumes from their brands. We are an independent retailer and do not claim to be authorised by the brands we list.</dd></div>
          <div><dt>Packaging</dt><dd>Brands update their designs, so packaging may differ slightly from the photographs.</dd></div>
          <div><dt>Customer support</dt><dd>Questions about a bottle, an order or a return? <Link href="/contact">Contact us</Link>.</dd></div>
        </dl>
      </section>

      <section className="section">
        <div className="section-head"><h2>You May Also Like</h2></div>
        <ProductGrid items={relatedTo(p)} />
      </section>

      <RecentlyViewed key={p.id} currentId={p.id} cards={recent} />
    </main>
  );
}
