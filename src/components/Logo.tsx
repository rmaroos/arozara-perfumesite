import Link from "next/link";
import { BRAND } from "@/lib/site";

/** Arozara wordmark, cropped to the lettering. `invert` gives a white version for dark backgrounds. */
export default function Logo({ invert = false }: { invert?: boolean }) {
  return (
    <Link href="/" className={`logo-img${invert ? " invert" : ""}`} aria-label={`${BRAND} home`}>
      <span className="logo-crop">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/Arozara Logo.png" alt={BRAND} width={2172} height={724} />
      </span>
    </Link>
  );
}
