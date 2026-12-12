"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useOptimistic, useState, useTransition } from "react";

export type Field = { key: string; label: string; all: string; value: string; options: { value: string; label: string }[] };

/** One row of dropdowns. Each choice is written to the URL, so a filtered view can be shared or revisited. */
export default function FilterBar({ fields, search }: { fields: Field[]; search: string }) {
  const router = useRouter();
  const [open, setOpen] = useState(false); // phones only; wider screens always show the row
  const [, startTransition] = useTransition();
  const [chosen, choose] = useOptimistic(
    Object.fromEntries(fields.map((f) => [f.key, f.value])),
    (now, change: Record<string, string>) => ({ ...now, ...change }),
  );

  function change(key: string, value: string) {
    const next = new URLSearchParams(Object.entries({ q: search, ...chosen, [key]: value }).filter(([, v]) => v));
    startTransition(() => {
      choose({ [key]: value });
      router.push(next.size ? `/shop?${next}` : "/shop", { scroll: false });
    });
  }

  const count = fields.filter((f) => f.key !== "sort" && chosen[f.key]).length;
  const filtered = !!search || count > 0;

  return (
    <div className={`flt${open ? " open" : ""}`} role="group" aria-label="Filter and sort">
      <button type="button" className="flt-toggle" onClick={() => setOpen(!open)} aria-expanded={open}>
        Filter and sort{count > 0 && ` (${count})`}
        <span aria-hidden>{open ? "−" : "+"}</span>
      </button>
      {fields.map((f) => (
        <label key={f.key} className={`flt-field${f.key === "sort" ? " flt-sort" : ""}${f.key !== "sort" && chosen[f.key] ? " on" : ""}`}>
          <span>{f.label}</span>
          <select value={chosen[f.key]} onChange={(e) => change(f.key, e.target.value)}>
            <option value="">{f.all}</option>
            {f.options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
          </select>
        </label>
      ))}
      {filtered && <Link href="/shop" scroll={false} className="link">Clear all</Link>}
    </div>
  );
}
