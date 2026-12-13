import { sampleProducts, withSample } from "@/lib/sample";
export const BRAND = "AROZARA";

export const NAV = [
  { label: "Shop", href: "/shop" },
  { label: "For Him", href: "/shop?category=him" },
  { label: "For Her", href: "/shop?category=her" },
  { label: "Unisex", href: "/shop?category=unisex" },
  { label: "Brands", href: "/brands" },
  { label: "New Arrivals", href: "/shop?list=new" },
];

/** Public profile URLs. A link is only shown once its URL is filled in. */
export const SOCIAL: { label: string; href: string }[] = [
  { label: "Instagram", href: "" },
  { label: "Facebook", href: "" },
  { label: "TikTok", href: "" },
];

export const BRANDS = [
  { name: "Dior", slug: "dior" },
  { name: "Chanel", slug: "chanel" },
  { name: "Tom Ford", slug: "tomford" },
  { name: "Yves Saint Laurent", slug: "ysl" },
  { name: "Gucci", slug: "gucci" },
  { name: "Prada", slug: "prada" },
  { name: "Versace", slug: "versace" },
  { name: "Giorgio Armani", slug: "armani" },
  { name: "Calvin Klein", slug: "calvinklein" },
  { name: "Clinique", slug: "clinique" },
  { name: "Dolce & Gabbana", slug: "dg" },
] as const;

export const CATEGORIES = [
  { slug: "him", label: "For Him", image: "category-him", position: "50% 30%", alt: "Man holding a white perfume bottle over one eye" },
  { slug: "her", label: "For Her", image: "category-her", position: "50% 30%", alt: "Woman holding a white perfume bottle over one eye" },
  { slug: "unisex", label: "Unisex", image: "category-unisex", position: "50% 30%", alt: "Man and woman holding one white perfume bottle between them" },
] as const;

export const FAMILIES = [
  { slug: "floral", label: "Floral", note: "Petals, from airy to opulent", tone: "linear-gradient(160deg,#d9b0ac,#8f5853)" },
  { slug: "woody", label: "Woody", note: "Cedar, sandalwood, vetiver", tone: "linear-gradient(160deg,#a98a6d,#4f3a2a)" },
  { slug: "fresh", label: "Fresh", note: "Clean, aquatic and green", tone: "linear-gradient(160deg,#a9bfb9,#48625e)" },
  { slug: "citrus", label: "Citrus", note: "Bergamot, lemon, neroli", tone: "linear-gradient(160deg,#dcc070,#8c6a1f)" },
  { slug: "amber", label: "Amber", note: "Warm resins and vanilla", tone: "linear-gradient(160deg,#d39a5b,#6e3a18)" },
  { slug: "gourmand", label: "Gourmand", note: "Edible, soft and enveloping", tone: "linear-gradient(160deg,#c2a08f,#5d342c)" },
] as const;

/** Cards in the home page offers collage: the first three sit on top, the last two are wider below.
 *  Add a picture named offer-<slug> (jpg, png or webp) to /public/images and it fills its card. Say only what is true of the shop. */
export const OFFERS = [
  { slug: "discounts", title: "Special Offers & Discounts", cta: "Shop now", href: "/shop?list=sale" },
  { slug: "campaigns", title: "Limited-Time Campaigns", cta: "Shop now", href: "/shop" },
  { slug: "bundles", title: "Exclusive Bundles & Gift Sets", cta: "Shop now", href: "/shop" },
  { slug: "delivery", title: "Free Delivery Promotions", cta: "Learn more", href: "/shipping" },
  { slug: "arrivals", title: "New Arrivals", cta: "Shop now", href: "/shop?list=new" },
] as const;

export const COLLECTIONS = [
  { slug: "minimalist", label: "The Minimalist", note: "Quiet, clean scents that sit close to the skin." },
  { slug: "romantic", label: "The Romantic", note: "Soft florals made for slow evenings." },
  { slug: "sophisticate", label: "The Sophisticate", note: "Polished, deep and assured." },
  { slug: "adventurer", label: "The Adventurer", note: "Bright, spirited and made for movement." },
] as const;

/** Every image on the site. Drop a file with the same name into /public/images
 *  (jpg, png, webp or avif) and the thumbnail is replaced automatically. */
export type ImageSpec = { name: string; label: string; ratio: string; prompt: string };

const PRODUCT_STYLE =
  "Luxury e-commerce product photograph, single perfume bottle centered, pure white seamless background, soft diffused studio lighting, gentle natural shadow beneath, razor-sharp focus, high-end fragrance catalogue style, no text overlays, vertical 4:5";

