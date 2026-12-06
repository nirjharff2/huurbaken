import type { APIRoute } from 'astro';
import { DEFAULT_LANG, HTML_LANG, isLang, LANGS, type Lang } from '@/i18n/config';
import { absoluteUrl, insightPath, routes, type RouteKey } from '@/i18n/routes';

type ArticleModule = { frontmatter: { translationKey?: string; updated?: string | Date; published?: string | Date } };

/** One group = the same page in every language it exists in. */
type Group = { paths: Partial<Record<Lang, string>>; lastmod: string };

const isoDate = (value: string | Date): string => new Date(value).toISOString().slice(0, 10);

const escapeXml = (value: string): string =>
  value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function articleGroups(): Group[] {
  const modules = import.meta.glob<ArticleModule>('/src/content/insights/*/*.md', { eager: true });
  const byKey = new Map<string, Group>();
  for (const [file, module] of Object.entries(modules)) {
    const match = file.match(/\/insights\/([^/]+)\/([^/]+)\.md$/);
    if (!match || !isLang(match[1])) continue;
    const [, lang, slug] = match as unknown as [string, Lang, string];
    const { translationKey, updated, published } = module.frontmatter;
    const date = updated ?? published;
    const lastmod = date ? isoDate(date) : isoDate(new Date());
    const key = translationKey ?? `${lang}:${slug}`;
    const group = byKey.get(key) ?? { paths: {}, lastmod };
    group.paths[lang] = insightPath(lang, slug);
    if (lastmod > group.lastmod) group.lastmod = lastmod;
    byKey.set(key, group);
  }
  return [...byKey.values()].sort((a, b) => (a.paths.nl ?? a.paths.en ?? '').localeCompare(b.paths.nl ?? b.paths.en ?? ''));
}

function urlEntries(group: Group): string[] {
  const present = LANGS.filter((lang) => group.paths[lang]);
  const complete = present.length === LANGS.length;
  const links = complete
    ? [
        ...LANGS.map((lang) => ({ hreflang: HTML_LANG[lang], url: absoluteUrl(group.paths[lang]!) })),
        { hreflang: 'x-default', url: absoluteUrl(group.paths[DEFAULT_LANG]!) },
      ]
    : [];
  return present.map((lang) =>
    [
      '  <url>',
      `    <loc>${escapeXml(absoluteUrl(group.paths[lang]!))}</loc>`,
      ...links.map((link) => `    <xhtml:link rel="alternate" hreflang="${link.hreflang}" href="${escapeXml(link.url)}"/>`),
      `    <lastmod>${group.lastmod}</lastmod>`,
      '  </url>',
    ].join('\n'),
  );
}

export const GET: APIRoute = () => {
  const buildDate = isoDate(new Date());
  const articles = articleGroups();
  const newestArticle = articles.reduce((latest, group) => (group.lastmod > latest ? group.lastmod : latest), '');

  const staticGroups: Group[] = (Object.keys(routes) as RouteKey[])
    .filter((key) => key !== 'thanks')
    .map((key) => ({ paths: { ...routes[key] }, lastmod: key === 'insights' && newestArticle ? newestArticle : buildDate }));

  const body = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
    ...[...staticGroups, ...articles].flatMap(urlEntries),
    '</urlset>',
    '',
  ].join('\n');

  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
