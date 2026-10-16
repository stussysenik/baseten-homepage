/**
 * Generates the placeholder assets the clone needs so the layout renders
 * without shipping any third-party (Baseten / DatoCMS / licensed) media:
 *
 *   public/ascii-three.svg      – 9-glyph atlas used by the hero ASCII shader
 *   public/animations/…         – minimal Lottie placeholders (same paths
 *                                 the reference site loads)
 *   public/logos/…              – text wordmarks for the marquee
 *
 * Run: node scripts/gen-placeholders.mjs
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const pub = (p) => join(root, "public", p);

const GLYPHS = [" ", ".", ":", "-", "=", "+", "*", "#", "@"];

function asciiAtlas() {
  const size = 100;
  const cells = GLYPHS.map((g, i) => {
    const x = i * size;
    if (g === " ") return "";
    const glyph = g.replace("&", "&amp;").replace("<", "&lt;");
    return `<text x="${x + size / 2}" y="72" font-family="monospace" font-size="72" fill="#FFFFFF" text-anchor="middle">${glyph}</text>`;
  }).join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size * GLYPHS.length}" height="${size}"><rect width="100%" height="100%" fill="transparent"/>${cells}</svg>`;
}

function lottie(name, color) {
  return JSON.stringify({
    v: "5.7.4",
    fr: 30,
    ip: 0,
    op: 90,
    w: 400,
    h: 400,
    nm: name,
    ddd: 0,
    assets: [],
    layers: [
      {
        ty: 4,
        nm: `${name}-placeholder`,
        sr: 1,
        ks: {
          o: { a: 1, k: [{ t: 0, s: [20] }, { t: 45, s: [100] }, { t: 90, s: [20] }] },
          r: { a: 0, k: 45 },
          p: { a: 1, k: [{ t: 0, s: [200, 200, 0] }, { t: 45, s: [200, 180, 0] }, { t: 90, s: [200, 200, 0] }] },
          a: { a: 0, k: [0, 0, 0] },
          s: { a: 1, k: [{ t: 0, s: [70, 70, 100] }, { t: 45, s: [100, 100, 100] }, { t: 90, s: [70, 70, 100] }] },
        },
        shapes: [
          {
            ty: "gr",
            it: [
              { ty: "rc", d: 1, s: { a: 0, k: [160, 160] }, p: { a: 0, k: [0, 0] }, r: { a: 0, k: 24 } },
              { ty: "fl", c: { a: 0, k: color }, o: { a: 0, k: 100 } },
              { ty: "tr", p: { a: 0, k: [0, 0] }, a: { a: 0, k: [0, 0] }, s: { a: 0, k: [100, 100] }, r: { a: 0, k: 0 }, o: { a: 0, k: 100 } },
            ],
          },
        ],
        ip: 0,
        op: 90,
        st: 0,
      },
    ],
  });
}

const LOTTIES = [
  ["home/homepage-hero.json", [0.098, 0.906, 0.431, 1]],
  ["home/product/dedicated-deployment.json", [0.098, 0.906, 0.431, 1]],
  ["home/product/train-tune.json", [0.078, 0.725, 0.345, 1]],
  ["home/product/model-labs.json", [1, 0.663, 0.992, 1]],
  ["home/platform/platform-01.json", [0.098, 0.906, 0.431, 1]],
  ["home/platform/platform-02.json", [0.078, 0.725, 0.345, 1]],
  ["home/platform/platform-03.json", [1, 0.663, 0.992, 1]],
  ["home/platform/embeddedeng2.json", [0.098, 0.906, 0.431, 1]],
  ["home/deployments/deploy_anywhere_full.json", [0.098, 0.906, 0.431, 1]],
];

for (const [path, color] of LOTTIES) {
  const file = pub(`animations/${path}`);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, lottie(path, color));
}

writeFileSync(pub("ascii-three.svg"), asciiAtlas());

const MARQUEE = [
  "Abridge", "Canva", "Cursor", "Datadog", "Decagon", "DoorDash", "Harvey",
  "HubSpot", "Lovable", "Notion", "OpenEvidence", "Parallel", "Ramp",
  "Scale", "Vercel", "Wayfair",
];
mkdirSync(pub("logos"), { recursive: true });
for (const name of MARQUEE) {
  writeFileSync(
    pub(`logos/${name.toLowerCase()}.svg`),
    `<svg xmlns="http://www.w3.org/2000/svg" width="199" height="50"><text x="99.5" y="34" font-family="Helvetica, Arial, sans-serif" font-size="22" font-weight="600" fill="#0E0E0E" text-anchor="middle">${name}</text></svg>`
  );
}

console.log(`placeholders written: ${LOTTIES.length} lotties, ${MARQUEE.length} logos, 1 atlas`);
