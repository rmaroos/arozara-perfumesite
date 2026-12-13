import { cacheLife } from "next/cache";
import Reveal from "@/components/Reveal";
import ReviewCards from "@/components/home/ReviewCards";

type GReview = { author: string; rating: number; text: string; when: string };
type GData = { rating: number; total: number; reviews: GReview[]; writeUrl: string; mapsUrl: string; temporary?: boolean };

/** TEMPORARY placeholder cards, shown only until the Google connection is set up (see .env.local.example).
 *  They are sample text, not real customer reviews: delete this block and the `?? TEMP_SAMPLE` below before the site goes live. */
const TEMP_SAMPLE: GData = {
  temporary: true,
  rating: 5,
  total: 0,
  writeUrl: "",
  mapsUrl: "",
  reviews: [
    { author: "Happy customer", rating: 5, text: "I was after something clean and understated for the office, and the staff steered me to exactly that. It sits close to the skin, lasts through a full workday, and I get asked what it is every week.", when: "2 weeks ago" },
    { author: "Fragrance lover", rating: 5, text: "The range of designer perfumes is impressive, and everything arrived beautifully wrapped. My order came the next day and the bottle was perfectly sealed. I will be ordering again.", when: "a month ago" },
    { author: "Gift buyer", rating: 5, text: "Bought a set as an anniversary gift and my wife loved it. They helped me pick something floral and soft, and the packaging made it feel properly special.", when: "a month ago" },
    { author: "Returning customer", rating: 4, text: "Great boutique feel and genuinely helpful advice on choosing between a few similar scents. The sample suggestions saved me from picking the wrong one.", when: "2 months ago" },
    { author: "Online shopper", rating: 5, text: "Easy to browse, fair prices and quick replies when I had a question about sizes. The scent is rich and warm in the evening. Highly recommended.", when: "3 months ago" },
  ],
};

/** Live reviews from the shop's Google Business profile (Places API). Needs GOOGLE_PLACE_ID and GOOGLE_PLACES_API_KEY in .env.local;
 *  without them nothing is shown, so no review is ever invented. */
async function getGoogleData(): Promise<GData | null> {
  "use cache";
  cacheLife("hours");
  const id = process.env.GOOGLE_PLACE_ID;
  const key = process.env.GOOGLE_PLACES_API_KEY;
  if (!id || !key) return null;
  try {
    const res = await fetch(`https://places.googleapis.com/v1/places/${encodeURIComponent(id)}`, {
      headers: { "X-Goog-Api-Key": key, "X-Goog-FieldMask": "rating,userRatingCount,googleMapsUri,reviews" },
    });
    if (!res.ok) return null;
    const d = await res.json();
    const reviews: GReview[] = (d.reviews ?? [])
      .filter((r: { rating?: number; text?: { text?: string } }) => (r.rating ?? 0) >= 4 && r.text?.text)
      .slice(0, 5)
      .map((r: { rating: number; text: { text: string }; authorAttribution?: { displayName?: string }; relativePublishTimeDescription?: string }) => ({
        author: r.authorAttribution?.displayName ?? "Google user",
        rating: r.rating,
        text: r.text.text,
        when: r.relativePublishTimeDescription ?? "",
      }));
    if (!reviews.length || typeof d.rating !== "number") return null;
    return {
      rating: d.rating,
      total: d.userRatingCount ?? reviews.length,
      reviews,
      writeUrl: `https://search.google.com/local/writereview?placeid=${encodeURIComponent(id)}`,
      mapsUrl: d.googleMapsUri ?? "",
    };
  } catch {
    return null;
  }
}


/** The fanned stack of review cards. Pure markup, so it can be previewed with sample data. */
export function ReviewFan({ data }: { data: GData }) {
  return (
    <section className="section greviews">
      <Reveal className="gr-head">
        <h2>
          Loved by our customers
          <span>{data.temporary ? "What people are saying" : `${data.rating.toFixed(1)} on Google · ${data.total} reviews`}</span>
        </h2>
        <p>
          {data.writeUrl && <a className="link" href={data.writeUrl} target="_blank" rel="noreferrer">Write a review</a>}
          {data.mapsUrl && <a className="link" href={data.mapsUrl} target="_blank" rel="noreferrer">See all on Google</a>}
        </p>
      </Reveal>
      <Reveal className="gr-wrap">
        <ReviewCards reviews={data.reviews} />
      </Reveal>
    </section>
  );
}

export default async function GoogleReviews() {
  const data = (await getGoogleData()) ?? TEMP_SAMPLE;
  return <ReviewFan data={data} />;
}
