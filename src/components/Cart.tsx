"use client";
import { createContext, useContext, useState, type ReactNode } from "react";

const Ctx = createContext<{ count: number; add: () => void }>({ count: 0, add: () => {} });

export function CartProvider({ children }: { children: ReactNode }) {
  const [count, setCount] = useState(0);
  return <Ctx.Provider value={{ count, add: () => setCount((c) => c + 1) }}>{children}</Ctx.Provider>;
}

export const useCart = () => useContext(Ctx);

export function CartIcon() {
  const { count } = useCart();
  return (
    <a href="#" className="icon-btn" aria-label={`Cart, ${count} items`}>
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M3 4h2l2.4 11h10.2L20 7H6.2" />
        <circle cx="9" cy="19" r="1.2" />
        <circle cx="17" cy="19" r="1.2" />
      </svg>
      {count > 0 && <b className="badge">{count}</b>}
    </a>
  );
}

export function AddButton({ name }: { name: string }) {
  const { add } = useCart();
  return (
    <button className="add" onClick={add} aria-label={`Add ${name} to cart`}>
      <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
        <path d="M3 4h2l2.4 11h10.2L20 7H6.2" fill="none" stroke="currentColor" strokeWidth="1.6" />
        <circle cx="9" cy="19" r="1.5" />
        <circle cx="17" cy="19" r="1.5" />
      </svg>
    </button>
  );
}
