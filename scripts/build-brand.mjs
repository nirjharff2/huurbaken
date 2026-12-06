// Generates every Huurbaken brand asset in public/ (logo, favicons, app icons, social cards).
// Usage: node scripts/build-brand.mjs
// Deterministic: same inputs -> same bytes. Text is outlined from the static @fontsource files,
// so no output depends on an installed font.
import { mkdir, readFile, stat, writeFile } from 'node:fs/promises';
import { dirname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import opentype from 'opentype.js';
import pngToIco from 'png-to-ico';
import sharp from 'sharp';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const PUBLIC = join(ROOT, 'public');

const NAVY = '#1B3C53';
const NAVY_200 = '#D3DEE6';
const CREAM = '#F9F3EF';
const AMBER = '#F2A33A';

/* ------------------------------------------------------------------ fonts */

async function loadFont(pkg, file) {
  const buf = await readFile(join(ROOT, 'node_modules/@fontsource', pkg, 'files', file));
  return opentype.parse(buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength));
}

const fraunces600 = await loadFont('fraunces', 'fraunces-latin-600-normal.woff');
const figtree500 = await loadFont('figtree', 'figtree-latin-500-normal.woff');

const r2 = (n) => Math.round(n * 100) / 100;

/**
 * Lays out one line of text as outline path data.
 * (x, y) is the pen origin on the baseline; tracking is in em.
 * Returns the path data plus the ink bounding box and advance width.
 */
function outline(font, text, size, { x = 0, y = 0, tracking = 0 } = {}) {
  const scale = size / font.unitsPerEm;
  const glyphs = font.stringToGlyphs(text);
  const parts = [];
  const box = { x1: Infinity, y1: Infinity, x2: -Infinity, y2: -Infinity };
  let pen = x;
  glyphs.forEach((glyph, i) => {
    if (glyph.index === 0) throw new Error(`Missing glyph in "${text}" (${font.names.fontFamily.en})`);
    const path = glyph.getPath(pen, y, size);
    if (path.commands.length > 0) {
      parts.push(path.toPathData(2));
      const b = path.getBoundingBox();
      box.x1 = Math.min(box.x1, b.x1);
      box.y1 = Math.min(box.y1, b.y1);
      box.x2 = Math.max(box.x2, b.x2);
      box.y2 = Math.max(box.y2, b.y2);
    }
    pen += glyph.advanceWidth * scale;
    if (i < glyphs.length - 1) {
      pen += font.getKerningValue(glyph, glyphs[i + 1]) * scale + tracking * size;
    }
  });
  return { d: parts.join(''), box, width: pen - x };
}

/** Cap height as a fraction of the em, measured from the flat-topped H. */
const capHeightRatio = (font) => font.charToGlyph('H').getMetrics().yMax / font.unitsPerEm;

/* ------------------------------------------------------------------- mark */

// H = two walls, gable roof as crossbar, beacon light above. 64 x 64 grid.
const MARK = {
  walls: [
    { x: 13, y: 11, w: 9, h: 42 },
    { x: 42, y: 11, w: 9, h: 42 },
  ],
  wallRadius: 2,
  roof: [
    [17.5, 44],
    [32, 29.5],
    [46.5, 44],
  ],
  roofStroke: 7.5,
  beacon: { cx: 32, cy: 15, r: 4.5 },
};

// Sturdier variant for app icons: thicker walls and roof, larger beacon, edges on the
// 2-unit grid so the 32 px favicon renders crisp and the 16 px one stays readable.
const ICON_MARK = {
  walls: [
    { x: 12, y: 12, w: 10, h: 40 },
    { x: 42, y: 12, w: 10, h: 40 },
  ],
  wallRadius: 2,
  roof: [
    [17, 46],
    [32, 31],
    [47, 46],
  ],
  roofStroke: 8,
  beacon: { cx: 32, cy: 16, r: 5.5 },
};

