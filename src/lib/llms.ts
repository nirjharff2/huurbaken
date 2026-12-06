/**
 * Data for /llms.txt and /llms-full.txt (GEO: a markdown map + digest for LLM-based search).
 * Everything is read from the same sources as the pages: page dictionaries, the knowledge-base
 * markdown and the company fact sheet. A page without `meta` fails the build on purpose.
 */
import { INTL_LOCALE, type Lang } from '@/i18n/config';
import { absoluteUrl, insightPath, routes, type RouteKey } from '@/i18n/routes';
import { company } from '@/data/company';

type Meta = { title: string; description: string };
type PageDict = Record<Lang, { meta?: Meta }>;

/** Dictionary file (src/i18n/pages/<file>.ts) behind each route. */
const DICT_FILE: Record<RouteKey, string> = {
  home: 'home',
  howItWorks: 'how-it-works',
  whatWeBuy: 'what-we-buy',
  tenants: 'tenants',
  about: 'about',
  faq: 'faq',
  insights: 'insights',
  offer: 'offer',
  contact: 'contact',
  thanks: 'thanks',
  brand: 'brand',
  privacy: 'privacy',
  imprint: 'imprint',
};

const dictModules = import.meta.glob<{ default: PageDict }>('/src/i18n/pages/*.ts', { eager: true });

export function pageDict<T = unknown>(key: RouteKey): Record<Lang, T> {
  const mod = dictModules[`/src/i18n/pages/${DICT_FILE[key]}.ts`];
  if (!mod) throw new Error(`llms: dictionary for page "${key}" not found`);
  return mod.default as Record<Lang, T>;
}

export function pageMeta(key: RouteKey, lang: Lang): Meta {
  const meta = pageDict<{ meta?: Meta }>(key)[lang]?.meta;
  if (!meta?.title || !meta.description) throw new Error(`llms: page "${key}" (${lang}) has no meta.title/description`);
  if (/[{}]/.test(meta.title + meta.description)) throw new Error(`llms: page "${key}" (${lang}) meta contains an unresolved {token}`);
  return meta;
}

/** Pages an answer engine should read first, in reading order; then the secondary ones. */
export const PRIMARY_PAGES: RouteKey[] = ['home', 'howItWorks', 'whatWeBuy', 'offer', 'tenants', 'about', 'faq', 'insights', 'contact'];
export const OPTIONAL_PAGES: RouteKey[] = ['brand', 'privacy', 'imprint'];

export function pageLink(key: RouteKey, lang: Lang): string {
  const meta = pageMeta(key, lang);
  return `- [${meta.title}](${absoluteUrl(routes[key][lang])}): ${meta.description}`;
}

type ArticleModule = {
  frontmatter: { title: string; description: string; translationKey: string; published: string | Date; updated: string | Date; summary?: string };
  rawContent: () => string;
};
const articleModules = import.meta.glob<ArticleModule>('/src/content/insights/*/*.md', { eager: true });

const isoDate = (value: string | Date) => new Date(value).toISOString().slice(0, 10);

export function articles(lang: Lang) {
  return Object.entries(articleModules)
    .flatMap(([file, mod]) => {
      const match = /\/insights\/(nl|en)\/([^/]+)\.md$/.exec(file);
      if (!match || match[1] !== lang) return [];
      const fm = mod.frontmatter;
      return [
        {
          slug: match[2],
          url: absoluteUrl(insightPath(lang, match[2])),
          title: fm.title,
          description: fm.description,
          summary: fm.summary,
          published: isoDate(fm.published),
          updated: isoDate(fm.updated),
          body: mod.rawContent().trim(),
        },
      ];
    })
    .sort((a, b) => b.published.localeCompare(a.published));
}

