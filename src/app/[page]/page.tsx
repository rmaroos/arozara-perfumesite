import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { INFO_PAGES } from "@/lib/pages";
import { SHOP } from "@/lib/shop";

export function generateStaticParams() {
  return INFO_PAGES.map((p) => ({ page: p.slug }));
}

async function find(params: PageProps<"/[page]">["params"]) {
  const { page } = await params;
  return INFO_PAGES.find((p) => p.slug === page);
}

export async function generateMetadata({ params }: PageProps<"/[page]">): Promise<Metadata> {
  const info = await find(params);
  return info ? { title: info.title, description: info.intro } : {};
}

function ContactDetails() {
  const rows = [
    ["WhatsApp", SHOP.whatsapp && `+${SHOP.whatsapp}`, `https://wa.me/${SHOP.whatsapp}`],
    ["Phone", SHOP.phone, `tel:${SHOP.phone.replace(/\s/g, "")}`],
    ["Email", SHOP.email, `mailto:${SHOP.email}`],
    ["Address", SHOP.address, ""],
    ["Hours", SHOP.hours, ""],
  ].filter(([, value]) => value);

  if (rows.length === 0) return <p>Our contact details will be published here shortly.</p>;
  return (
    <dl>
      {rows.map(([label, value, href]) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>{href ? <a href={href}>{value}</a> : value}</dd>
        </div>
      ))}
    </dl>
  );
}

export default function InfoPage({ params }: PageProps<"/[page]">) {
  return (
    <Suspense fallback={<main className="page-loading" aria-busy="true" />}>
      <InfoView params={params} />
    </Suspense>
  );
}

async function InfoView({ params }: Pick<PageProps<"/[page]">, "params">) {
  const info = await find(params);
  if (!info) notFound();
  return (
    <main className="doc">
      <h1>{info.title}</h1>
      <p className="doc-intro">{info.intro}</p>
      {info.slug === "contact" && <ContactDetails />}
      {info.sections.map((s) => (
        <section key={s.heading}>
          <h2>{s.heading}</h2>
          <p>{s.text}</p>
        </section>
      ))}
      <Link href="/shop" className="link">Continue shopping</Link>
    </main>
  );
}