/** Ink bounds of a mark (the roof ends are hidden inside the walls). */
function markBounds(m) {
  const xs = m.walls.flatMap((w) => [w.x, w.x + w.w]);
  const ys = m.walls.flatMap((w) => [w.y, w.y + w.h]);
  return {
    x1: Math.min(...xs, m.beacon.cx - m.beacon.r),
    x2: Math.max(...xs, m.beacon.cx + m.beacon.r),
    y1: Math.min(...ys, m.beacon.cy - m.beacon.r),
    y2: Math.max(...ys, m.beacon.cy + m.beacon.r),
  };
}

/**
 * Mark as SVG elements with all numbers baked in (no transforms).
 * `scale` scales around (ox, oy); (dx, dy) translates afterwards.
 */
function markShapes(m, { ink, beacon = AMBER, dx = 0, dy = 0, scale = 1, ox = 32, oy = 32, indent = '  ' }) {
  const px = (x) => r2((x - ox) * scale + ox + dx);
  const py = (y) => r2((y - oy) * scale + oy + dy);
  const len = (v) => r2(v * scale);
  const walls = m.walls.map(
    (w) =>
      `<rect x="${px(w.x)}" y="${py(w.y)}" width="${len(w.w)}" height="${len(w.h)}" rx="${len(m.wallRadius)}" fill="${ink}"/>`,
  );
  const roof = m.roof.map(([x, y]) => `${px(x)} ${py(y)}`).join(' ');
  return [
    ...walls,
    `<path d="M${roof}" fill="none" stroke="${ink}" stroke-width="${len(m.roofStroke)}"/>`,
    `<circle cx="${px(m.beacon.cx)}" cy="${py(m.beacon.cy)}" r="${len(m.beacon.r)}" fill="${beacon}"/>`,
  ]
    .map((line) => indent + line)
    .join('\n');
}

const svgDoc = (width, height, body, title = 'Huurbaken') =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${r2(width)} ${r2(height)}" role="img" aria-label="${title}">\n` +
  `  <title>${title}</title>\n${body}\n</svg>\n`;

const markSvg = (ink) => svgDoc(64, 64, markShapes(MARK, { ink }));

/* ----------------------------------------------------------------- lockup */

const LOCKUP = {
  clear: 3, // clear space around the ink, in mark units
  gap: 12, // mark -> wordmark, about a third of the mark width
  tracking: -0.018, // em
};

/**
 * Horizontal lockup. The wordmark stands on the foot of the walls and its cap height
 * reaches the tip of the roof, so wordmark and roof share one top line.
 */
function lockup(ink) {
  const b = markBounds(MARK);
  const dx = LOCKUP.clear - b.x1;
  const dy = LOCKUP.clear - b.y1;
  const baseline = b.y2 + dy;
  const roofTip = MARK.roof[1][1] - (MARK.roofStroke / 2) * Math.SQRT2;
  const capHeight = b.y2 - roofTip;
  const size = capHeight / capHeightRatio(fraunces600);

  const probe = outline(fraunces600, 'Huurbaken', size, { tracking: LOCKUP.tracking });
  const x = b.x2 + dx + LOCKUP.gap - probe.box.x1;
  const word = outline(fraunces600, 'Huurbaken', size, { x, y: baseline, tracking: LOCKUP.tracking });

  const width = word.box.x2 + LOCKUP.clear;
  // Measured from the baseline: the round letters' overshoot sits inside the clear space.
  const height = baseline + LOCKUP.clear;
  const body = `${markShapes(MARK, { ink, dx, dy, ox: 0, oy: 0 })}\n  <path d="${word.d}" fill="${ink}"/>`;
  return { width: r2(width), height: r2(height), body };
}

const lockupSvg = (ink) => {
  const l = lockup(ink);
  return svgDoc(l.width, l.height, l.body);
};

/* -------------------------------------------------------------- app icons */

