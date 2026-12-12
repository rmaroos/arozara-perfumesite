"use client";
import { useRef, type CSSProperties, type MouseEvent } from "react";
import Form from "next/form";
import Image from "next/image";
import Link from "next/link";
import Logo from "@/components/Logo";
import { MenuShortcuts } from "@/components/Store";
import { CloseIcon, MenuIcon, SearchIcon } from "@/components/Icons";

export type MenuTile = { label: string; href: string; src: string | null; position: string };

const LINKS = [
  ["Shop All", "/shop"],
  ["New Arrivals", "/shop?list=new"],
  ["Best Sellers", "/shop?list=best"],
  ["Brands", "/brands"],
];
const HELP = [["About", "/about"], ["Contact", "/contact"], ["FAQs", "/faqs"], ["Delivery", "/shipping"], ["Returns", "/returns"]];

/** Stagger position for the entrance animation. */
const at = (i: number) => ({ "--i": i }) as CSSProperties;

/** Full-screen menu for phones and tablets. A modal dialog, so focus stays inside and Escape closes it. */
export default function MobileMenu({ tiles }: { tiles: MenuTile[] }) {
  const ref = useRef<HTMLDialogElement>(null);
  const close = () => ref.current?.close();
  // any link or shortcut inside closes the menu
  const onClick = (e: MouseEvent) => (e.target as HTMLElement).closest("a, [data-close]") && close();

  return (
    <>
      <button className="icon-btn menu-btn" onClick={() => ref.current?.showModal()} aria-label="Menu" aria-haspopup="dialog">
        <MenuIcon />
      </button>
      <dialog ref={ref} className="menu" aria-label="Menu" onClick={onClick}>
        <div className="menu-inner">
          <header>
            <Logo />
            <button className="icon-btn" data-close aria-label="Close menu"><CloseIcon /></button>
          </header>

          <Form action="/shop" className="menu-search" onSubmit={close} style={at(0)}>
            <SearchIcon />
            <input type="search" name="q" placeholder="Search fragrances" aria-label="Search fragrances" enterKeyHint="search" required />
          </Form>

          <ul className="menu-tiles" style={at(1)}>
            {tiles.map((t) => (
              <li key={t.label}>
                <Link href={t.href}>
                  <span>{t.src && <Image src={t.src} alt="" fill sizes="30vw" style={{ objectPosition: t.position }} />}</span>
                  {t.label}
                </Link>
              </li>
            ))}
          </ul>

          <nav aria-label="Menu" className="menu-links">
            {LINKS.map(([label, href], i) => (
              <Link key={href} href={href} style={at(i + 2)}>
                {label}
                <span aria-hidden>→</span>
              </Link>
            ))}
          </nav>

          <div className="menu-foot" style={at(6)}>
            <MenuShortcuts />
            <p>{HELP.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}</p>
          </div>
        </div>
      </dialog>
    </>
  );
}
