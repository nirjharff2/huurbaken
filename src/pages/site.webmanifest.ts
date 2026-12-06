import type { APIRoute } from 'astro';
import { company } from '@/data/company';
import { DEFAULT_LANG, HTML_LANG } from '@/i18n/config';
import { withBase } from '@/i18n/routes';
import { ui } from '@/i18n/ui';

export const GET: APIRoute = () => {
  const manifest = {
    name: `${company.name}: ${ui[DEFAULT_LANG].meta.tagline}`,
    short_name: company.name,
    description: ui[DEFAULT_LANG].meta.description,
    lang: HTML_LANG[DEFAULT_LANG],
    dir: 'ltr',
    start_url: withBase('/'),
    scope: withBase('/'),
    display: 'browser',
    background_color: '#F9F3EF',
    theme_color: '#1B3C53',
    icons: [
      { src: withBase('/icons/icon-192.png'), sizes: '192x192', type: 'image/png', purpose: 'any' },
      { src: withBase('/icons/icon-512.png'), sizes: '512x512', type: 'image/png', purpose: 'any' },
      { src: withBase('/icons/icon-maskable-512.png'), sizes: '512x512', type: 'image/png', purpose: 'maskable' },
    ],
  };

  return new Response(JSON.stringify(manifest, null, 2), {
    headers: { 'Content-Type': 'application/manifest+json; charset=utf-8' },
  });
};
