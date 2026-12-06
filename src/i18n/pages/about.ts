import type { Lang } from '@/i18n/config';

/** "About us" page. Body tokens in braces ({year}, {units}, {municipalities}, {weeks}) are filled from `company` in the view; `meta` is literal. */
const nl = {
  meta: {
    title: 'Over Huurbaken: koper van verhuurd vastgoed sinds 2014',
    description:
      'Verhuurd vastgoed verkopen aan een vaste partij: Huurbaken GmbH uit Keulen koopt sinds 2014 verhuurde woningen in Nederland om ze te houden. Maak kennis.',
  },
  hero: {
    eyebrow: 'Over ons',
    title: 'Een vaste koers in verhuurd vastgoed',
    lead: 'Huurbaken is een Duitse vastgoedbelegger uit Keulen. Sinds {year} kopen wij verhuurde woningen en gebouwen in Nederland, rechtstreeks van de eigenaar, om ze te houden.',
    secondary: 'Zo werkt het',
  },
  story: {
    eyebrow: 'Ons verhaal',
    title: 'Wie is Huurbaken?',
    answer:
      'Huurbaken GmbH is een Duitse vastgoedbelegger, opgericht in {year} in Keulen. Huurbaken koopt verhuurde woningen en gebouwen in Nederland rechtstreeks van de eigenaar en in verhuurde staat: de huurders blijven wonen. Huurbaken koopt met eigen middelen en om te houden, niet om door te verkopen.',
    paragraphs: [
      'Het begon met een eenvoudige overtuiging: een goed verhuurde woning is een bezit voor tientallen jaren, geen handelswaar. Vanuit Keulen ligt Nederland dichtbij, en de huurcultuur is er vertrouwd. Mensen wonen er lang in hun huis en huurders zijn goed beschermd. Daarom kochten wij al vroeg over de grens.',
      'Inmiddels werkt ons Nederlandse team vanuit Arnhem. Daar worden aankopen voorbereid, bezichtigingen gepland en huurders te woord gestaan. Tot nu toe kocht Huurbaken ruim {units} woningen in {municipalities} Nederlandse gemeenten. Wat wij kopen, beheren en onderhouden wij zelf.',
    ],
    nameLabel: 'Over de naam',
    nameTitle: 'huur + baken',
    name: 'Een baken is een vast punt waarop u kunt koersen. Dat willen wij zijn voor eigenaren die hun verhuurde woning willen verkopen: duidelijk over het bod, vast in de afspraak.',
  },
  stats: {
    title: 'Huurbaken in cijfers',
    founded: { label: 'opgericht', note: 'in Keulen' },
    units: { label: 'woningen gekocht', note: 'allemaal in verhuurde staat' },
    municipalities: { label: 'gemeenten', note: 'verspreid over Nederland' },
    weeks: { unit: 'weken', label: 'gemiddeld tot overdracht', note: 'van eerste contact tot notaris' },
  },
  values: {
    eyebrow: 'Waar wij voor staan',
    title: 'Waar kunt u bij Huurbaken op rekenen?',
    lead: 'Op vier dingen, bij elke aankoop. Ze gelden voor een enkel appartement net zo goed als voor een complex.',
    items: [
      {
        title: 'Vaste koers',
        text: 'Wat wij bieden, betalen wij. Het definitieve bod is het bedrag dat u ontvangt; aan de notaristafel wordt niet opnieuw onderhandeld.',
      },
      {
        title: 'Helder',
        text: 'Eén bod, met uitleg over hoe het tot stand komt, in gewone taal. Zonder financieringsvoorbehoud en zonder kosten voor u.',
      },
      {
        title: 'Zorg voor huurders',
        text: 'Huurcontract, huurprijs en waarborgsom lopen ongewijzigd door. Huurders krijgen één vast aanspreekpunt.',
      },
      {
        title: 'Lange adem',
        text: 'Wij kopen om te houden. Wat wij kopen, beheren en onderhouden wij zelf, jaar na jaar.',
      },
    ],
    tenantsLink: 'Lees wat er voor huurders verandert',
  },
  german: {
    eyebrow: 'Een eerlijk antwoord',
    title: 'Waarom een Duitse koper?',
    answer:
      'Omdat Huurbaken met eigen middelen en voor de lange termijn koopt. Er beslist geen bank mee, dus het bod kent geen financieringsvoorbehoud. En huurbescherming is voor ons vertrouwd terrein: ook het Duitse recht kent de regel dat een verkoop de huur niet beëindigt. U spreekt gewoon Nederlands met ons, en de overdracht vindt plaats bij een Nederlandse notaris.',
    reasons: [
      {
        title: 'Kapitaal voor de lange termijn',
        text: 'Wij rekenen in tientallen jaren, niet in kwartalen. Een verhuurde woning met een vaste huurder past daarbij.',
      },
      {
        title: 'Aankoop met eigen middelen',
        text: 'Geen financieringsvoorbehoud. U ontvangt de koopsom op de dag van overdracht bij de notaris.',
      },
      {
        title: 'Gewend aan sterke huurbescherming',
        text: 'In Duitsland geldt ‘Kauf bricht nicht Miete’ (§\u00a0566 BGB): hetzelfde principe als het Nederlandse ‘koop breekt geen huur’ (artikel\u00a07:226 BW).',
      },
      {
        title: 'Nederlands team, Nederlandse notaris',
        text: 'Uw aanspreekpunten werken vanuit Arnhem en spreken Nederlands. De overdracht vindt plaats bij een notaris in Nederland.',
      },
    ],
  },
  team: {
    eyebrow: 'Het team',
    title: 'Met wie krijgt u te maken?',
    lead: 'Met een klein, vast team. Van het eerste bod tot de overdracht bij de notaris houdt u dezelfde aanspreekpunten.',
    bios: {
      JB: 'Leidt Huurbaken vanuit Keulen en bewaakt de koers: kopen om te houden.',
      MD: 'Beoordeelt elke aanvraag en begeleidt u van het eerste bod tot de overdracht bij de notaris.',
      LH: 'Zorgt dat wat wij kopen goed onderhouden blijft, ook jaren na de aankoop.',
      SW: 'Vast aanspreekpunt voor huurders, voor vragen en reparaties, vanaf de dag van overdracht.',
    },
  },
  offices: {
    eyebrow: 'Kantoren',
    title: 'Waar zit Huurbaken?',
    lead: 'Het hoofdkantoor van Huurbaken is gevestigd in Keulen. Het Nederlandse team werkt vanuit Arnhem.',
    hq: 'Hoofdkantoor',
    nlOffice: 'Kantoor Nederland',
    contactTitle: 'Bereikbaar',
    languagesLabel: 'Wij spreken',
    contactLink: 'Alle contactgegevens',
  },
};

