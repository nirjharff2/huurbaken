#!/usr/bin/env node
/**
 * Post-build quality gate. Runs after `astro build` (see package.json) and fails the build when
 * the generated site breaks a contract that is easy to miss by eye:
 *  - internal links / assets that do not resolve, or that ignore the deploy base path
 *  - missing or duplicate <title> / meta description, missing canonical, not exactly one <h1>
 *  - hreflang pairs that are not reciprocal or lack x-default
 *  - invalid JSON-LD, images without alt, leftover dev pages
 *  - sitemap entries that do not exist / indexable pages missing from the sitemap
 */
import { readdir, readFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';

const DIST = path.resolve('dist');
const errors = [];
const warnings = [];
const err = (page, msg) => errors.push(`${page}: ${msg}`);
const warn = (page, msg) => warnings.push(`${page}: ${msg}`);

async function walk(dir) {
  const out = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...(await walk(full)));
    else out.push(full);
  }
  return out;
}

const attr = (tag, name) => {
  const m = new RegExp(`\\s${name}=(?:"([^"]*)"|'([^']*)')`, 'i').exec(tag);
  return m ? (m[1] ?? m[2]) : undefined;
};
const decode = (s) => s.replace(/&amp;/g, '&').replace(/&#38;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'");
const tags = (html, name) => html.match(new RegExp(`<${name}\\b[^>]*>`, 'gi')) ?? [];

if (!existsSync(path.join(DIST, 'index.html'))) {
  console.error('check-dist: dist/index.html not found. Run `astro build` first.');
  process.exit(1);
}

const files = await walk(DIST);
const htmlFiles = files.filter((f) => f.endsWith('.html'));
const fileSet = new Set(files.map((f) => path.relative(DIST, f).split(path.sep).join('/')));

// Derive origin + base from the home page canonical, so this script never drifts from astro.config.
const homeHtml = await readFile(path.join(DIST, 'index.html'), 'utf8');
const homeCanonical = tags(homeHtml, 'link').map((t) => (attr(t, 'rel') === 'canonical' ? attr(t, 'href') : null)).find(Boolean);
if (!homeCanonical) {
  console.error('check-dist: home page has no canonical link.');
  process.exit(1);
}
const siteRoot = new URL(homeCanonical);
const ORIGIN = siteRoot.origin;
const BASE = siteRoot.pathname.replace(/\/+$/, ''); // '' when deployed at the domain root

/** Map a URL (absolute on our origin, or root-relative) to a dist-relative file, or null if external. */
function toDistFile(url, fromPage) {
  let u;
  try {
    u = new URL(decode(url), `${ORIGIN}${BASE}/${fromPage}`);
  } catch {
    return { invalid: true };
  }
  if (u.origin !== ORIGIN) return null;
  let p = decodeURIComponent(u.pathname);
  if (BASE && !(p === BASE || p.startsWith(`${BASE}/`))) return { outsideBase: true, pathname: p };
  p = p.slice(BASE.length).replace(/^\/+/, '');
  if (p === '' || p.endsWith('/')) p += 'index.html';
  return { file: p };
}

const pages = new Map(); // dist-relative html path -> info
for (const file of htmlFiles) {
  const rel = path.relative(DIST, file).split(path.sep).join('/');
  const raw = await readFile(file, 'utf8');
  const jsonLd = [...raw.matchAll(/<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)].map((m) => m[1]);
  const html = raw.replace(/<script\b[\s\S]*?<\/script>/gi, '').replace(/<style\b[\s\S]*?<\/style>/gi, '');
  const is404 = rel === '404.html';

  if (/(^|\/)dev-/.test(rel)) err(rel, 'temporary dev page shipped in the build');

  const lang = attr(tags(html, 'html')[0] ?? '', 'lang');
  if (!['nl', 'en'].includes(lang)) err(rel, `<html lang> is "${lang}"`);

  const title = decode((/<title>([\s\S]*?)<\/title>/i.exec(html)?.[1] ?? '').trim());
  if (!title) err(rel, 'missing <title>');
  else if (title.length > 70) warn(rel, `title is ${title.length} chars (>70)`);

  const metas = tags(html, 'meta');
  const description = decode(metas.map((t) => (attr(t, 'name') === 'description' ? attr(t, 'content') : null)).find((v) => v != null) ?? '');
  if (!description) err(rel, 'missing meta description');
  else if (description.length < 110 || description.length > 170) warn(rel, `meta description is ${description.length} chars (aim 140-160)`);

  const robots = metas.map((t) => (attr(t, 'name') === 'robots' ? attr(t, 'content') : null)).find(Boolean) ?? '';
  const noindex = /noindex/i.test(robots);

  const links = tags(html, 'link');
  const canonical = links.map((t) => (attr(t, 'rel') === 'canonical' ? attr(t, 'href') : null)).find(Boolean);
  if (!is404) {
    if (!canonical) err(rel, 'missing canonical');
    else if (toDistFile(canonical, rel)?.file !== rel) err(rel, `canonical ${canonical} does not point to this page`);
  }

  const h1 = (html.match(/<h1\b/gi) ?? []).length;
  if (h1 !== 1) err(rel, `${h1} <h1> elements (expected exactly 1)`);

  const alternates = {};
  for (const t of links) if (attr(t, 'rel') === 'alternate' && attr(t, 'hreflang')) alternates[attr(t, 'hreflang')] = attr(t, 'href');

  for (const t of tags(html, 'img')) if (attr(t, 'alt') === undefined) err(rel, `<img> without alt: ${attr(t, 'src')}`);

  for (const block of jsonLd) {
    try {
      JSON.parse(block);
    } catch (e) {
      err(rel, `invalid JSON-LD: ${e.message}`);
    }
  }
  if (!is404 && jsonLd.length === 0) warn(rel, 'no JSON-LD');

  // Internal links and assets
  const urls = new Set();
  for (const name of ['a', 'link', 'img', 'source', 'script', 'form']) {
    for (const t of tags(raw, name)) {
      for (const a of ['href', 'src', 'action', 'poster']) {
        const v = attr(t, a);
        if (v) urls.add(v);
      }
      const srcset = attr(t, 'srcset');
      if (srcset) for (const part of srcset.split(',')) urls.add(part.trim().split(/\s+/)[0]);
    }
  }
  for (const url of urls) {
    if (!url || /^(#|mailto:|tel:|data:|javascript:)/i.test(url)) continue;
    const target = toDistFile(url, rel);
    if (target === null) continue; // external
    if (target.invalid) err(rel, `unparsable URL "${url}"`);
    else if (target.outsideBase) err(rel, `link ignores the deploy base "${BASE}": ${url}`);
    else if (!fileSet.has(target.file)) err(rel, `broken link/asset: ${url}`);
  }

  pages.set(rel, { title, description, noindex, alternates, canonical, is404 });
}

// hreflang reciprocity
for (const [rel, page] of pages) {
  const langs = Object.keys(page.alternates);
  if (langs.length === 0) {
    if (!page.is404 && !page.noindex) warn(rel, 'no hreflang alternates');
    continue;
  }
  if (!page.alternates['x-default']) err(rel, 'hreflang set without x-default');
  for (const [hreflang, url] of Object.entries(page.alternates)) {
    const target = toDistFile(url, rel);
    if (!target?.file || !pages.has(target.file)) {
      err(rel, `hreflang ${hreflang} points to a missing page: ${url}`);
      continue;
    }
    if (hreflang === 'x-default') continue;
    const back = Object.values(pages.get(target.file).alternates).some((u) => toDistFile(u, target.file)?.file === rel);
    if (!back) err(rel, `hreflang ${hreflang} -> ${target.file} is not reciprocal`);
  }
}

// Unique titles / descriptions among indexable pages
for (const key of ['title', 'description']) {
  const seen = new Map();
  for (const [rel, page] of pages) {
    if (page.noindex || page.is404 || !page[key]) continue;
    if (seen.has(page[key])) err(rel, `duplicate ${key} (same as ${seen.get(page[key])})`);
    else seen.set(page[key], rel);
  }
}

// Sitemap <-> pages
const sitemapPath = path.join(DIST, 'sitemap.xml');
if (!existsSync(sitemapPath)) err('sitemap.xml', 'missing');
else {
  const xml = await readFile(sitemapPath, 'utf8');
  const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());
  const inSitemap = new Set();
  for (const loc of locs) {
    const target = toDistFile(loc, 'sitemap.xml');
    if (!target?.file || !pages.has(target.file)) err('sitemap.xml', `lists a URL that was not built: ${loc}`);
    else {
      inSitemap.add(target.file);
      if (pages.get(target.file).noindex) err('sitemap.xml', `lists a noindex page: ${loc}`);
    }
  }
  for (const [rel, page] of pages) if (!page.noindex && !page.is404 && !inSitemap.has(rel)) err(rel, 'indexable page missing from sitemap.xml');
}
for (const required of ['robots.txt', 'favicon.svg', 'favicon.ico', 'llms.txt']) if (!fileSet.has(required)) err(required, 'missing from build output');

if (warnings.length) console.warn(`\ncheck-dist: ${warnings.length} warning(s)\n` + warnings.map((w) => `  ! ${w}`).join('\n'));
if (errors.length) {
  console.error(`\ncheck-dist: ${errors.length} error(s)\n` + errors.map((e) => `  x ${e}`).join('\n'));
  process.exit(1);
}
console.log(`\ncheck-dist: ${pages.size} pages OK (origin ${ORIGIN}, base "${BASE || '/'}")`);
