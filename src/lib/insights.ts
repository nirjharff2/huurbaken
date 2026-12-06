import { getCollection, type CollectionEntry } from 'astro:content';
import { isLang, type Lang } from '@/i18n/config';
import { insightPath, withBase } from '@/i18n/routes';

export type Insight = CollectionEntry<'insights'>;

/** Entry ids are "<lang>/<slug>". */
function parts(entry: Insight): [Lang, string] {
  const [lang = '', slug = ''] = entry.id.split('/');
  if (!isLang(lang) || !slug) throw new Error(`Unexpected insights entry id "${entry.id}"`);
  return [lang, slug];
}

export const insightLang = (entry: Insight): Lang => parts(entry)[0];
export const insightSlug = (entry: Insight): string => parts(entry)[1];

/** Site-relative path of an article (no deploy base). */
export const insightSitePath = (entry: Insight): string => insightPath(...parts(entry));

/** Ready-to-use href of an article, deploy base included. */
export const insightHref = (entry: Insight): string => withBase(insightSitePath(entry));

/** YYYY-MM-DD for <time datetime> and JSON-LD. */
export const isoDate = (date: Date): string => date.toISOString().slice(0, 10);

/** All articles of one language, newest first. */
export async function getInsights(lang: Lang): Promise<Insight[]> {
  const entries: Insight[] = await getCollection('insights', (entry: Insight) => entry.id.startsWith(`${lang}/`));
  return entries.sort((a, b) => b.data.published.valueOf() - a.data.published.valueOf());
}

/** The same article in the other language, if it exists. */
export async function getTranslation(entry: Insight): Promise<Insight | undefined> {
  const lang = insightLang(entry);
  const entries: Insight[] = await getCollection(
    'insights',
    (other: Insight) => other.data.translationKey === entry.data.translationKey && !other.id.startsWith(`${lang}/`),
  );
  return entries[0];
}
