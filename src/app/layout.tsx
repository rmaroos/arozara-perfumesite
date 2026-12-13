import type { Metadata } from "next";
import { preload } from "react-dom";
import { brandFonts } from "@/lib/brandFonts";
import { findImage } from "@/lib/images";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { StoreProvider } from "@/components/Store";
import ScrollEffects from "@/components/ScrollEffects";
import { BRAND, CATEGORIES, PRODUCTS } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: `${BRAND} - Perfume Boutique in Sri Lanka`, template: `%s - ${BRAND}` },
  description: "Designer and luxury fragrances from established international brands, curated in one boutique in Sri Lanka. Prices in rupees.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const fonts = brandFonts();
  fonts.files.forEach(({ url, type }) => preload(url, { as: "font", type, crossOrigin: "anonymous" }));
  const images = Object.fromEntries(PRODUCTS.map((p) => [p.id, findImage(p.image)]));

  const tiles = CATEGORIES.map((c) => ({ label: c.label, href: `/shop?category=${c.slug}`, src: findImage(c.image), position: c.position }));

  return (
    <html lang="en-LK" data-scroll-behavior="smooth">
      <body>
        {fonts.css && <style href="brand-fonts" precedence="default">{fonts.css}</style>}
        <StoreProvider images={images}>
          <SiteHeader tiles={tiles} />
          {children}
          <SiteFooter />
          <ScrollEffects />
        </StoreProvider>
      </body>
    </html>
  );
}
