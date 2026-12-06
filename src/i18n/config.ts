export const LANGS = ['nl', 'en'] as const;
export type Lang = (typeof LANGS)[number];

/** Dutch is the primary market language and lives at the site root; English lives under /en/. */
export const DEFAULT_LANG: Lang = 'nl';

/** Value for <html lang> and hreflang. */
export const HTML_LANG: Record<Lang, string> = { nl: 'nl', en: 'en' };
export const OG_LOCALE: Record<Lang, string> = { nl: 'nl_NL', en: 'en_GB' };
/** BCP 47 tag for Intl formatting (numbers, dates, currency). */
export const INTL_LOCALE: Record<Lang, string> = { nl: 'nl-NL', en: 'en-GB' };
export const LANG_LABEL: Record<Lang, string> = { nl: 'Nederlands', en: 'English' };

export const otherLang = (lang: Lang): Lang => (lang === 'nl' ? 'en' : 'nl');
export const isLang = (value: unknown): value is Lang =>
  typeof value === 'string' && (LANGS as readonly string[]).includes(value);
