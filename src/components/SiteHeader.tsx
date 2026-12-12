"use client";
import { useState, useSyncExternalStore } from "react";
import Form from "next/form";
import Logo from "@/components/Logo";
import { HeaderActions } from "@/components/Store";
import { SearchIcon } from "@/components/Icons";
import MobileMenu, { type MenuTile } from "@/components/MobileMenu";
import NavLinks from "@/components/NavLinks";

const onScroll = (notify: () => void) => {
  window.addEventListener("scroll", notify, { passive: true });
  return () => window.removeEventListener("scroll", notify);
};

export default function SiteHeader({ tiles }: { tiles: MenuTile[] }) {
  // clear at the top of the page, so it merges with whatever is under it; solid once scrolled or opened
  const scrolled = useSyncExternalStore(onScroll, () => window.scrollY > 8, () => false);
  const [panel, setPanel] = useState<"search" | null>(null);
  const toggle = (next: "search") => setPanel((p) => (p === next ? null : next));

  return (
    <header className={`header${scrolled || panel ? " solid" : ""}`} onKeyDown={(e) => e.key === "Escape" && setPanel(null)}>
      <div className="header-bar">
        <div className="header-start">
          <MobileMenu tiles={tiles} />
          <Logo />
        </div>
        <nav className="nav" aria-label="Primary"><NavLinks onClick={() => setPanel(null)} /></nav>
        <div className="tools">
          <button className="icon-btn" onClick={() => toggle("search")} aria-expanded={panel === "search"} aria-label="Search">
            <SearchIcon />
          </button>
          <HeaderActions />
        </div>
      </div>
      {panel === "search" && (
        <Form action="/shop" className="search-panel" onSubmit={() => setPanel(null)}>
          <input type="search" name="q" placeholder="Search fragrances" aria-label="Search fragrances" autoFocus required />
          <button type="submit" className="link">Search</button>
        </Form>
      )}
    </header>
  );
}