const en: typeof nl = {
  meta: {
    title: 'About Huurbaken: buyer of rented property since 2014',
    description:
      'Sell rented property in the Netherlands to a steady buyer: Huurbaken GmbH of Cologne has bought tenanted homes since 2014, to keep them. Meet the team.',
  },
  hero: {
    eyebrow: 'About us',
    title: 'A steady course in rented property',
    lead: 'Huurbaken is a German property investor based in Cologne. Since {year} we have been buying rented homes and buildings in the Netherlands, directly from their owners, to keep them.',
    secondary: 'How it works',
  },
  story: {
    eyebrow: 'Our story',
    title: 'Who is Huurbaken?',
    answer:
      'Huurbaken GmbH is a German property investor, founded in Cologne in {year}. Huurbaken buys rented homes and buildings in the Netherlands directly from their owners and in rented state: the tenants stay. Huurbaken buys with its own funds and to keep, not to sell on.',
    paragraphs: [
      'It began with a simple conviction: a well-let home is something you own for decades, not something you trade. From Cologne the Netherlands is close by, and its rental culture is familiar. People live in their homes for a long time and tenants are well protected. So we started buying across the border early on.',
      'Today our Dutch team works from Arnhem. That is where purchases are prepared, viewings are planned and tenants get their answers. So far Huurbaken has bought more than {units} homes in {municipalities} Dutch municipalities. What we buy, we manage and maintain ourselves.',
    ],
    nameLabel: 'About the name',
    nameTitle: 'huur + baken',
    name: 'Huur is Dutch for rent; a baken is a beacon, a fixed point you can steer by. That is what we want to be for owners who wish to sell their rented property: clear about the offer, firm in what we agree.',
  },
  stats: {
    title: 'Huurbaken in figures',
    founded: { label: 'founded', note: 'in Cologne' },
    units: { label: 'homes bought', note: 'all in rented state' },
    municipalities: { label: 'municipalities', note: 'across the Netherlands' },
    weeks: { unit: 'weeks', label: 'on average to transfer', note: 'from first contact to notary' },
  },
  values: {
    eyebrow: 'What we stand for',
    title: 'What can you count on with Huurbaken?',
    lead: 'Four things, with every purchase. They apply to a single apartment just as much as to a whole complex.',
    items: [
      {
        title: 'A steady course',
        text: 'What we offer is what we pay. The final offer is the amount you receive; there is no renegotiation at the notary’s table.',
      },
      {
        title: 'Clear',
        text: 'One offer, with an explanation of how we arrived at it, in plain language. No financing condition and no costs for you.',
      },
      {
        title: 'Care for tenants',
        text: 'Tenancy agreement, rent and deposit continue unchanged. Tenants get one fixed point of contact.',
      },
      {
        title: 'The long view',
        text: 'We buy to keep. What we buy, we manage and maintain ourselves, year after year.',
      },
    ],
    tenantsLink: 'Read what changes for tenants',
  },
  german: {
    eyebrow: 'An honest answer',
    title: 'Why a German buyer?',
    answer:
      'Because Huurbaken buys with its own funds and for the long term. No bank has a say, so the offer carries no financing condition. And tenant protection is familiar ground: German law, too, holds that a sale does not end a tenancy. You deal with us in Dutch or English, and the transfer takes place at a Dutch civil-law notary.',
    reasons: [
      {
        title: 'Long-term capital',
        text: 'We think in decades, not in quarters. A rented home with a settled tenant fits that.',
      },
      {
        title: 'Purchases from our own funds',
        text: 'No financing condition. You receive the purchase price on the day of transfer at the notary.',
      },
      {
        title: 'Used to strong tenant protection',
        text: 'Germany has ‘Kauf bricht nicht Miete’ (§\u00a0566 BGB): the same principle as the Dutch ‘koop breekt geen huur’ (article\u00a07:226 of the Dutch Civil Code).',
      },
      {
        title: 'Dutch team, Dutch notary',
        text: 'Your contacts work from Arnhem and speak Dutch and English. The transfer takes place at a civil-law notary in the Netherlands.',
      },
    ],
  },
  team: {
    eyebrow: 'The team',
    title: 'Who will you be dealing with?',
    lead: 'A small, steady team. You keep the same contacts from the first offer to the transfer at the notary.',
    bios: {
      JB: 'Leads Huurbaken from Cologne and keeps it on course: buying to keep.',
      MD: 'Assesses every request and guides you from the first offer to the transfer at the notary.',
      LH: 'Makes sure that what we buy stays well maintained, even years after the purchase.',
      SW: 'Fixed point of contact for tenants, for questions and repairs, from the day of transfer.',
    },
  },
  offices: {
    eyebrow: 'Offices',
    title: 'Where is Huurbaken based?',
    lead: 'Huurbaken’s head office is in Cologne. The Dutch team works from Arnhem.',
    hq: 'Head office',
    nlOffice: 'Dutch office',
    contactTitle: 'Contact',
    languagesLabel: 'We speak',
    contactLink: 'All contact details',
  },
};

export default { nl, en } satisfies Record<Lang, typeof nl>;
