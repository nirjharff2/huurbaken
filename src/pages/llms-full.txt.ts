import type { APIRoute } from 'astro';
import type { Lang } from '@/i18n/config';
import { absoluteUrl } from '@/i18n/routes';
import { company } from '@/data/company';
import { getFaqGroups } from '@/lib/faq';
import { articles, fictionalNote, keyFacts, OPTIONAL_PAGES, pageLink, PRIMARY_PAGES, summary } from '@/lib/llms';

/** FAQ answers are small, trusted HTML fragments (p, a, strong, em, ul/li): flatten them to markdown. */
function htmlToMarkdown(html: string): string {
  return html
    .replace(/<a\s[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/g, (_, url: string, text: string) => `[${text}](${new URL(url, import.meta.env.SITE).href})`)
    .replace(/<\/?(strong|b)(\s[^>]*)?>/g, '**')
    .replace(/<\/?(em|i)(\s[^>]*)?>/g, '*')
    .replace(/<li(\s[^>]*)?>/g, '- ')
    .replace(/<\/(p|li|ul|ol)>/g, '\n')
    .replace(/<[^>]+>/g, '')
    .replace(/&amp;/g, '&')
    .replace(/&nbsp;/g, ' ')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\n{2,}/g, '\n')
    .trim();
}

const labels = {
  en: { facts: 'Key facts (English)', faq: 'Frequently asked questions (English)', insights: 'Insights articles (English)', pages: 'Pages (English)', published: 'Published', updated: 'updated', short: 'In short' },
  nl: { facts: 'Belangrijkste feiten (Nederlands)', faq: 'Veelgestelde vragen (Nederlands)', insights: 'Kennisbankartikelen (Nederlands)', pages: "Pagina's (Nederlands)", published: 'Gepubliceerd', updated: 'bijgewerkt', short: 'Kort antwoord' },
} satisfies Record<Lang, Record<string, string>>;

function digest(lang: Lang): string[] {
  const l = labels[lang];
  return [
    `## ${l.facts}`,
    ...keyFacts(lang).map((fact) => `- ${fact}`),
    '',
    `## ${l.faq}`,
    ...getFaqGroups(lang).flatMap((group) => [
      `### ${group.title}`,
      ...group.items.flatMap((item) => [`#### ${item.q}`, htmlToMarkdown(item.a), '']),
    ]),
    `## ${l.insights}`,
    ...articles(lang).flatMap((article) => [
      `### ${article.title}`,
      `${article.url} · ${l.published} ${article.published}, ${l.updated} ${article.updated}`,
      '',
      ...(article.summary ? [`**${l.short}:** ${article.summary}`, ''] : []),
      // Article bodies start at h2: nest them under this h3. Drop the scroll wrappers around tables.
      article.body.replace(/^<\/?div[^>]*>\n?/gm, '').replace(/^(#{1,4}) /gm, '$1## '),
      '',
    ]),
    `## ${l.pages}`,
    ...[...PRIMARY_PAGES, ...OPTIONAL_PAGES].map((key) => pageLink(key, lang)),
    '',
  ];
}

/** Full-text companion to /llms.txt: facts, every FAQ answer and all articles, in both languages. */
export const GET: APIRoute = () => {
  const lines = [
    `# ${company.name}: full-text digest`,
    '',
    `> ${summary.en} ${fictionalNote.en}`,
    '',
    `Source: ${absoluteUrl('/')} (Dutch) and ${absoluteUrl('/en/')} (English). Index: ${absoluteUrl('/llms.txt')}`,
    '',
    ...digest('en'),
    ...digest('nl'),
  ];
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
