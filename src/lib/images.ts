import fs from "node:fs";
import path from "node:path";

const EXTS = ["svg", "jpg", "jpeg", "png", "webp", "avif"];

/** Public URL of /public/images/<dir>/<name>.<ext>, matched case-insensitively, or null. */
export function findImage(name: string, dir = "") {
  const root = path.join(process.cwd(), "public", "images", dir);
  if (!fs.existsSync(root)) return null;
  const files = fs.readdirSync(root);
  for (const ext of EXTS) {
    const hit = files.find((f) => f.toLowerCase() === `${name.toLowerCase()}.${ext}`);
    if (hit) return ["/images", dir, hit].filter(Boolean).join("/");
  }
  return null;
}
