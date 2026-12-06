import { INTL_LOCALE, type Lang } from '@/i18n/config';
import { href, routes, type RouteKey } from '@/i18n/routes';
import { company } from '@/data/company';
import dict from '@/i18n/pages/faq';

export interface FaqGroup {
  id: string;
  title: string;
  /** `a` is final HTML: every {token} of the dictionary copy has been replaced. */
  items: { q: string; a: string }[];
}

/** Values for the {tokens} in the FAQ copy: route hrefs and company figures, formatted for the language. */
function faqTokens(lang: Lang): Record<string, string> {
  const { stats } = company;
  const locale = INTL_LOCALE[lang];
  const number = new Intl.NumberFormat(locale);
  const euro = new Intl.NumberFormat(locale, { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 });
  // Intl has no long compact form for currencies ("€ 25 mln."), so the word comes from the dictionary.
  const euroMillions = (amount: number) => `${euro.format(amount / 1_000_000)} ${dict[lang].million}`;

  return {
    ...Object.fromEntries((Object.keys(routes) as RouteKey[]).map((key) => [key, href(key, lang)])),
    units: number.format(stats.unitsBought),
    municipalities: number.format(stats.municipalities),
    hours: number.format(stats.offerHours),
    weeks: number.format(stats.avgWeeksToClose),
    maxUnits: number.format(stats.maxUnits),
    minDeal: euro.format(stats.minDealEuro),
    maxDeal: euroMillions(stats.maxDealEuro),
    founded: String(company.founded),
  };
}

/**
 * The FAQ of the site, grouped, with resolved answers. Single source for the FAQ page,
 * its FAQPage JSON-LD and /llms-full.txt. Throws on a {token} it does not know.
 */
export function getFaqGroups(lang: Lang): FaqGroup[] {
  const tokens = faqTokens(lang);
  const fill = (text: string) =>
    text.replace(/\{(\w+)\}/g, (token, key: string) => {
      if (!Object.hasOwn(tokens, key)) throw new Error(`faq (${lang}): unknown token ${token}`);
      return tokens[key];
    });

  return dict[lang].groups.map((group) => ({
    id: group.id,
    title: group.title,
    items: group.items.map((item) => ({ q: item.q, a: fill(item.a) })),
  }));
}
