"use client";
import Link from "next/link";
import { Suspense } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { NAV } from "@/lib/site";

type Props = { onClick: () => void };

const links = ({ onClick }: Props, current?: string) =>
  NAV.map((n) => (
    <Link key={n.label} href={n.href} onClick={onClick} aria-current={n.href === current ? "page" : undefined}>{n.label}</Link>
  ));

/** The nav entry for the section on screen. */
function Current(props: Props) {
  const path = usePathname();
  const query = useSearchParams();
  const category = query.get("category");
  let current = path;
  if (path === "/shop") current = category ? `/shop?category=${category}` : query.get("list") === "new" ? "/shop?list=new" : "/shop";
  if (path.startsWith("/product/")) current = "/shop";
  return links(props, current);
}

export default function NavLinks(props: Props) {
  return (
    <Suspense fallback={links(props)}>
      <Current {...props} />
    </Suspense>
  );
}
