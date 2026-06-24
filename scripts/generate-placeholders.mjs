/**
 * Generates abstract architectural SVG placeholder imagery for every
 * project and team member. Warm-toned so the grayscale -> colour hover
 * transition is visible. Deterministic per slug (seeded PRNG).
 *
 * Run: node scripts/generate-placeholders.mjs
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUT_PROJECTS = join(process.cwd(), "public/images/projects");
const OUT_TEAM = join(process.cwd(), "public/images/team");
mkdirSync(OUT_PROJECTS, { recursive: true });
mkdirSync(OUT_TEAM, { recursive: true });

function hash(str) {
  let h = 1779033703 ^ str.length;
  for (let i = 0; i < str.length; i++) {
    h = Math.imul(h ^ str.charCodeAt(i), 3432918353);
    h = (h << 13) | (h >>> 19);
  }
  return h >>> 0;
}
function mulberry32(seed) {
  return function () {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Warm architectural palettes: sandstone, terracotta, brass, sage, indigo dusk
const PALETTES = [
  ["#C4A882", "#8C6A3A", "#A65E3F", "#6E7F6B", "#2C3440"],
  ["#B5895A", "#C97B4A", "#8C6A3A", "#4F5D54", "#3A2E28"],
  ["#C9A227", "#A65E3F", "#7B6651", "#54616B", "#2A2622"],
  ["#BF8B5E", "#9C5B33", "#C4A882", "#5C6B5E", "#33302B"],
];

function buildingScape(slug, w, h) {
  const rnd = mulberry32(hash(slug));
  const pal = PALETTES[hash(slug) % PALETTES.length];
  const horizon = h * (0.55 + rnd() * 0.2);
  let shapes = "";

  // dusk sky gradient band
  shapes += `<rect width="${w}" height="${horizon}" fill="url(#sky)"/>`;
  // sun / moon
  const sx = w * (0.15 + rnd() * 0.7);
  const sy = horizon * (0.25 + rnd() * 0.4);
  shapes += `<circle cx="${sx.toFixed(0)}" cy="${sy.toFixed(0)}" r="${(h * 0.07).toFixed(0)}" fill="${pal[0]}" opacity="0.85"/>`;

  // building masses
  const count = 4 + Math.floor(rnd() * 4);
  let x = -w * 0.05;
  for (let i = 0; i < count; i++) {
    const bw = w * (0.12 + rnd() * 0.22);
    const bh = h * (0.18 + rnd() * 0.45);
    const color = pal[1 + Math.floor(rnd() * (pal.length - 1))];
    const y = horizon - bh;
    shapes += `<rect x="${x.toFixed(0)}" y="${y.toFixed(0)}" width="${bw.toFixed(0)}" height="${(bh + h * 0.1).toFixed(0)}" fill="${color}" opacity="${(0.55 + rnd() * 0.35).toFixed(2)}"/>`;
    // cantilever
    if (rnd() > 0.5) {
      const cw = bw * (0.5 + rnd() * 0.6);
      shapes += `<rect x="${(x - cw * 0.3).toFixed(0)}" y="${(y - h * 0.06).toFixed(0)}" width="${cw.toFixed(0)}" height="${(h * 0.06).toFixed(0)}" fill="${pal[0]}" opacity="0.8"/>`;
    }
    // window grid
    const cols = 2 + Math.floor(rnd() * 4);
    const rows = 3 + Math.floor(rnd() * 5);
    for (let c = 0; c < cols; c++) {
      for (let r = 0; r < rows; r++) {
        if (rnd() > 0.45) continue;
        const wx = x + bw * 0.12 + (c * bw * 0.76) / cols;
        const wy = y + bh * 0.08 + (r * bh * 0.8) / rows;
        shapes += `<rect x="${wx.toFixed(0)}" y="${wy.toFixed(0)}" width="${(bw * 0.09).toFixed(0)}" height="${(bh * 0.07).toFixed(0)}" fill="#F0EAE0" opacity="${(0.25 + rnd() * 0.5).toFixed(2)}"/>`;
      }
    }
    x += bw * (0.7 + rnd() * 0.5);
  }

  // ground
  shapes += `<rect y="${horizon}" width="${w}" height="${h - horizon}" fill="#0F0D0B"/>`;
  shapes += `<rect y="${horizon}" width="${w}" height="2" fill="${pal[0]}" opacity="0.9"/>`;

  // drafting lines
  for (let i = 0; i < 7; i++) {
    const ly = horizon + ((h - horizon) * (i + 1)) / 8;
    shapes += `<line x1="0" y1="${ly.toFixed(0)}" x2="${w}" y2="${ly.toFixed(0)}" stroke="${pal[0]}" stroke-width="0.6" opacity="${(0.12 + rnd() * 0.1).toFixed(2)}"/>`;
  }
  for (let i = 0; i < 5; i++) {
    const lx = w * rnd();
    shapes += `<line x1="${lx.toFixed(0)}" y1="0" x2="${lx.toFixed(0)}" y2="${h}" stroke="#F0EAE0" stroke-width="0.4" opacity="0.07"/>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
<defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
<stop offset="0" stop-color="#1A1611"/><stop offset="0.7" stop-color="#2E241B"/><stop offset="1" stop-color="${pal[2]}" stop-opacity="0.55"/>
</linearGradient></defs>
<rect width="${w}" height="${h}" fill="#14110D"/>
${shapes}
</svg>`;
}

function portrait(name, role) {
  const rnd = mulberry32(hash(name));
  const pal = PALETTES[hash(name) % PALETTES.length];
  const w = 800;
  const h = 1000;
  const skin = pal[0];
  const cx = w / 2;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
<rect width="${w}" height="${h}" fill="#171310"/>
<rect width="${w}" height="${h}" fill="${pal[4]}" opacity="0.35"/>
<line x1="0" y1="${(h * 0.78).toFixed(0)}" x2="${w}" y2="${(h * 0.78).toFixed(0)}" stroke="${skin}" stroke-width="1" opacity="0.4"/>
<circle cx="${cx}" cy="${(h * 0.38).toFixed(0)}" r="${(w * 0.17).toFixed(0)}" fill="${skin}" opacity="0.92"/>
<path d="M ${cx - w * 0.26} ${h * 0.85} Q ${cx} ${h * 0.52} ${cx + w * 0.26} ${h * 0.85} L ${cx + w * 0.26} ${h} L ${cx - w * 0.26} ${h} Z" fill="${pal[1 + Math.floor(rnd() * 3)]}" opacity="0.92"/>
<rect x="${(cx - w * 0.02).toFixed(0)}" y="${(h * 0.62).toFixed(0)}" width="${(w * 0.04).toFixed(0)}" height="${(h * 0.1).toFixed(0)}" fill="#F0EAE0" opacity="0.25"/>
<text x="40" y="${h - 36}" font-family="monospace" font-size="22" fill="#F0EAE0" opacity="0.35">${role.toUpperCase()}</text>
</svg>`;
}

const slugs = [
  "the-basalt-residence",
  "meridian-commerce-hub",
  "sadhu-cultural-pavilion",
  "vaastu-loft",
  "threshold-clinic",
  "kopeshwar-adaptive-block",
  "river-edge-estate",
  "the-quiet-library",
];

for (const slug of slugs) {
  writeFileSync(join(OUT_PROJECTS, `${slug}-cover.svg`), buildingScape(`${slug}-cover`, 1600, 1100));
  for (let i = 1; i <= 4; i++) {
    const landscape = i % 2 === 1;
    writeFileSync(
      join(OUT_PROJECTS, `${slug}-${i}.svg`),
      buildingScape(`${slug}-${i}`, landscape ? 1600 : 1100, landscape ? 1000 : 1400),
    );
  }
}

const team = [
  ["sanket-kalange", "Principal Architect"],
  ["meera-joshi", "Associate Director"],
  ["arjun-patwardhan", "Senior Architect"],
  ["devika-rao", "Design Lead, Interiors"],
  ["rohan-kulkarni", "Technical Director"],
  ["ishita-shah", "Architect"],
  ["kabir-menon", "Landscape Lead"],
];
for (const [slug, role] of team) {
  writeFileSync(join(OUT_TEAM, `${slug}.svg`), portrait(slug, role));
}

console.log("Placeholders generated.");
