import type { MetadataRoute } from "next";

/** Keep private, per-visitor pages out of search results. */
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/", disallow: ["/bag", "/checkout", "/wishlist"] } };
}
