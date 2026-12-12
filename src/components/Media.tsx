import Image from "next/image";
import { IMAGES } from "@/lib/site";
import { findImage } from "@/lib/images";

type Props = {
  id: keyof typeof IMAGES | string;
  alt: string;
  sizes?: string;
  priority?: boolean;
  contain?: boolean;
  className?: string;
  /** fill the parent instead of using the spec's aspect ratio */
  fillParent?: boolean;
  /** CSS object-position, to art-direct the crop */
  position?: string;
};

/** Renders the real image if it exists in /public/images, otherwise a thumbnail placeholder. */
export default function Media({ id, alt, sizes, priority, contain, className = "", fillParent, position }: Props) {
  const spec = IMAGES[id];
  const src = findImage(id);
  const style = fillParent ? undefined : { aspectRatio: spec?.ratio };

  return (
    <div className={`media ${className}`} style={style}>
      {src ? (
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes ?? "(max-width: 768px) 100vw, 50vw"}
          preload={priority}
          style={{ objectFit: contain ? "contain" : "cover", objectPosition: position }}
        />
      ) : (
        <div className="thumb" role="img" aria-label={`${alt} (placeholder)`}>
          <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1">
            <rect x="3" y="4" width="18" height="16" rx="1" />
            <circle cx="9" cy="10" r="1.6" />
            <path d="m4 18 5-5 4 4 3-3 4 4" />
          </svg>
          <span>{spec?.label ?? id}</span>
          <small>/public/images/{id}.jpg</small>
        </div>
      )}
    </div>
  );
}
