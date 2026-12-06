import type { Lang } from '@/i18n/config';
import { company } from '@/data/company';
import { href } from '@/i18n/routes';

const hours = company.stats.offerHours;
const weeks = company.stats.avgWeeksToClose;

const nl = {
  meta: {
    title: 'Verhuurde woning verkopen: vraag een bod aan',
    description: `Verhuurde woning verkopen? Vraag in twee minuten een vrijblijvend bod aan. Huurbaken stuurt u binnen ${hours} uur een indicatief bod. Gratis, zonder makelaarskosten.`,
  },
  hero: {
    eyebrow: 'Gratis en vrijblijvend',
    title: 'Vraag een vrijblijvend bod aan',
    lead: `Twee minuten invullen, binnen ${hours} uur een indicatief bod op uw verhuurde vastgoed.`,
  },
  aside: {
    label: 'Na uw aanvraag',
    nextTitle: 'Wat gebeurt er daarna?',
    steps: [
      {
        title: 'Wij bevestigen uw gegevens',
        text: 'Binnen één werkdag bellen of mailen wij u om uw gegevens te bevestigen.',
      },
      {
        title: 'U ontvangt een indicatief bod',
        text: `Binnen ${hours} uur, schriftelijk en gebaseerd op huur, ligging en staat.`,
      },
      {
        title: 'U beslist',
        text: 'Geen verplichtingen. U neemt de tijd die u nodig hebt.',
      },
    ],
    promisesTitle: 'Waar u op kunt rekenen',
    promises: [
      'Gratis en vrijblijvend',
      'Geen makelaarskosten',
      'Uw huurders blijven wonen',
      'Discreet, niet op woningsites',
    ],
    contact: {
      title: 'Liever eerst even overleggen?',
      text: 'Marieke en haar team beantwoorden uw vragen in het Nederlands, Duits of Engels.',
      phoneLabel: 'Telefoon',
      emailLabel: 'E-mail',
      hoursLabel: 'Bereikbaar',
    },
    testimonial: {
      quote: `Ik zag op tegen bezichtigingen en onrust bij mijn huurders. Na twee dagen lag er een helder bod, ${weeks} weken later zaten we bij de notaris.`,
      name: 'De heer R. Postma',
      detail: 'Verkocht drie verhuurde appartementen',
      initials: 'RP',
    },
  },
  indicator: {
    eyebrow: 'Liever eerst rekenen?',
  },
  faq: {
    eyebrow: 'Over uw aanvraag',
    title: 'Drie vragen die eigenaren vooraf stellen',
    lead: 'Staat uw vraag er niet bij? Alle antwoorden vindt u bij de veelgestelde vragen.',
    allLabel: 'Alle veelgestelde vragen',
    items: [
      {
        q: 'Welke gegevens heb ik nodig voor een aanvraag?',
        a: '<p>Voor een aanvraag hebt u alleen het type vastgoed, de plaats of postcode, het aantal woningen en uw contactgegevens nodig. De kale maandhuur is optioneel, maar maakt het indicatieve bod nauwkeuriger. Huurcontracten, energielabels en andere stukken vraagt Huurbaken pas op als u na het bod verder wilt.</p>',
      },
      {
        q: 'Wat gebeurt er met mijn gegevens?',
        a: `<p>Huurbaken gebruikt uw gegevens alleen om het bod voor te bereiden en contact met u op te nemen. Wij verkopen ze niet en delen ze niet met makelaars of andere partijen. Uw huurders horen niets over uw aanvraag. Meer leest u in onze <a class="link" href="${href('privacy', 'nl')}">privacyverklaring</a>.</p>`,
      },
      {
        q: 'Ben ik ergens aan gebonden als ik een bod aanvraag?',
        a: '<p>Nee. De aanvraag en het indicatieve bod van Huurbaken zijn gratis en vrijblijvend. U bent pas gebonden wanneer u een koopovereenkomst ondertekent. Tot dat moment kunt u zonder kosten en zonder opgaaf van reden stoppen.</p>',
      },
    ],
  },
};

const en: typeof nl = {
  meta: {
    title: 'Sell rented property in the Netherlands: request an offer',
    description: `Sell rented property in the Netherlands: request an offer in two minutes. Huurbaken sends an indicative offer within ${hours} hours. Free, no estate agent fees.`,
  },
  hero: {
    eyebrow: 'Free and without obligation',
    title: 'Request a no-obligation offer',
    lead: `Two minutes to complete, an indicative offer for your rented property within ${hours} hours.`,
  },
  aside: {
    label: 'After your request',
    nextTitle: 'What happens next?',
    steps: [
      {
        title: 'We confirm your details',
        text: 'We call or e-mail you within one working day to confirm your details.',
      },
      {
        title: 'You receive an indicative offer',
        text: `Within ${hours} hours, in writing and based on rent, location and condition.`,
      },
      {
        title: 'You decide',
        text: 'No obligations. You take the time you need.',
      },
    ],
    promisesTitle: 'What you can count on',
    promises: [
      'Free and without obligation',
      'No estate agent fees',
      'Your tenants stay in their homes',
      'Discreet, never on property portals',
    ],
    contact: {
      title: 'Prefer to talk first?',
      text: 'Marieke and her team answer your questions in Dutch, German or English.',
      phoneLabel: 'Phone',
      emailLabel: 'E-mail',
      hoursLabel: 'Hours',
    },
    testimonial: {
      quote: `I was dreading viewings and unrest among my tenants. After two days I had a clear offer, and ${weeks} weeks later we were at the notary.`,
      name: 'Mr R. Postma',
      detail: 'Sold three rented apartments',
      initials: 'RP',
    },
  },
  indicator: {
    eyebrow: 'Prefer to run the numbers first?',
  },
  faq: {
    eyebrow: 'About your request',
    title: 'Three questions owners ask beforehand',
    lead: 'Is your question not listed? You will find every answer in the frequently asked questions.',
    allLabel: 'All frequently asked questions',
    items: [
      {
        q: 'What information do I need for a request?',
        a: '<p>For a request you only need the type of property, the town or postcode, the number of homes and your contact details. The monthly basic rent is optional, but makes the indicative offer more precise. Huurbaken asks for leases, energy labels and other documents only if you want to continue after the offer.</p>',
      },
      {
        q: 'What happens to my details?',
        a: `<p>Huurbaken uses your details only to prepare the offer and to contact you. We do not sell them and do not share them with estate agents or other parties. Your tenants hear nothing about your request. Read more in our <a class="link" href="${href('privacy', 'en')}">privacy statement</a>.</p>`,
      },
      {
        q: 'Am I committed to anything when I request an offer?',
        a: '<p>No. The request and the indicative offer from Huurbaken are free and without obligation. You are only committed once you sign a purchase agreement. Until then you can stop at no cost and without giving a reason.</p>',
      },
    ],
  },
};

export default { nl, en } satisfies Record<Lang, typeof nl>;
