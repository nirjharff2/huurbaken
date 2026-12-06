import type { Lang } from '@/i18n/config';
import { company } from '@/data/company';

const hours = company.stats.offerHours;

const nl = {
  meta: {
    title: 'Contact met Huurbaken: bellen, mailen of bod aanvragen',
    description:
      'Neem contact op met Huurbaken over de verkoop van uw verhuurde woning. Bel of mail ons team in Arnhem en Keulen. U krijgt binnen één werkdag antwoord.',
  },
  hero: {
    eyebrow: 'Contact',
    title: 'Neem contact op met Huurbaken',
    lead: 'Wij spreken Nederlands, Duits en Engels en reageren binnen één werkdag. Kies de weg die u het beste past.',
  },
  channels: {
    eyebrow: 'Direct contact',
    title: 'Hoe bereikt u Huurbaken het snelst?',
    lead: `Het snelst gaat het via het aanvraagformulier: dan heeft Huurbaken meteen de gegevens die nodig zijn voor een indicatief bod binnen ${hours} uur. Hebt u eerst een vraag, bel of mail ons dan. U krijgt binnen één werkdag antwoord.`,
    call: {
      title: 'Bellen',
      text: 'U krijgt direct iemand van ons aankoopteam aan de lijn, geen keuzemenu.',
    },
    mail: {
      title: 'Mailen',
      text: 'Stuur uw vraag of uw stukken per e-mail. Wij antwoorden binnen één werkdag.',
    },
    offer: {
      title: 'Een bod aanvragen',
      text: `De snelste weg voor eigenaren: twee minuten invullen, binnen ${hours} uur een indicatief bod.`,
    },
  },
  who: {
    eyebrow: 'Uw aanspreekpunt',
    title: 'Wie spreekt u?',
    lead: 'Bij Huurbaken krijgt u een vast aanspreekpunt. Eigenaren spreken met ons aankoopteam, huurders met ons huurderscontact.',
    owners: {
      label: 'Voor eigenaren',
      text: 'Marieke en haar team beoordelen uw vastgoed, stellen het bod op en begeleiden de verkoop tot en met de overdracht bij de notaris.',
      mailLabel: 'Mail het aankoopteam',
    },
    tenants: {
      label: 'Voor huurders',
      text: 'Woont u in een woning die Huurbaken koopt of heeft gekocht? Sanne beantwoordt uw vragen over huur, borg en onderhoud. Uw huurcontract verandert niet.',
      linkLabel: 'Informatie voor huurders',
      mailLabel: 'Mail het huurderscontact',
    },
  },
  offices: {
    eyebrow: 'Kantoren',
    title: 'Waar is Huurbaken gevestigd?',
    lead: 'Huurbaken GmbH is gevestigd in Keulen en heeft een Nederlands kantoor in Arnhem. Vanuit Arnhem bezoekt ons team vastgoed in heel Nederland.',
    nlOffice: 'Kantoor Nederland',
    hq: 'Hoofdkantoor',
    note: 'Bezoek uitsluitend op afspraak. Bel of mail ons vooraf, dan hebben wij uw stukken bij de hand.',
  },
};

const en: typeof nl = {
  meta: {
    title: 'Contact Huurbaken: call, e-mail or request an offer',
    description:
      'Contact Huurbaken about selling your rented property in the Netherlands. Call or e-mail our team in Arnhem and Cologne. We reply within one working day.',
  },
  hero: {
    eyebrow: 'Contact',
    title: 'Get in touch with Huurbaken',
    lead: 'We speak Dutch, German and English and reply within one working day. Choose the route that suits you best.',
  },
  channels: {
    eyebrow: 'Direct contact',
    title: 'What is the fastest way to reach Huurbaken?',
    lead: `The request form is fastest: it gives Huurbaken the details needed for an indicative offer within ${hours} hours straight away. If you have a question first, call or e-mail us. You will have an answer within one working day.`,
    call: {
      title: 'Call us',
      text: 'You speak directly to someone from our acquisitions team, without a phone menu.',
    },
    mail: {
      title: 'E-mail us',
      text: 'Send your question or your documents by e-mail. We reply within one working day.',
    },
    offer: {
      title: 'Request an offer',
      text: `The fastest route for owners: two minutes to complete, an indicative offer within ${hours} hours.`,
    },
  },
  who: {
    eyebrow: 'Your point of contact',
    title: 'Who will you speak to?',
    lead: 'At Huurbaken you have one fixed point of contact. Owners speak to our acquisitions team, tenants to our tenant relations contact.',
    owners: {
      label: 'For owners',
      text: 'Marieke and her team assess your property, prepare the offer and guide the sale through to the transfer at the notary.',
      mailLabel: 'E-mail the acquisitions team',
    },
    tenants: {
      label: 'For tenants',
      text: 'Do you live in a home that Huurbaken is buying or has bought? Sanne answers your questions about rent, deposit and maintenance. Your lease does not change.',
      linkLabel: 'Information for tenants',
      mailLabel: 'E-mail tenant relations',
    },
  },
  offices: {
    eyebrow: 'Offices',
    title: 'Where is Huurbaken based?',
    lead: 'Huurbaken GmbH is based in Cologne and has a Dutch office in Arnhem. From Arnhem our team visits property across the Netherlands.',
    nlOffice: 'Dutch office',
    hq: 'Head office',
    note: 'Visits by appointment only. Call or e-mail us beforehand, so we have your documents to hand.',
  },
};

export default { nl, en } satisfies Record<Lang, typeof nl>;
