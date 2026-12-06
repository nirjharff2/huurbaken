import type { Lang } from '@/i18n/config';

const nl = {
  meta: {
    title: 'Colofon: bedrijfsgegevens en bronvermelding',
    description:
      'Colofon van Huurbaken GmbH: bedrijfsgegevens, directie, handelsregister en btw-nummer, plus aansprakelijkheid, auteursrecht en de bronnen van foto’s en letters.',
  },
  hero: {
    eyebrow: 'Colofon',
    title: 'Colofon',
    lead: 'Wie achter deze website staat, wat u van de inhoud mag verwachten en van wie de foto’s, lettertypen en bouwstenen zijn.',
  },
  company: {
    eyebrow: 'Bedrijfsgegevens',
    title: 'Wie staat er achter deze website?',
    lead: 'Deze website is van Huurbaken GmbH, gevestigd in Keulen, met een Nederlands kantoor in Arnhem.',
    noteTitle: 'Fictieve gegevens',
    note: 'Huurbaken is een fictief bedrijf. Namen, adressen, telefoonnummer, e-mailadres, registernummer en btw-nummer zijn voorbeeldgegevens voor deze demonstratie en verwijzen niet naar een bestaande onderneming of naar bestaande personen.',
    placeholder: 'Fictief voorbeeld',
    rows: {
      legalName: 'Bedrijfsnaam',
      hq: 'Hoofdkantoor',
      nlOffice: 'Kantoor Nederland',
      management: 'Vertegenwoordigd door',
      nlContact: 'Aanspreekpunt in Nederland',
      phone: 'Telefoon',
      email: 'E-mail',
      register: 'Handelsregister',
      vat: 'Btw-identificatienummer',
    },
  },
  legal: {
    eyebrow: 'Juridisch',
    liability: {
      title: 'Is Huurbaken aansprakelijk voor de inhoud?',
      text: 'Huurbaken stelt de inhoud van deze website met zorg samen, maar kan niet garanderen dat alle informatie op elk moment volledig, juist en actueel is. De informatie is algemeen van aard en is geen juridisch, fiscaal of financieel advies; voor websites van anderen waarnaar wij verwijzen, is alleen de beheerder van die website verantwoordelijk.',
    },
    copyright: {
      title: 'Van wie zijn de teksten en het ontwerp?',
      text: 'Teksten, ontwerp, logo en iconen van deze website zijn van Huurbaken GmbH en auteursrechtelijk beschermd. Overnemen mag alleen met schriftelijke toestemming.',
      brandBefore: 'Het logo gebruikt u volgens de richtlijnen op de pagina ',
      brandLink: 'Merk en logo',
      brandAfter: '. Voor de foto’s geldt de licentie van de makers, zie hieronder.',
      notice: 'Alle rechten voorbehouden.',
    },
  },
  credits: {
    eyebrow: 'Bronnen',
    title: 'Welke bronnen gebruikt deze website?',
    lead: 'Deze website is gebouwd met open bouwstenen en vrij te gebruiken foto’s. Hier staat van wie ze zijn.',
    items: [
      {
        title: 'Lettertypen',
        text: 'Fraunces voor koppen en Figtree voor lopende tekst. Beide vallen onder de SIL Open Font License 1.1 en worden door deze website zelf geleverd, zonder externe dienst.',
      },
      {
        title: 'Logo en iconen',
        text: 'Het logo, het beeldmerk en alle iconen zijn speciaal voor dit project getekend.',
      },
      {
        title: 'Techniek',
        text: 'Gebouwd met Astro en Tailwind CSS, als statische website zonder cookies, statistieken of onderdelen van derden.',
      },
    ],
    palette: {
      title: 'Kleurenpalet',
      text: 'De vier basiskleuren komen uit een palet van Color Hunt. Het amber van het baken is er voor Huurbaken aan toegevoegd.',
      link: 'Bekijk het palet op Color Hunt',
    },
    photos: {
      title: 'Foto’s',
      intro: 'Alle foto’s komen van Unsplash en zijn vrij te gebruiken onder de Unsplash-licentie. Met dank aan de fotografen.',
      by: 'Foto',
      source: 'Unsplash',
      sourceHidden: 'Bekijk deze foto op Unsplash',
    },
  },
};

const en: typeof nl = {
  meta: {
    title: 'Imprint and legal notice',
    description:
      'Imprint of Huurbaken GmbH: company details, management, commercial register and VAT ID, plus liability, copyright and credits for photos and typefaces.',
  },
  hero: {
    eyebrow: 'Legal notice',
    title: 'Imprint and legal notice',
    lead: 'Who is behind this website, what you may expect from its content, and who the photos, typefaces and building blocks belong to.',
  },
  company: {
    eyebrow: 'Company details',
    title: 'Who is behind this website?',
    lead: 'This website belongs to Huurbaken GmbH, based in Cologne, with a Dutch office in Arnhem.',
    noteTitle: 'Fictional details',
    note: 'Huurbaken is a fictional company. The names, addresses, phone number, e-mail address, register number and VAT ID are sample data for this demonstration and do not refer to an existing business or to real people.',
    placeholder: 'Fictional sample',
    rows: {
      legalName: 'Legal name',
      hq: 'Head office',
      nlOffice: 'Dutch office',
      management: 'Represented by',
      nlContact: 'Contact for the Netherlands',
      phone: 'Phone',
      email: 'E-mail',
      register: 'Commercial register',
      vat: 'VAT identification number',
    },
  },
  legal: {
    eyebrow: 'Legal',
    liability: {
      title: 'Is Huurbaken liable for the content?',
      text: 'Huurbaken compiles the content of this website with care, but cannot guarantee that all information is complete, correct and up to date at all times. The information is general in nature and is not legal, tax or financial advice; for other parties’ websites that we refer to, only the operator of that website is responsible.',
    },
    copyright: {
      title: 'Who owns the texts and the design?',
      text: 'The texts, design, logo and icons of this website belong to Huurbaken GmbH and are protected by copyright. Reuse requires written permission.',
      brandBefore: 'Use the logo as described on the ',
      brandLink: 'Brand and logo',
      brandAfter: ' page. The photos are covered by their makers’ licence, see below.',
      notice: 'All rights reserved.',
    },
  },
  credits: {
    eyebrow: 'Credits',
    title: 'Which sources does this website use?',
    lead: 'This website is built with open building blocks and photos that are free to use. This is who they belong to.',
    items: [
      {
        title: 'Typefaces',
        text: 'Fraunces for headings and Figtree for body text. Both are licensed under the SIL Open Font License 1.1 and served by this website itself, without an external service.',
      },
      {
        title: 'Logo and icons',
        text: 'The logo, the mark and all icons were drawn specially for this project.',
      },
      {
        title: 'Technology',
        text: 'Built with Astro and Tailwind CSS, as a static website without cookies, analytics or third-party elements.',
      },
    ],
    palette: {
      title: 'Colour palette',
      text: 'The four base colours come from a Color Hunt palette. The amber of the beacon was added for Huurbaken.',
      link: 'View the palette on Color Hunt',
    },
    photos: {
      title: 'Photos',
      intro: 'All photos come from Unsplash and are free to use under the Unsplash License. With thanks to the photographers.',
      by: 'Photo',
      source: 'Unsplash',
      sourceHidden: 'View this photo on Unsplash',
    },
  },
};

export default { nl, en } satisfies Record<Lang, typeof nl>;
