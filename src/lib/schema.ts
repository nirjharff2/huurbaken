/**
 * JSON-LD builders. Every URL is absolute; Organization and WebSite have stable @ids
 * so page-level nodes can reference them. BaseLayout merges everything into one @graph.
 */
import { company } from '@/data/company';
import { HTML_LANG, type Lang } from '@/i18n/config';
import { absoluteUrl, path as routePath } from '@/i18n/routes';
import { ui } from '@/i18n/ui';

export type JsonLdNode = Record<string, unknown>;

const SITE_ROOT = absoluteUrl('/');
export const ORGANIZATION_ID = `${SITE_ROOT}#organization`;
export const WEBSITE_ID = `${SITE_ROOT}#website`;

const CONTEXT = 'https://schema.org';
const NETHERLANDS = { '@type': 'Country', name: 'Netherlands', identifier: 'NL' } as const;

/** Absolute URL for a site-relative path; absolute URLs pass through. */
const toAbsolute = (value: string): string => (/^https?:\/\//.test(value) ? value : absoluteUrl(value));

/** Plain text from an HTML fragment (FAQ answers may contain links or emphasis). */
export function stripHtml(html: string): string {
  return html
    .replace(/<(br|\/p|\/li|\/h[1-6])\s*\/?>/gi, ' ')
    .replace(/<[^>]*>/g, '')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#0?39;|&apos;/g, "'")
    .replace(/\s+/g, ' ')
    .trim();
}

function postalAddress(office: typeof company.hq | typeof company.nlOffice, lang: Lang): JsonLdNode {
  return {
    '@type': 'PostalAddress',
    streetAddress: office.street,
    postalCode: office.postalCode,
    addressLocality: office.city[lang],
    addressCountry: office.countryCode,
  };
}

export function organizationSchema(lang: Lang): JsonLdNode {
  return {
    '@context': CONTEXT,
    '@type': 'Organization',
    '@id': ORGANIZATION_ID,
    name: company.name,
    legalName: company.legalName,
    url: absoluteUrl(routePath('home', lang)),
    logo: {
      '@type': 'ImageObject',
      '@id': `${SITE_ROOT}#logo`,
      url: absoluteUrl('/brand/huurbaken-mark.png'),
      caption: company.name,
    },
    image: absoluteUrl(`/og/default-${lang}.png`),
    foundingDate: String(company.founded),
    description: ui[lang].meta.description,
    email: company.email,
    telephone: company.phone.display,
    address: [postalAddress(company.hq, lang), postalAddress(company.nlOffice, lang)],
    areaServed: NETHERLANDS,
    knowsLanguage: [...company.languages],
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'customer service',
      telephone: company.phone.display,
      email: company.email,
      areaServed: 'NL',
      availableLanguage: [...company.languages],
    },
  };
}

export function websiteSchema(lang: Lang): JsonLdNode {
  return {
    '@context': CONTEXT,
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    url: SITE_ROOT,
    name: company.name,
    alternateName: company.legalName,
    description: ui[lang].meta.description,
    inLanguage: ['nl', 'en'],
    publisher: { '@id': ORGANIZATION_ID },
  };
}

export type WebPageType = 'WebPage' | 'AboutPage' | 'ContactPage' | 'CollectionPage' | 'FAQPage';

export function webPageSchema(input: {
  lang: Lang;
  /** Site-relative path, e.g. `path('about', lang)`. */
  path: string;
  title: string;
  description: string;
  type?: WebPageType;
}): JsonLdNode {
  const url = absoluteUrl(input.path);
  return {
    '@context': CONTEXT,
    '@type': input.type ?? 'WebPage',
    '@id': `${url}#webpage`,
    url,
    name: input.title,
    description: input.description,
    inLanguage: HTML_LANG[input.lang],
    isPartOf: { '@id': WEBSITE_ID },
    about: { '@id': ORGANIZATION_ID },
  };
}

/** `items` in order, each with a site-relative path (or absolute URL). */
export function breadcrumbSchema(items: { name: string; path: string }[]): JsonLdNode {
  return {
    '@context': CONTEXT,
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: toAbsolute(item.path),
    })),
  };
}

