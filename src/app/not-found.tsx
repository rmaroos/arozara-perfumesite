import Link from "next/link";

/** Replaces Next's default 404, which hard-codes a system font. */
export default function NotFound() {
  return (
    <main className="not-found">
      <h1>Page not found</h1>
      <p>The page you are looking for does not exist.</p>
      <Link href="/">Return home</Link>
    </main>
  );
}
