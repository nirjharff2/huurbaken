/**
 * Self-hosted variable fonts (latin + latin-ext only) with metric-matched local fallbacks.
 * Fraunces uses the build with the `opsz` axis (latin file ≈ 67 KB) so headings get optical sizing.
 * The CSS is inlined in <head> by BaseLayout so the preloaded URLs and the @font-face URLs are identical.
 */
import frauncesLatin from '@fontsource-variable/fraunces/files/fraunces-latin-opsz-normal.woff2?url';
import frauncesLatinExt from '@fontsource-variable/fraunces/files/fraunces-latin-ext-opsz-normal.woff2?url';
import figtreeLatin from '@fontsource-variable/figtree/files/figtree-latin-wght-normal.woff2?url';
import figtreeLatinExt from '@fontsource-variable/figtree/files/figtree-latin-ext-wght-normal.woff2?url';

/** Latin subsets, preloaded on every page. */
export const fontPreloads: string[] = [frauncesLatin, figtreeLatin];

const LATIN =
  'U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD';
const LATIN_EXT =
  'U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+0304,U+0308,U+0329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C0,U+2113,U+2C60-2C7F,U+A720-A7FF';

const face = (family: string, weight: string, url: string, range: string) =>
  `@font-face{font-family:"${family}";font-style:normal;font-display:swap;font-weight:${weight};src:url(${url}) format("woff2-variations");unicode-range:${range}}`;

/**
 * Fallback faces: local fonts scaled to the web font's average advance width, with its vertical metrics,
 * so the swap barely moves text. Values computed with opentype.js from the @fontsource static files
 * (Fraunces 500: avg 0.4712 em, asc 0.978, desc 0.255 · Figtree 400: avg 0.4467 em, asc 0.95, desc 0.25)
 * against Georgia (0.4388 em) and Arial (0.4412 em), frequency-weighted over a–z and space.
 */
const fallback = (family: string, locals: string[], sizeAdjust: string, ascent: string, descent: string) =>
  `@font-face{font-family:"${family}";src:${locals.map((l) => `local("${l}")`).join(',')};size-adjust:${sizeAdjust};ascent-override:${ascent};descent-override:${descent};line-gap-override:0%}`;

export const fontCss: string = [
  face('Fraunces Variable', '100 900', frauncesLatinExt, LATIN_EXT),
  face('Fraunces Variable', '100 900', frauncesLatin, LATIN),
  face('Figtree Variable', '300 900', figtreeLatinExt, LATIN_EXT),
  face('Figtree Variable', '300 900', figtreeLatin, LATIN),
  fallback('Fraunces Fallback', ['Georgia'], '107.39%', '91.07%', '23.74%'),
  fallback('Figtree Fallback', ['Arial', 'Helvetica Neue', 'Helvetica', 'Liberation Sans'], '101.24%', '93.83%', '24.69%'),
  ':root{--font-display:"Fraunces Variable","Fraunces Fallback",Georgia,"Times New Roman",serif;--font-sans:"Figtree Variable","Figtree Fallback",ui-sans-serif,system-ui,-apple-system,"Segoe UI",sans-serif}',
].join('');