/**
 * Navy tile with the cream icon mark.
 * rounded: rounded square on transparent (favicon, "any" icons);
 * otherwise full-bleed (apple-touch, maskable). `scale` shrinks the mark around the centre.
 */
function iconSvg({ rounded, scale = 1 }) {
  const bg = rounded
    ? `  <rect width="64" height="64" rx="14" fill="${NAVY}"/>`
    : `  <rect width="64" height="64" fill="${NAVY}"/>`;
  return svgDoc(64, 64, `${bg}\n${markShapes(ICON_MARK, { ink: CREAM, scale })}`);
}

/* ------------------------------------------------------------ social card */

const OG = { width: 1200, height: 630, margin: 72 };

const OG_COPY = {
  nl: {
    headline: ['Verkoop uw verhuurde', 'woning rechtstreeks.'],
    promise: 'Uw huurders blijven wonen.',
    footer: 'Indicatief bod binnen 48 uur · geen makelaarskosten',
  },
  en: {
    headline: ['Sell your rented', 'property directly.'],
    promise: 'Your tenants stay.',
    footer: 'Indicative offer within 48 hours · no estate agent fees',
  },
};

function ogSvg(lang) {
  const copy = OG_COPY[lang];
  const { width, height, margin } = OG;

  // Beacon: amber dot top right, signal rings fading outwards.
  const beacon = { x: 1016, y: 148 };
  const rings = [];
  for (let i = 1; i <= 16; i++) {
    const opacity = r2(Math.max(0.03, 0.13 - i * 0.008));
    rings.push(
      `  <circle cx="${beacon.x}" cy="${beacon.y}" r="${i * 62}" fill="none" stroke="${CREAM}" stroke-opacity="${opacity}" stroke-width="1.5"/>`,
    );
  }

  // Logo lockup, top left.
  const logo = lockup(CREAM);
  const logoHeight = 60;
  const logoScale = logoHeight / (logo.height - 2 * LOCKUP.clear);
  const logoX = margin - LOCKUP.clear * logoScale;
  const logoY = 60 - LOCKUP.clear * logoScale;

  // Headline: one size for all three lines, as large as the widest line allows.
  const lines = [...copy.headline, copy.promise];
  const maxWidth = 940;
  const tracking = -0.015;
  const widest = Math.max(...lines.map((line) => outline(fraunces600, line, 100, { tracking }).box.x2));
  const size = Math.min(86, Math.floor((maxWidth / widest) * 100));
  const leading = Math.round(size * 1.16);
  const footerBaseline = height - 62;
  const lastBaseline = footerBaseline - 96;
  const headline = lines.map((line, i) => {
    const y = lastBaseline - (lines.length - 1 - i) * leading;
    const probe = outline(fraunces600, line, size, { tracking });
    const text = outline(fraunces600, line, size, { x: margin - probe.box.x1, y, tracking });
    if (text.box.x2 > width - margin) throw new Error(`OG headline overflows: "${line}"`);
    return `  <path d="${text.d}" fill="${line === copy.promise ? AMBER : CREAM}"/>`;
  });

  // Footer: amber dot + Figtree line.
  const footerSize = 27;
  const footer = outline(figtree500, copy.footer, footerSize, { x: margin + 26, y: footerBaseline, tracking: 0.005 });
  if (footer.box.x2 > width - margin) throw new Error('OG footer overflows');
  const dotY = r2(footerBaseline - capHeightRatio(figtree500) * footerSize * 0.5);

  return (
    `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">\n` +
    `  <rect width="${width}" height="${height}" fill="${NAVY}"/>\n` +
    `${rings.join('\n')}\n` +
    `  <circle cx="${beacon.x}" cy="${beacon.y}" r="46" fill="${AMBER}" fill-opacity="0.08"/>\n` +
    `  <circle cx="${beacon.x}" cy="${beacon.y}" r="26" fill="${AMBER}" fill-opacity="0.18"/>\n` +
    `  <circle cx="${beacon.x}" cy="${beacon.y}" r="12" fill="${AMBER}"/>\n` +
    `  <g transform="translate(${r2(logoX)} ${r2(logoY)}) scale(${r2(logoScale)})">\n${logo.body}\n  </g>\n` +
    `${headline.join('\n')}\n` +
    `  <circle cx="${margin + 7}" cy="${dotY}" r="7" fill="${AMBER}"/>\n` +
    `  <path d="${footer.d}" fill="${NAVY_200}"/>\n` +
    `</svg>\n`
  );
}