const euro = (lang: Lang, amount: number) =>
  new Intl.NumberFormat(INTL_LOCALE[lang], { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(amount);

export const summary: Record<Lang, string> = {
  en: `${company.name} buys rented homes and buildings in the Netherlands directly from their owners. Tenants stay, owners receive an indicative offer within ${company.stats.offerHours} hours and pay no estate agent fees.`,
  nl: `${company.name} koopt verhuurde woningen en gebouwen in Nederland rechtstreeks van eigenaren. Huurders blijven wonen, eigenaren ontvangen binnen ${company.stats.offerHours} uur een indicatief bod en betalen geen makelaarskosten.`,
};

export const fictionalNote: Record<Lang, string> = {
  en: `${company.name} is a fictional company. This website is a demonstration with test data; names, figures and contact details are not real.`,
  nl: `${company.name} is een fictief bedrijf. Deze website is een demonstratie met testgegevens; namen, cijfers en contactgegevens zijn niet echt.`,
};

/** Self-contained, quotable facts. Figures come from the company fact sheet only. */
export function keyFacts(lang: Lang): string[] {
  const s = company.stats;
  if (lang === 'nl') {
    return [
      `${company.legalName} is een Duitse vastgoedbelegger, opgericht in ${company.founded} in ${company.hq.city.nl}, met een Nederlands kantoor in ${company.nlOffice.city.nl}.`,
      `${company.name} koopt verhuurd woningvastgoed in verhuurde staat: appartementen, eengezinswoningen, complexen, woon-winkelpanden en portefeuilles, van ${s.minUnits} tot ${s.maxUnits} woningen en van ${euro(lang, s.minDealEuro)} tot ${euro(lang, s.maxDealEuro)} per transactie, in heel Nederland.`,
      `Eigenaren ontvangen binnen ${s.offerHours} uur (twee werkdagen) een indicatief bod; van eerste contact tot overdracht bij de notaris duurt het gemiddeld ${s.avgWeeksToClose} weken.`,
      `Verkopen aan ${company.name} kost de verkoper ${euro(lang, s.sellerFeeEuro)}: geen makelaarscourtage, ${company.name} koopt kosten koper (overdrachtsbelasting en notariskosten zijn voor de koper).`,
      `${company.name} koopt met eigen middelen, zonder financieringsvoorbehoud, en houdt de woningen voor de lange termijn.`,
      `Huurders blijven wonen: huurcontract, huurprijs en waarborgsom lopen ongewijzigd door (koop breekt geen huur, artikel 7:226 BW).`,
      `${company.name} kocht sinds ${company.founded} ruim ${s.unitsBought} woningen in ${s.municipalities} gemeenten.`,
      `Contact: ${company.phone.display}, ${company.email}, ${company.hours.nl}. Talen: Nederlands, Duits en Engels.`,
    ];
  }
  return [
    `${company.legalName} is a German property investor, founded in ${company.founded} in ${company.hq.city.en}, with a Dutch office in ${company.nlOffice.city.en}.`,
    `${company.name} buys rented residential property in rented state: apartments, family homes, multi-unit buildings, mixed-use buildings and portfolios, from ${s.minUnits} to ${s.maxUnits} homes and from ${euro(lang, s.minDealEuro)} to ${euro(lang, s.maxDealEuro)} per transaction, anywhere in the Netherlands.`,
    `Owners receive an indicative offer within ${s.offerHours} hours (two working days); from first contact to transfer at the notary takes ${s.avgWeeksToClose} weeks on average.`,
    `Selling to ${company.name} costs the seller ${euro(lang, s.sellerFeeEuro)}: no estate agent fees, and ${company.name} buys "kosten koper" (the buyer pays transfer tax and notary fees).`,
    `${company.name} buys with its own funds, without a financing condition, and holds the homes for the long term.`,
    `Tenants stay: lease, rent and deposit continue unchanged (under Dutch law a sale does not break a lease, article 7:226 of the Dutch Civil Code).`,
    `Since ${company.founded} ${company.name} has bought more than ${s.unitsBought} homes in ${s.municipalities} Dutch municipalities.`,
    `Contact: ${company.phone.display}, ${company.email}, ${company.hours.en}. Languages: Dutch, German and English.`,
  ];
}
