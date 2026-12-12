import Media from "@/components/Media";
import Reveal from "@/components/Reveal";
import { SectionHead } from "@/components/home/Section";
import { SOCIAL } from "@/lib/site";

const GALLERY = [
  { id: "collageLeft", alt: "Portrait with a white perfume bottle", position: "50% 25%" },
  { id: "p3", alt: "Pink faceted perfume bottle beside its box", position: "50% 60%" },
  { id: "story", alt: "Amber bottles on dark marble", position: "70% 50%" },
  { id: "n3", alt: "Black and gold perfume bottle beside its box", position: "50% 60%" },
  { id: "collageTop", alt: "Portrait with a white perfume bottle", position: "50% 25%" },
];

export default function Instagram() {
  const url = SOCIAL.find((s) => s.label === "Instagram")?.href;
  return (
    <section className="instagram">
      <SectionHead eyebrow="Instagram" title="From the boutique" />
      <Reveal className="gallery">
        {GALLERY.map((g) => (
          <div key={g.id}>
            <Media id={g.id} alt={g.alt} position={g.position} fillParent sizes="(max-width: 760px) 50vw, 20vw" />
          </div>
        ))}
      </Reveal>
      {url && <p className="section-more"><a href={url} className="link" target="_blank" rel="noreferrer">Follow us on Instagram</a></p>}
    </section>
  );
}
