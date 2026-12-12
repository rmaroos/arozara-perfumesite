import { findImage } from "@/lib/images";

/** Shows the real logo from /public/images/brands/<slug>.(svg|png|webp|jpg); falls back to a typeset name. */
export default function BrandLogo({ name, slug }: { name: string; slug: string }) {
  const src = findImage(slug, "brands");
  if (!src) return <span className="brand-name">{name}</span>;
  // eslint-disable-next-line @next/next/no-img-element
  return <img className={`brand-logo logo-${slug}`} src={src} alt={name} height={28} />;
}
