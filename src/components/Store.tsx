"use client";
import { createContext, useCallback, useContext, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { PRODUCTS } from "@/lib/site";
import { formatPrice } from "@/lib/shop";
import Price from "@/components/Price";
import { defaultVariant, variantsOf } from "@/lib/product";
import { BagIcon, CloseIcon, HeartIcon } from "@/components/Icons";

/* Bag and wishlist, kept in localStorage so they survive reloads. */
type State = { bag: Record<string, number>; wishlist: string[] };
export type View = "bag" | "wishlist";
const KEY = "arozara-store";
const EMPTY: State = { bag: {}, wishlist: [] };
let cache: State | null = null;
const listeners = new Set<() => void>();

function read(): State {
  if (cache) return cache;
  try {
    cache = { ...EMPTY, ...JSON.parse(localStorage.getItem(KEY) ?? "{}") } as State;
  } catch {
    cache = EMPTY;
  }
  return cache;
}

function write(next: State) {
  cache = next;
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    // storage blocked: the bag still works for this visit
  }
  listeners.forEach((l) => l());
}

function subscribe(listener: () => void) {
  const onStorage = (e: StorageEvent) => {
    if (e.key !== KEY) return;
    cache = null;
    listener();
  };
  listeners.add(listener);
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

/* The bag is keyed by bottle size (see variantsOf). */
const VARIANTS = PRODUCTS.flatMap((product) => variantsOf(product).map((variant) => ({ product, variant })));

function setQty(key: string, qty: number) {
  const stock = VARIANTS.find((v) => v.variant.key === key)?.variant.stock;
  const next = Math.min(qty, stock ?? Infinity);
  const bag = { ...read().bag, [key]: next };
  if (next < 1) delete bag[key];
  write({ ...read(), bag });
}

const add = (key: string, qty = 1) => setQty(key, (read().bag[key] ?? 0) + qty);

function toggleWish(id: string) {
  const { wishlist } = read();
  write({ ...read(), wishlist: wishlist.includes(id) ? wishlist.filter((w) => w !== id) : [...wishlist, id] });
}

const noop = () => () => {};

/** The bag as products. `ready` is false during server rendering, when localStorage cannot be read. */
export function useStore() {
  const { bag, wishlist } = useSyncExternalStore(subscribe, read, () => EMPTY);
  const ready = useSyncExternalStore(noop, () => true, () => false);
  const lines = VARIANTS.filter((v) => bag[v.variant.key]).map((v) => ({ ...v, key: v.variant.key, qty: bag[v.variant.key] }));
  return {
    ready,
    bag,
    lines,
    saved: PRODUCTS.filter((p) => wishlist.includes(p.id)),
    count: lines.reduce((n, l) => n + l.qty, 0),
    subtotal: lines.reduce((sum, l) => sum + l.qty * l.variant.price, 0),
  };
}

type Ctx = { open: (view: View) => void; images: Record<string, string | null> };
const StoreCtx = createContext<Ctx>({ open: () => {}, images: {} });

/** Product id to photo URL. */
export const useImages = () => useContext(StoreCtx).images;

/** The bag or wishlist rows, shared by the drawer and the full pages. */
export function ItemList({ view, onNavigate }: { view: View; onNavigate?: () => void }) {
  const { images } = useContext(StoreCtx);
  const { ready, bag, lines, saved } = useStore();
  const rows = view === "bag"
    ? lines
    : saved.map((product) => ({ product, variant: defaultVariant(product), key: product.id, qty: 0 }));

  if (!ready) return null;
  if (rows.length === 0) {
    return (
      <div className="drawer-empty">
        <p>{view === "bag" ? "Your bag is empty." : "Nothing saved yet."}</p>
        <Link href="/shop" className="link" onClick={onNavigate}>Explore the collection</Link>
      </div>
    );
  }
  return (
    <ul className="items">
      {rows.map(({ product: p, variant: v, key, qty }) => (
        <li key={key}>
          <div className="item-img">{images[p.id] && <Image src={images[p.id]!} alt="" fill sizes="80px" />}</div>
          <div>
            <h3><Link href={`/product/${p.id}`} onClick={onNavigate}>{p.name}</Link></h3>
            <p>{v.volume && `${v.volume} · `}<Price price={v.price} originalPrice={v.originalPrice} /></p>
            {view === "bag" ? (
              <div className="qty">
                <button onClick={() => setQty(key, qty - 1)} aria-label={`Remove one ${p.name}`}>−</button>
                <span>{qty}</span>
                <button onClick={() => add(key)} disabled={v.stock !== undefined && qty >= v.stock} aria-label={`Add one ${p.name}`}>+</button>
              </div>
            ) : (
              <div className="item-actions">
                <button className="link" onClick={() => add(v.key)} disabled={v.stock === 0}>
                  {v.stock === 0 ? "Out of stock" : `Add to bag${bag[v.key] ? ` (${bag[v.key]})` : ""}`}
                </button>
                <button className="link quiet" onClick={() => toggleWish(p.id)}>Remove</button>
              </div>
            )}
          </div>
        </li>
      ))}
    </ul>
  );
}

export function StoreProvider({ images, children }: { images: Record<string, string | null>; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [view, setView] = useState<View>("bag");
  const { count, subtotal, saved } = useStore();

  const open = useCallback((next: View) => {
    setView(next);
    ref.current?.showModal();
  }, []);
  const close = () => ref.current?.close();

  return (
    <StoreCtx.Provider value={{ open, images }}>
      {children}
      <dialog ref={ref} className="drawer" aria-label={view === "bag" ? "Shopping bag" : "Wishlist"} onClick={(e) => e.target === e.currentTarget && close()}>
        <div className="drawer-inner">
          <header>
            <h2>{view === "bag" ? "Your Bag" : "Wishlist"}</h2>
            <button className="icon-btn" onClick={close} aria-label="Close"><CloseIcon /></button>
          </header>
          <ItemList view={view} onNavigate={close} />
          <footer>
            {view === "bag" && count > 0 && (
              <>
                <p><span>Subtotal</span><span>{formatPrice(subtotal)}</span></p>
                <Link href="/checkout" className="btn" onClick={close}>Checkout</Link>
              </>
            )}
            {(view === "bag" ? count : saved.length) > 0 && (
              <Link href={`/${view}`} className="link" onClick={close}>{view === "bag" ? "View bag" : "View wishlist"}</Link>
            )}
          </footer>
        </div>
      </dialog>
    </StoreCtx.Provider>
  );
}

export function HeaderActions() {
  const { open } = useContext(StoreCtx);
  const { count, saved } = useStore();
  return (
    <>
      <button className="icon-btn" onClick={() => open("wishlist")} aria-label={`Wishlist, ${saved.length} saved`}>
        <HeartIcon />
        {saved.length > 0 && <b className="badge">{saved.length}</b>}
      </button>
      <button className="icon-btn" onClick={() => open("bag")} aria-label={`Bag, ${count} items`}>
        <BagIcon />
        {count > 0 && <b className="badge">{count}</b>}
      </button>
    </>
  );
}

/** Wishlist and bag buttons inside the mobile menu. */
export function MenuShortcuts() {
  const { open } = useContext(StoreCtx);
  const { count, saved } = useStore();
  return (
    <div className="menu-shortcuts">
      <button data-close onClick={() => open("wishlist")}><HeartIcon /> Wishlist ({saved.length})</button>
      <button data-close onClick={() => open("bag")}><BagIcon /> Bag ({count})</button>
    </div>
  );
}

export function WishButton({ id, name }: { id: string; name: string }) {
  const saved = useStore().saved.some((p) => p.id === id);
  return (
    <button className="wish" onClick={() => toggleWish(id)} aria-pressed={saved} aria-label={`Save ${name} to wishlist`}>
      <HeartIcon filled={saved} />
    </button>
  );
}

export function AddButton({ id, name, qty = 1, soldOut = false, className = "quick-add" }: { id: string; name: string; qty?: number; soldOut?: boolean; className?: string }) {
  const [added, setAdded] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const { bag } = useStore();
  const stock = VARIANTS.find((v) => v.variant.key === id)?.variant.stock;
  // everything in stock is already in the bag, so another press would do nothing
  const full = !soldOut && stock !== undefined && (bag[id] ?? 0) >= stock;
  return (
    <button
      className={className}
      data-added={added || full}
      disabled={soldOut || full}
      aria-label={soldOut ? `${name} is out of stock` : full ? `All available ${name} is in your bag` : `Add ${name} to bag`}
      onClick={() => {
        add(id, qty);
        setAdded(true);
        clearTimeout(timer.current);
        timer.current = setTimeout(() => setAdded(false), 1600);
      }}
    >
      <span aria-live="polite">{soldOut ? "Out of stock" : full ? "All in your bag" : added ? "Added to bag" : "Add to bag"}</span>
    </button>
  );
}
