import { mkdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";
import { projects } from "../src/lib/projects.ts";
import { DOODLES } from "../src/lib/doodle-strokes.ts";
import { fonts, outline } from "./social-card.mjs";

const root = fileURLToPath(new URL("../", import.meta.url));
const output = path.join(root, "public/portfolio-previews");
const type = fonts(root);
const colors = {
  ink: "#1c1a2e", "paper-hi": "#fffcf4", sun: "#ffd23f", bubble: "#ff9ecb",
  mint: "#4fd6a0", sky: "#7aa2ff", tomato: "#ff5b3a", lilac: "#bfa6ff",
};

function ink(value) {
  return value.replace(/var\(--([\w-]+)\)/g, (_, color) => colors[color]);
}

function lettering(font, text, size, x, y, maxWidth = 670) {
  const natural = outline(font, text, size, 0, 0);
  const fitted = Math.min(1, maxWidth / natural.width);
  return `<path d="${natural.d}" transform="translate(${x} ${y}) scale(${fitted})" fill="${colors.ink}"/>`;
}

await mkdir(output, { recursive: true });
for (const project of [...projects, {
  slug: "resume", name: "Jurgen Leka", eyebrow: "Full Stack JavaScript Developer",
  doodle: "resume", color: "sky",
}]) {
  const strokes = DOODLES[project.doodle].map(({ d, fill, stroke, w }) =>
    `<path d="${d}" fill="${ink(fill ?? "none")}" stroke="${ink(stroke ?? "var(--ink)")}" stroke-width="${w ?? 3.5}"/>`
  ).join("");
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
    <defs><pattern id="dots" width="26" height="26" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.5" fill="#d8d0c2"/></pattern></defs>
    <rect width="1200" height="630" fill="#f7f1e3"/><rect width="1200" height="630" fill="url(#dots)"/>
    ${lettering(type.bold, "Jurgen Leka", 34, 68, 93)}
    ${lettering(type.display, project.name, 112, 64, 322)}
    ${lettering(type.hand, project.eyebrow, 47, 68, 409)}
    ${lettering(type.bold, "jurgenleka.com", 28, 68, 563)}
    <g transform="translate(801 159) rotate(4 146 146)">
      <rect x="8" y="9" width="293" height="293" rx="19" fill="${colors.ink}"/>
      <rect width="293" height="293" rx="19" fill="${colors[project.color]}" stroke="${colors.ink}" stroke-width="5"/>
      <path d="M88 -10 L204 -16 L208 13 L91 20Z" fill="#ead8ad" stroke="#a39677"/>
      <g transform="translate(44 48) scale(1.7)" stroke-linecap="round" stroke-linejoin="round">${strokes}</g>
    </g>
  </svg>`;
  await sharp(Buffer.from(svg)).png().toFile(path.join(output, project.slug + ".png"));
}
