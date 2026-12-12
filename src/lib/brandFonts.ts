import fs from "node:fs";
import path from "node:path";

/**
 * Licensed brand webfonts. Drop the files into /public/fonts using these names, as .woff2 (preferred) or .otf.
 * A face is only declared once its file exists, so a missing file never causes a 404;
 * the families are referenced by --display / --sans in globals.css.
 */
const FACES = [
  { family: "Canela", weight: 300, style: "normal", files: ["canela-light", "Canela-Light-Trial"] },
  { family: "Canela", weight: 300, style: "italic", files: ["canela-light-italic", "Canela-LightItalic-Trial"] },
  { family: "Canela", weight: 400, style: "normal", files: ["canela-regular", "Canela-Regular-Trial"] },
  { family: "Neue Haas Grotesk Text", weight: 400, style: "normal", files: ["neue-haas-grotesk-text-regular"] }, // may be sold as 55 Roman
  { family: "Neue Haas Grotesk Text", weight: 500, style: "normal", files: ["neue-haas-grotesk-text-medium"] }, // 65 Medium
];

const FORMATS = [
  { ext: "woff2", format: "woff2", type: "font/woff2" },
  { ext: "otf", format: "opentype", type: "font/otf" },
];

export function brandFonts() {
  const found = FACES.flatMap((face) => {
    // earlier names win, so a licensed file replaces a trial one as soon as it is added
    for (const name of face.files) {
      const hit = FORMATS.find((f) => fs.existsSync(path.join(process.cwd(), "public", "fonts", `${name}.${f.ext}`)));
      if (hit) return [{ ...face, ...hit, url: `/fonts/${name}.${hit.ext}` }];
    }
    return [];
  });
  return {
    files: found.map(({ url, type }) => ({ url, type })),
    css: found
      .map((f) => `@font-face{font-family:"${f.family}";src:url("${f.url}") format("${f.format}");font-weight:${f.weight};font-style:${f.style};font-display:swap}`)
      .join(""),
  };
}
