"use client";
import { useRef, useState, type PointerEvent } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { CloseIcon } from "@/components/Icons";

/** Photos of one product: thumbnails, hover zoom with a mouse, and a full-screen view on click or tap. */
export default function Gallery({ images, name }: { images: string[]; name: string }) {
  const [index, setIndex] = useState(0);
  const [origin, setOrigin] = useState<string | null>(null);
  const [large, setLarge] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const start = useRef<number | null>(null);
  const swiped = useRef(false);
  const src = images[index];

  if (!src) return <div className="gallery-main gallery-none">Photograph coming soon</div>;

  const move = (e: PointerEvent<HTMLButtonElement>) => {
    if (e.pointerType !== "mouse") return;
    const box = e.currentTarget.getBoundingClientRect();
    setOrigin(`${((e.clientX - box.left) / box.width) * 100}% ${((e.clientY - box.top) / box.height) * 100}%`);
  };
  // a sideways flick changes photo; a tap still opens the zoom
  const down = (e: PointerEvent) => {
    start.current = e.pointerType === "touch" ? e.clientX : null;
    swiped.current = false;
  };
  const up = (e: PointerEvent) => {
    if (start.current === null) return;
    const dx = e.clientX - start.current;
    if (Math.abs(dx) < 40 || images.length < 2) return;
    swiped.current = true;
    setIndex((i) => (i + (dx < 0 ? 1 : images.length - 1)) % images.length);
  };
  const alt = (i: number) => (images.length > 1 ? `${name}, photo ${i + 1} of ${images.length}` : name);

  return (
    <div className="pdp-gallery">
      {images.length > 1 && (
        <div className="thumbs">
          {images.map((image, i) => (
            <button key={image} onClick={() => setIndex(i)} aria-current={i === index} aria-label={`Show photo ${i + 1}`}>
              <Image src={image} alt="" fill sizes="80px" />
            </button>
          ))}
        </div>
      )}
      <button className="gallery-main" onClick={() => !swiped.current && dialog.current?.showModal()} onPointerDown={down} onPointerUp={up} onPointerMove={move} onPointerLeave={() => setOrigin(null)} aria-label={`Zoom: ${alt(index)}`}>
        <AnimatePresence initial={false}>
          <motion.span key={src} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.45 }}>
            <Image
              src={src}
              alt={alt(index)}
              fill
              preload={index === 0}
              sizes="(max-width: 760px) 100vw, 55vw"
              style={{ transformOrigin: origin ?? "50% 50%", transform: origin ? "scale(2)" : "none" }}
            />
          </motion.span>
        </AnimatePresence>
      </button>
      <dialog ref={dialog} className="zoom" aria-label={`${name}, enlarged`} onClose={() => setLarge(false)}>
        <button className="icon-btn zoom-close" onClick={() => dialog.current?.close()} aria-label="Close"><CloseIcon /></button>
        <div className="zoom-scroll">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={src} alt={alt(index)} loading="lazy" className={large ? "large" : ""} onClick={() => setLarge((l) => !l)} />
        </div>
      </dialog>
    </div>
  );
}
