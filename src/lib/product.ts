import { BEST_SELLERS, PRODUCTS, type Product } from "@/lib/site";

export type Variant = { key: string; volume?: string; price: number; originalPrice?: number; stock?: number };

/** One entry per bottle size. The size matching `volume` keeps the plain product id as its bag key. */
export function variantsOf(p: Product): Variant[] {
  if (!p.sizes?.length) return [{ key: p.id, volume: p.volume, price: p.price, originalPrice: p.originalPrice, stock: p.stock }];
  return p.sizes.map((s) => ({ ...s, key: s.volume === p.volume ? p.id : `${p.id}@${s.volume}` }));
}

/** True when any size is priced below its stated original price. */
export const onSale = (p: Product) => variantsOf(p).some((v) => v.originalPrice !== undefined && v.originalPrice > v.price);

export const defaultVariant = (p: Product) => variantsOf(p).find((v) => v.key === p.id) ?? variantsOf(p)[0];

/** Only what the product name or record actually states. */
export function concentrationOf(p: Product) {
  if (p.concentration) return p.concentration;
  if (/\bEDP\b/.test(p.name)) return "Eau de Parfum";
  if (/\bEDT\b/.test(p.name)) return "Eau de Toilette";
  return undefined;
}

const notesOf = (p: Product) => Object.values(p.notes ?? {}).flat();
const shared = <T,>(a: T[] = [], b: T[] = []) => a.filter((x) => b.includes(x)).length;

/** Ranks by shared family, notes, brand and category, then best sellers. */
export function relatedTo(p: Product, limit = 4) {
  const score = (o: Product) =>
    shared(p.families, o.families) * 4 +
    shared(notesOf(p), notesOf(o)) * 2 +
    (p.brand && o.brand === p.brand ? 3 : 0) +
    (p.gender && o.gender === p.gender ? 2 : 0) +
    (BEST_SELLERS.includes(o) ? 1 : 0);
  return PRODUCTS.filter((o) => o.id !== p.id).sort((a, b) => score(b) - score(a)).slice(0, limit);
}
