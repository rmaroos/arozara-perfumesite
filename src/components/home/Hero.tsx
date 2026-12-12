import Link from "next/link";
import Reveal from "@/components/Reveal";
import SprayStage from "@/components/home/SprayStage";
import Text3DFlip from "@/components/ui/Text3DFlip";
import { findImage } from "@/lib/images";

export default function Hero() {
  const bottle = findImage("hero-bottle");
  return (
    <section className="hero">
      <div className="hero-glow" aria-hidden />
      <Reveal className="hero-content">
        <Text3DFlip as="h1" rotateDirection="top" staggerDuration={0.025}>A More Personal Way to Shop Fragrance.</Text3DFlip>
        <p className="hero-text">Scents from established international houses, gathered in one boutique so you can find the one that feels like you.</p>
        <div className="actions">
          <Link href="/shop" className="btn">Explore Collection</Link>
          <Link href="/brands" className="btn outline">Discover Brands</Link>
        </div>
      </Reveal>
      {bottle && <SprayStage bottle={bottle} />}
    </section>
  );
}