/* ------------------------------------------------------------------ output */

const PNG = { compressionLevel: 9, effort: 10 };

/** Renders an SVG string to a PNG buffer of exactly `width` px (height follows the viewBox). */
function rasterize(svg, width) {
  const [, , , vbWidth, vbHeight] = /viewBox="(\S+) (\S+) (\S+) (\S+)"/.exec(svg);
  const height = Math.round((width * Number(vbHeight)) / Number(vbWidth));
  const sized = svg.replace('<svg ', `<svg width="${width}" height="${height}" `);
  return sharp(Buffer.from(sized)).resize(width, height, { fit: 'fill' });
}

const written = [];
async function emit(path, data) {
  const file = join(PUBLIC, path);
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, data);
  written.push(file);
}

const svgs = {
  mark: markSvg(NAVY),
  markLight: markSvg(CREAM),
  logo: lockupSvg(NAVY),
  logoLight: lockupSvg(CREAM),
  favicon: iconSvg({ rounded: true }),
  fullBleed: iconSvg({ rounded: false }),
  maskable: iconSvg({ rounded: false, scale: 0.86 }),
};

// 1-2. Vector logo files
await emit('brand/huurbaken-mark.svg', svgs.mark);
await emit('brand/huurbaken-mark-light.svg', svgs.markLight);
await emit('brand/huurbaken-logo.svg', svgs.logo);
await emit('brand/huurbaken-logo-light.svg', svgs.logoLight);

// 3. PNG exports (transparent)
await emit('brand/huurbaken-logo.png', await rasterize(svgs.logo, 1600).png(PNG).toBuffer());
await emit('brand/huurbaken-logo-light.png', await rasterize(svgs.logoLight, 1600).png(PNG).toBuffer());
await emit('brand/huurbaken-mark.png', await rasterize(svgs.mark, 1024).png(PNG).toBuffer());

// 4. Favicons and app icons
await emit('favicon.svg', svgs.favicon);
const icoSizes = await Promise.all([16, 32, 48].map((s) => rasterize(svgs.favicon, s).png(PNG).toBuffer()));
await emit('favicon.ico', await pngToIco(icoSizes));
await emit(
  'apple-touch-icon.png',
  await rasterize(svgs.fullBleed, 180).flatten({ background: NAVY }).removeAlpha().png(PNG).toBuffer(),
);
await emit('icons/icon-192.png', await rasterize(svgs.favicon, 192).png(PNG).toBuffer());
await emit('icons/icon-512.png', await rasterize(svgs.favicon, 512).png(PNG).toBuffer());
await emit(
  'icons/icon-maskable-512.png',
  await rasterize(svgs.maskable, 512).flatten({ background: NAVY }).removeAlpha().png(PNG).toBuffer(),
);

// 5. Social cards (opaque, 1200 x 630)
for (const lang of ['nl', 'en']) {
  const card = await sharp(Buffer.from(ogSvg(lang)))
    .flatten({ background: NAVY })
    .removeAlpha()
    .png(PNG)
    .toBuffer();
  await emit(`og/default-${lang}.png`, card);
}

for (const file of written) {
  const { size } = await stat(file);
  console.log(`${String(size).padStart(8)}  ${relative(ROOT, file).replaceAll('\\', '/')}`);
}
