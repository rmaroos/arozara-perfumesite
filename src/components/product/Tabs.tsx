"use client";
import { useId, useState, type KeyboardEvent, type ReactNode } from "react";

/** Switchable panels. Arrow keys move between tabs. */
export default function Tabs({ tabs }: { tabs: { label: string; content: ReactNode }[] }) {
  const [active, setActive] = useState(0);
  const id = useId();

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const step = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? tabs.length - 1 : 0;
    if (!step) return;
    e.preventDefault();
    const next = (active + step) % tabs.length;
    setActive(next);
    (e.currentTarget.children[next] as HTMLElement).focus();
  };

  return (
    <div className="tabs">
      <div role="tablist" aria-label="Product details" onKeyDown={onKeyDown}>
        {tabs.map((t, i) => (
          <button key={t.label} role="tab" id={`${id}-tab-${i}`} aria-controls={`${id}-panel-${i}`} aria-selected={i === active} tabIndex={i === active ? 0 : -1} onClick={() => setActive(i)}>
            {t.label}
          </button>
        ))}
      </div>
      {tabs.map((t, i) => (
        <div key={t.label} role="tabpanel" id={`${id}-panel-${i}`} aria-labelledby={`${id}-tab-${i}`} hidden={i !== active}>
          {t.content}
        </div>
      ))}
    </div>
  );
}
