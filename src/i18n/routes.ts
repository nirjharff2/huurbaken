import { LANGS, type Lang } from './config';

/**
 * Single source of truth for every static page URL in both languages.
 * Paths are site-relative (no deploy base) and always end with a slash.
 */
export const routes = {
  home: { nl: '/', en: '/en/' },
  howItWorks: { nl: '/zo-werkt-het/', en: '/en/how-it-works/' },
  whatWeBuy: { nl: '/wat-wij-kopen/', en: '/en/what-we-buy/' },
  tenants: { nl: '/voor-huurders/', en: '/en/for-tenants/' },
  about: { nl: '/over-ons/', en: '/en/about/' },
  faq: { nl: '/veelgestelde-vragen/', en: '/en/faq/' },
  insights: { nl: '/kennisbank/', en: '/en/insights/' },
  offer: { nl: '/aanbod-aanvragen/', en: '/en/request-offer/' },
  contact: { nl: '/contact/', en: '/en/contact/' },
  thanks: { nl: '/bedankt/', en: '/en/thank-you/' },
  brand: { nl: '/merk/', en: '/en/brand/' },
  privacy: { nl: '/privacy/', en: '/en/privacy/' },
  imprint: { nl: '/colofon/', en: '/en/imprint/' },
} as const satisfies Record<string, Record<Lang, string>>;

export type RouteKey = keyof typeof routes;

const BASE = import.meta.env.BASE_URL.replace(/\/+$/, '');

/** Prefix the deploy base (e.g. "/huurbaken") to a site-relative path or public asset. */
export function withBase(sitePath: string): string {
  return `${BASE}${sitePath.startsWith('/') ? sitePath : `/${sitePath}`}`;
}

/** Fully-qualified URL for canonical, hreflang, Open Graph, JSON-LD and sitemap. */
export function absoluteUrl(sitePath: string): string {
  return new URL(withBase(sitePath), import.meta.env.SITE).href;
}

/** Site-relative path of a static page. */
export function path(key: RouteKey, lang: Lang): string {
  return routes[key][lang];
}

/** Ready-to-use href for <a>: includes the deploy base, optional #hash. */
export function href(key: RouteKey, lang: Lang, hash?: string): string {
  return withBase(routes[key][lang]) + (hash ? `#${hash.replace(/^#/, '')}` : '');
}

/** Site-relative path of a knowledge-base article. */
export function insightPath(lang: Lang, slug: string): string {
  return `${routes.insights[lang]}${slug}/`;
}

/** Both language versions of a static page, site-relative. */
export function alternatesFor(key: RouteKey): Record<Lang, string> {
  return Object.fromEntries(LANGS.map((lang) => [lang, routes[key][lang]])) as Record<Lang, string>;
}