export const IMAGES: Record<string, ImageSpec> = {
  hero: {
    name: "hero",
    label: "Hero portrait",
    ratio: "3 / 4",
    prompt:
      "Editorial beauty portrait of a joyful Black woman with voluminous natural curly hair, smiling softly with eyes closed, holding a minimalist white pump-spray perfume bottle vertically in front of one side of her face, white sleeveless top, clean light-grey studio backdrop, soft natural window light, premium fragrance campaign, shallow depth of field, vertical 3:4, ultra detailed skin, 85mm lens",
  },
  collageLeft: {
    name: "collageLeft",
    label: "Collage - portrait",
    ratio: "4 / 5",
    prompt:
      "Close-up beauty portrait of a Black woman with big natural curly hair covering half her face with a white minimalist pump perfume bottle, serene smile, soft grey studio backdrop, soft daylight, luxury fragrance campaign, vertical 4:5, ultra detailed",
  },
  collageTop: {
    name: "collageTop",
    label: "Collage - laughing",
    ratio: "16 / 10",
    prompt:
      "Candid joyful portrait of a dark-skinned woman laughing with head tilted back, spraying a vintage glass perfume atomizer with a gold bulb, soft muted grey-blue backdrop, cinematic soft light, luxury fragrance campaign, horizontal 16:10",
  },
  collageBottom: {
    name: "collageBottom",
    label: "Collage - bottle on plinth",
    ratio: "16 / 10",
    prompt:
      "Amber glass perfume bottle with a black cap standing on a pale stone plinth, warm taupe studio background, soft side light, long gentle shadows, minimal luxury still life, horizontal 16:10",
  },
  story: {
    name: "story",
    label: "Story banner",
    ratio: "21 / 9",
    prompt:
      "Cinematic wide still life of several elegant perfume bottles on a dark marble surface with drifting golden light, rose petals and amber resin pieces scattered, moody warm tones, luxury fragrance campaign, ultra wide 21:9, no text",
  },
  p1: { name: "p1", label: "Popular 1 - peach", ratio: "4 / 5", prompt: `Rounded square glass perfume bottle filled with peach-coral liquid, gold neck ring and silver round cap, small black label, ${PRODUCT_STYLE}` },
  p2: { name: "p2", label: "Popular 2 - black & gold", ratio: "4 / 5", prompt: `Black ornate Arabic-style perfume bottle with intricate gold pattern and gold cap, beside its matching black-and-gold box, ${PRODUCT_STYLE}` },
  p3: { name: "p3", label: "Popular 3 - blush", ratio: "4 / 5", prompt: `Rectangular pale pink translucent perfume bottle with a gold cap and a minimal gold-framed label, ${PRODUCT_STYLE}` },
  p4: { name: "p4", label: "Popular 4 - matte black", ratio: "4 / 5", prompt: `Matte black rectangular perfume bottle with a silver band and silver cap, matching black box standing behind, ${PRODUCT_STYLE}` },
  n1: { name: "n1", label: "New 1 - rose", ratio: "4 / 5", prompt: `Faceted rose-pink perfume bottle with a gold round cap and a small cream label, ${PRODUCT_STYLE}` },
  n2: { name: "n2", label: "New 2 - amber box", ratio: "4 / 5", prompt: `Tall rectangular dark amber perfume bottle with black cap, beside a black cardboard box with gold lettering, ${PRODUCT_STYLE}` },
  n3: { name: "n3", label: "New 3 - navy", ratio: "4 / 5", prompt: `Deep navy blue glass perfume bottle with a silver cap and a pale label, beside a matching dark-blue box, ${PRODUCT_STYLE}` },
  n4: { name: "n4", label: "New 4 - gold & black", ratio: "4 / 5", prompt: `Black curved-shoulder perfume bottle with an ornate gold crown-shaped cap and gold label, ${PRODUCT_STYLE}` },
};

export type Product = {
  id: string;
  name: string;
  /** Sri Lankan rupees */
  price: number;
  image: string;
  /** Leave a field out rather than guess it: filters and cards only show what is recorded here. */
  brand?: (typeof BRANDS)[number]["slug"];
  volume?: string;
  gender?: (typeof CATEGORIES)[number]["slug"];
  families?: (typeof FAMILIES)[number]["slug"][];
  collections?: (typeof COLLECTIONS)[number]["slug"][];
  description?: string;
  /** price before a current discount; leave out when there is none */
  originalPrice?: number;
  /** units on hand; 0 is out of stock, leave out if not tracked */
  stock?: number;
  /** only when sold in more than one size */
  sizes?: { volume: string; price: number; originalPrice?: number; stock?: number }[];
  concentration?: string;
  notes?: { top?: string[]; heart?: string[]; base?: string[] };
  about?: { intro?: string; character?: string; inspiration?: string; occasions?: string; brand?: string };
  origin?: string;
  sku?: string;
};

export const BEST_SELLERS: Product[] = ([
  { id: "p1", name: "Classic Blush EDT Eau Mist", volume: "100 ml", price: 15000, image: "p1",
    notes: { top: ["Bergamot", "Pear"], heart: ["Rose", "Jasmine"], base: ["White musk", "Cedar"] } },
  { id: "p2", name: "Club De Nuit Intense EDP", volume: "100 ml", price: 15000, image: "p2" },
  { id: "p3", name: "Gucci Bloom Rose EDP", brand: "gucci", volume: "100 ml", price: 15000, image: "p3" },
  { id: "p4", name: "Revolution Noir Intense EDT", price: 15000, image: "p4" },
] satisfies Product[]).map(withSample).concat(sampleProducts("best"));

export const NEW_ARRIVALS: Product[] = ([
  { id: "n1", name: "Rose Atelier EDP", volume: "100 ml", price: 15000, image: "n1" },
  { id: "n2", name: "Amber Studio EDP", volume: "100 ml", price: 15000, image: "n2" },
  { id: "n3", name: "Bleu Nuit Pour Homme EDP", volume: "90 ml", price: 15000, image: "n3", gender: "him" },
  { id: "n4", name: "Classic Gold EDP", volume: "100 ml", price: 15000, image: "n4" },
] satisfies Product[]).map(withSample).concat(sampleProducts("new"));

export const PRODUCTS = [...BEST_SELLERS, ...NEW_ARRIVALS];

/** Genuine customer reviews only. The homepage section appears once there is at least one. */
export type Review = { author: string; rating: 1 | 2 | 3 | 4 | 5; text: string; productId: string };
export const REVIEWS: Review[] = [];
