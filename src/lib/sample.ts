import type { Product } from "@/lib/site";

/**
 * SAMPLE CONTENT for previewing the design. None of it is real product information.
 * It is applied only under `npm run dev`; production builds never include it on the page.
 * Real values in site.ts always win. Delete this file and `withSample` once the catalogue is filled in.
 */
export const SHOW_SAMPLE = process.env.NODE_ENV === "development";

type Extra = Partial<Product>;

const about = (character: string, occasions: string): Extra["about"] => ({
  intro: "Sample introduction: two or three sentences that set the mood of the fragrance and who it is for.",
  character,
  inspiration: "Sample text: the place, moment or material that inspired this scent.",
  occasions,
  brand: "Sample text: a short, verified background of the house behind the bottle.",
});

const make = (
  id: string,
  gender: NonNullable<Product["gender"]>,
  family: NonNullable<Product["families"]>[number],
  [top, heart, base]: [string, string, string],
  extra: Extra = {},
): [string, Extra] => [
  id,
  {
    description: "Sample description: a short line about how this fragrance opens, settles and lingers on the skin.",
    gender,
    families: [family],
    notes: { top: top.split(", "), heart: heart.split(", "), base: base.split(", ") },
    about: about("Sample text: how the scent feels and how it changes over the day.", "Sample text: daytime, evenings, the office or celebrations."),
    sku: `SAMPLE-${id.toUpperCase()}`,
    stock: 8,
    ...extra,
  },
];

const EXTRAS = Object.fromEntries([
  make("p1", "her", "floral", ["Bergamot, Pear", "Rose, Jasmine", "White musk, Cedar"], {
    collections: ["romantic"],
    originalPrice: 18000,
    sizes: [{ volume: "50 ml", price: 9500, stock: 5 }, { volume: "100 ml", price: 15000, originalPrice: 18000, stock: 8 }],
  }),
  make("p2", "him", "woody", ["Lemon, Apple", "Birch, Patchouli", "Ambergris, Oakmoss"], { collections: ["sophisticate"], stock: 3 }),
  make("p3", "her", "floral", ["Green leaves, Pear", "Tuberose, Jasmine", "Sandalwood, Musk"], { collections: ["romantic"], originalPrice: 17500 }),
  make("p4", "unisex", "amber", ["Saffron, Pink pepper", "Incense, Rose", "Amber, Vanilla"], { collections: ["sophisticate"], stock: 0 }),
  make("n1", "unisex", "fresh", ["Sea salt, Grapefruit", "Sage, Lavender", "Driftwood, Musk"], { collections: ["adventurer"] }),
  make("n2", "her", "gourmand", ["Red berries, Mandarin", "Praline, Orange blossom", "Vanilla, Tonka bean"], { collections: ["romantic"], originalPrice: 20000 }),
  make("n3", "him", "amber", ["Cardamom, Bergamot", "Cinnamon, Leather", "Oud, Amber"], { collections: ["adventurer"] }),
  make("n4", "her", "citrus", ["Neroli, Lemon", "Peony, Freesia", "Cedar, White musk"], { collections: ["minimalist"] }),
]);

export function withSample(p: Product): Product {
  if (!SHOW_SAMPLE) return p;
  const real = Object.fromEntries(Object.entries(p).filter(([, v]) => v !== undefined));
  return { ...EXTRAS[p.id], ...real } as Product;
}

/** Placeholder products so lists are long enough to try "Load more". Development only; photos are reused. */
export function sampleProducts(list: "best" | "new"): Product[] {
  if (!SHOW_SAMPLE) return [];
  const genders = ["him", "her", "unisex", "her"] as const;
  const families = ["woody", "floral", "fresh", "citrus"] as const;
  const photos = list === "best" ? ["n1", "n2", "n3", "n4"] : ["p1", "p2", "p3", "p4"];
  return photos.map((image, i) => ({
    id: `sample-${list}-${i + 1}`,
    name: `Sample ${list === "best" ? "Best Seller" : "New Arrival"} ${i + 1}`,
    volume: "100 ml",
    price: 15000,
    image,
    gender: genders[i],
    families: [families[i]],
    stock: 8,
  }));
}