/** Answers may contain HTML; it is stripped for the structured data. */
export function faqSchema(items: { q: string; a: string }[]): JsonLdNode {
  return {
    '@context': CONTEXT,
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: stripHtml(item.q),
      acceptedAnswer: { '@type': 'Answer', text: stripHtml(item.a) },
    })),
  };
}

export function howToSchema(input: {
  name: string;
  description: string;
  steps: { name: string; text: string }[];
  /** ISO 8601 duration, e.g. `P6W`. */
  totalTime?: string;
}): JsonLdNode {
  return {
    '@context': CONTEXT,
    '@type': 'HowTo',
    name: input.name,
    description: input.description,
    ...(input.totalTime ? { totalTime: input.totalTime } : {}),
    step: input.steps.map((step, index) => ({
      '@type': 'HowToStep',
      position: index + 1,
      name: step.name,
      text: stripHtml(step.text),
    })),
  };
}

const SERVICE_COPY: Record<Lang, { name: string; serviceType: string; description: string; offer: string }> = {
  nl: {
    name: 'Aankoop van verhuurde woningen en gebouwen',
    serviceType: 'Aankoop van verhuurd vastgoed',
    description: `${company.name} koopt verhuurde woningen, appartementen en wooncomplexen in heel Nederland rechtstreeks van de eigenaar, in verhuurde staat en zonder financieringsvoorbehoud. Een indicatief bod volgt binnen ${company.stats.offerHours} uur; de verkoper betaalt geen makelaarscourtage.`,
    offer: 'Gratis en vrijblijvend indicatief bod',
  },
  en: {
    name: 'Purchase of rented homes and buildings',
    serviceType: 'Purchase of tenanted residential property',
    description: `${company.name} buys rented homes, apartments and residential buildings across the Netherlands directly from the owner, in rented state and without a financing condition. An indicative offer follows within ${company.stats.offerHours} hours; the seller pays no broker commission.`,
    offer: 'Free indicative offer without obligation',
  },
};

/** The purchase service Huurbaken offers to property owners. */
export function serviceSchema(lang: Lang): JsonLdNode {
  const copy = SERVICE_COPY[lang];
  const offerUrl = absoluteUrl(routePath('offer', lang));
  return {
    '@context': CONTEXT,
    '@type': 'Service',
    '@id': `${SITE_ROOT}#service`,
    name: copy.name,
    serviceType: copy.serviceType,
    description: copy.description,
    provider: { '@id': ORGANIZATION_ID },
    areaServed: NETHERLANDS,
    audience: { '@type': 'Audience', audienceType: lang === 'nl' ? 'Eigenaren van verhuurd vastgoed' : 'Owners of rented property' },
    url: offerUrl,
    inLanguage: HTML_LANG[lang],
    offers: {
      '@type': 'Offer',
      name: copy.offer,
      price: company.stats.sellerFeeEuro,
      priceCurrency: 'EUR',
      url: offerUrl,
    },
  };
}

export function articleSchema(input: {
  lang: Lang;
  /** Site-relative path of the article. */
  path: string;
  headline: string;
  description: string;
  /** YYYY-MM-DD or full ISO date. */
  datePublished: string;
  dateModified: string;
  /** Absolute URL or site-relative path. */
  image?: string;
}): JsonLdNode {
  const url = absoluteUrl(input.path);
  return {
    '@context': CONTEXT,
    '@type': 'Article',
    '@id': `${url}#article`,
    headline: input.headline,
    description: input.description,
    datePublished: input.datePublished,
    dateModified: input.dateModified,
    inLanguage: HTML_LANG[input.lang],
    image: toAbsolute(input.image ?? `/og/default-${input.lang}.png`),
    author: { '@id': ORGANIZATION_ID },
    publisher: { '@id': ORGANIZATION_ID },
    isPartOf: { '@id': WEBSITE_ID },
    mainEntityOfPage: url,
  };
}

/** Merge nodes into a single `@graph` document (drops the per-node @context). */
export function toGraph(nodes: object[]): JsonLdNode {
  return {
    '@context': CONTEXT,
    '@graph': nodes.map((node) => {
      const { '@context': _context, ...rest } = node as JsonLdNode;
      return rest;
    }),
  };
}
