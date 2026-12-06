import type { Lang } from '@/i18n/config';

const nl = {
  meta: {
    title: 'Kennisbank: verhuurd vastgoed verkopen',
    description:
      'Verhuurd vastgoed verkopen begint met goede informatie. Heldere artikelen over verkooproutes, de positie van uw huurder en de waarde van een verhuurde woning.',
  },
  hero: {
    eyebrow: 'Kennisbank',
    title: 'Kennisbank: verhuurd vastgoed verkopen',
    lead: 'Wie een verhuurde woning wil verkopen, heeft eerst antwoorden nodig. Welke routes zijn er, wat verandert er voor de huurder en hoe komt een prijs tot stand? Hier leest u het rustig na, zonder vakjargon.',
    secondary: 'Zo werkt het',
  },
  index: {
    featuredLabel: 'Uitgelicht',
    moreEyebrow: 'Verder lezen',
    moreTitle: 'Meer over verkopen in verhuurde staat',
    aboutTitle: 'Hoe wij deze artikelen schrijven',
    aboutText:
      'Huurbaken koopt sinds 2014 verhuurde woningen en gebouwen in Nederland. In de kennisbank leggen wij uit wat wij in die praktijk dagelijks tegenkomen. De artikelen zijn algemeen van aard en vervangen geen advies van een notaris, advocaat of belastingadviseur.',
    principles: [
      'Eerst het antwoord, daarna de toelichting',
      'Vaktermen leggen wij uit bij het eerste gebruik',
      'Geen verzonnen cijfers of marktvoorspellingen',
      'Elk artikel vermeldt wanneer het is bijgewerkt',
    ],
  },
  card: {
    read: 'Lees het artikel',
    minutes: (n: number) => `${n} min leestijd`,
  },
  article: {
    updated: 'Bijgewerkt op',
    by: 'Door',
    publisher: 'Huurbaken',
    takeawaysTitle: 'In het kort',
    ctaTitle: 'Benieuwd wat uw verhuurde woning waard is?',
    ctaText: 'U ontvangt binnen 48 uur een indicatief bod. Gratis en vrijblijvend, uw huurder blijft wonen.',
    disclaimer: 'Dit artikel bevat algemene informatie en is geen juridisch of fiscaal advies.',
    relatedEyebrow: 'Lees ook',
    relatedTitle: 'Meer uit de kennisbank',
    allArticles: 'Alle artikelen',
  },
};

const en: typeof nl = {
  meta: {
    title: 'Insights: selling rented property',
    description:
      'Sell rented property in the Netherlands with a clear view. Plain articles on the routes to a sale, your tenant’s position and how a tenanted home is valued.',
  },
  hero: {
    eyebrow: 'Insights',
    title: 'Insights: selling rented property',
    lead: 'Before you sell a tenanted home, you need answers. Which routes are open, what changes for the tenant and how is a price arrived at? Read it here at your own pace, without the jargon.',
    secondary: 'How it works',
  },
  index: {
    featuredLabel: 'Featured',
    moreEyebrow: 'Further reading',
    moreTitle: 'More on selling with the tenant in place',
    aboutTitle: 'How we write these articles',
    aboutText:
      'Huurbaken has been buying rented homes and buildings in the Netherlands since 2014. In these articles we explain what we come across in that work every day. They are general in nature and do not replace advice from a civil-law notary, lawyer or tax adviser.',
    principles: [
      'The answer first, the detail after',
      'Dutch terms are explained on first use',
      'No invented figures or market forecasts',
      'Every article states when it was last updated',
    ],
  },
  card: {
    read: 'Read the article',
    minutes: (n: number) => `${n} min read`,
  },
  article: {
    updated: 'Updated on',
    by: 'By',
    publisher: 'Huurbaken',
    takeawaysTitle: 'Key points',
    ctaTitle: 'Curious what your rented property is worth?',
    ctaText: 'You receive an indicative offer within 48 hours. Free and without obligation, and your tenant stays.',
    disclaimer: 'This article is general information, not legal or tax advice.',
    relatedEyebrow: 'Read next',
    relatedTitle: 'More from our insights',
    allArticles: 'All articles',
  },
};

export default { nl, en } satisfies Record<Lang, typeof nl>;
