import type { APIRoute } from 'astro';
import { absoluteUrl } from '@/i18n/routes';
import { company } from '@/data/company';
import { articles, fictionalNote, keyFacts, OPTIONAL_PAGES, pageLink, PRIMARY_PAGES, summary } from '@/lib/llms';

/** https://llmstxt.org — a curated markdown map of the site for LLM-based search and assistants. */
export const GET: APIRoute = () => {
  const lines = [
    `# ${company.name}`,
    '',
    `> ${summary.en} ${fictionalNote.en}`,
    '',
    `The site is bilingual: Dutch (primary, at the root) and English (under /en/). Dutch summary: ${summary.nl}`,
    '',
    '## Key facts',
    ...keyFacts('en').map((fact) => `- ${fact}`),
    '',
    '## Pages (English)',
    ...PRIMARY_PAGES.map((key) => pageLink(key, 'en')),
    '',
    '## Insights (English)',
    ...articles('en').map((a) => `- [${a.title}](${a.url}): ${a.description}`),
    '',
    "## Pagina's (Nederlands)",
    ...PRIMARY_PAGES.map((key) => pageLink(key, 'nl')),
    '',
    '## Kennisbank (Nederlands)',
    ...articles('nl').map((a) => `- [${a.title}](${a.url}): ${a.description}`),
    '',
    '## Optional',
    `- [Full-text digest (llms-full.txt)](${absoluteUrl('/llms-full.txt')}): key facts, every FAQ answer and all knowledge-base articles in both languages`,
    ...OPTIONAL_PAGES.map((key) => pageLink(key, 'en')),
    `- [Sitemap](${absoluteUrl('/sitemap.xml')})`,
    '',
  ];
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
