import type { Lang } from '@/i18n/config';

/**
 * Privacy statement. Strings in `paragraphs`, `list` and `after` are HTML.
 * Tokens filled by the view from `company`: {legalName}, {address}, {email} (mailto link).
 */
type PrivacySection = {
  id: string;
  title: string;
  paragraphs: string[];
  list?: string[];
  after?: string[];
};

const nlSections: PrivacySection[] = [
  {
    id: 'verantwoordelijke',
    title: 'Wie is verantwoordelijk voor uw gegevens?',
    paragraphs: [
      'Verantwoordelijk voor de verwerking van uw persoonsgegevens is {legalName}, {address}. Huurbaken beslist waarvoor de gegevens worden gebruikt en is uw aanspreekpunt voor alle vragen hierover.',
      'U bereikt ons via {email}.',
    ],
  },
  {
    id: 'gegevens',
    title: 'Welke gegevens verzamelt Huurbaken?',
    paragraphs: [
      'Huurbaken verzamelt alleen de gegevens die u zelf invult in het aanvraagformulier. Wie de website bekijkt zonder het formulier te versturen, laat bij Huurbaken geen persoonsgegevens achter.',
      'Met het formulier ontvangen wij:',
    ],
    list: [
      'het soort object: appartement, woonhuis, gebouw met meerdere woningen, winkel met bovenwoningen of portefeuille;',
      'de plaats of postcode van het object;',
      'het aantal woningen;',
      'de maandhuur, als u die invult;',
      'uw naam en e-mailadres;',
      'uw telefoonnummer, als u dat invult;',
      'uw voorkeur voor contact per telefoon of e-mail;',
      'uw bericht, als u iets toelicht;',
      'de pagina waarop en de taal waarin u het formulier verstuurde, en uw akkoord dat wij contact met u opnemen.',
    ],
    after: [
      'Wij vragen niet om een burgerservicenummer, bankgegevens of gegevens over uw huurders. Zet die ook niet in het berichtveld.',
    ],
  },
  {
    id: 'doel',
    title: 'Waarvoor gebruikt Huurbaken uw gegevens, en op welke grondslag?',
    paragraphs: [
      'Huurbaken gebruikt uw gegevens voor twee dingen: een indicatief bod op uw verhuurde woning of gebouw voorbereiden, en daarover contact met u opnemen. Voor niets anders.',
      'De grondslag is tweeledig. U vraagt ons zelf om een bod: de verwerking is nodig om op uw verzoek stappen te zetten die aan een overeenkomst voorafgaan (artikel 6, eerste lid, onder b, van de AVG). Daarnaast geeft u bij het versturen van het formulier toestemming om contact met u op te nemen (artikel 6, eerste lid, onder a, van de AVG).',
      'Huurbaken verkoopt uw gegevens niet, gebruikt ze niet voor reclame, neemt geen geautomatiseerde besluiten over u en maakt geen profielen.',
    ],
  },
  {
    id: 'ontvangers',
    title: 'Wie ontvangt uw gegevens?',
    paragraphs: ['Naast Huurbaken komen uw gegevens bij twee partijen terecht. Meer zijn er niet.'],
    list: [
      '<strong>Een externe formulierdienst.</strong> Uw browser stuurt het formulier rechtstreeks naar deze dienst, die uw inzending als e-mail doorstuurt naar Huurbaken. De dienst werkt als verwerker: in opdracht van Huurbaken en alleen voor dit doel.',
      '<strong>De hostingpartij.</strong> Deze website bestaat uit statische bestanden en wordt gehost op GitHub Pages. De servers van GitHub leggen bij elk bezoek technische gegevens vast, zoals uw IP-adres, om de dienst te leveren en te beveiligen. GitHub is gevestigd in de Verenigde Staten, dus deze gegevens kunnen daar worden verwerkt. Huurbaken heeft geen toegang tot deze logbestanden.',
    ],
    after: [
      'Binnen Huurbaken zien alleen de medewerkers die uw aanvraag behandelen uw gegevens.',
    ],
  },
  {
    id: 'cookies',
    title: 'Gebruikt deze website cookies of tracking?',
    paragraphs: [
      'Nee. Deze website plaatst geen cookies en slaat niets op in uw browser. Er draait geen statistiekprogramma, er zijn geen trackingpixels en er worden geen video’s, kaarten of andere onderdelen van derden ingeladen.',
      'Ook de lettertypen komen van deze website zelf: uw browser haalt ze niet op bij een externe dienst. Omdat er niets te kiezen valt, ziet u op deze website geen cookiemelding.',
    ],
  },
  {
    id: 'bewaartermijn',
    title: 'Hoe lang bewaart Huurbaken uw gegevens?',
    paragraphs: [
      'Leidt uw aanvraag niet tot een aankoop, dan verwijdert Huurbaken uw gegevens binnen twaalf maanden na uw aanvraag. Trekt u uw toestemming eerder in, dan verwijderen wij ze direct.',
      'Koopt Huurbaken uw woning of gebouw, dan bewaren wij de gegevens die bij de koop horen zolang de wet dat voorschrijft, bijvoorbeeld voor de administratie.',
    ],
  },
  {
    id: 'rechten',
    title: 'Welke rechten heeft u?',
    paragraphs: ['De privacywet geeft u een aantal rechten. U mag:'],
    list: [
      'inzien welke gegevens Huurbaken van u heeft;',
      'onjuiste gegevens laten verbeteren;',
      'uw gegevens laten verwijderen;',
      'de verwerking laten beperken;',
      'bezwaar maken tegen de verwerking;',
      'uw gegevens opvragen in een vorm die u aan een ander kunt overdragen;',
      'uw toestemming intrekken, op elk moment en zonder opgaaf van reden.',
    ],
    after: [
      'Bent u het niet eens met de manier waarop Huurbaken met uw gegevens omgaat, dan kunt u een klacht indienen bij de toezichthouder. Woont u in Nederland, dan is dat de Autoriteit Persoonsgegevens.',
    ],
  },
  {
    id: 'uitoefenen',
    title: 'Hoe oefent u uw rechten uit?',
    paragraphs: [
      'Stuur een e-mail naar {email} en vermeld wat u wilt: inzage, verbetering, verwijdering of iets anders. U hoeft geen reden te geven.',
      'Huurbaken reageert binnen een maand. Om zeker te weten dat het verzoek van u komt, antwoorden wij op het e-mailadres waarmee u de aanvraag deed.',
    ],
  },
  {
    id: 'wijzigingen',
    title: 'Kan deze verklaring veranderen?',
    paragraphs: [
      'Ja. Verandert de website of de manier waarop Huurbaken met gegevens omgaat, dan passen wij deze verklaring aan. De datum bovenaan laat zien wanneer dat voor het laatst is gebeurd.',
    ],
  },
];

const nl = {
  meta: {
    title: 'Privacyverklaring: geen cookies, geen tracking',
    description:
      'Privacyverklaring van Huurbaken: welke gegevens het aanvraagformulier verzamelt, waarvoor, wie ze ontvangt en hoe lang ze blijven. Geen cookies of tracking.',
  },
  hero: {
    eyebrow: 'Privacy',
    /* Soft hyphen: the word breaks cleanly on narrow screens, also where the browser has no Dutch hyphenation. */
    title: 'Privacy\u00ADverklaring',
    lead: 'In gewone taal: welke gegevens Huurbaken van u verwerkt, waarvoor, en wat u daarover te zeggen heeft.',
    updated: 'Laatst bijgewerkt op',
  },
  demo: {
    title: 'Demonstratiewebsite',
    text: 'Huurbaken is een fictief bedrijf en deze website is een demonstratie. Vul daarom geen echte persoonsgegevens in het formulier in. Deze verklaring beschrijft wat de website werkelijk doet.',
  },
  summary:
    'Huurbaken verwerkt alleen de gegevens die u zelf in het aanvraagformulier invult, en gebruikt ze uitsluitend om een indicatief bod voor te bereiden en contact met u op te nemen. De website plaatst geen cookies, meet geen bezoekgedrag en laadt niets van derden.',
  tocLabel: 'In deze verklaring',
  sections: nlSections,
  closing: {
    text: 'Heeft u een vraag over deze verklaring of over uw gegevens?',
    link: 'Neem contact op met Huurbaken',
  },
};

const enSections: PrivacySection[] = [
  {
    id: 'controller',
    title: 'Who is responsible for your data?',
    paragraphs: [
      'The controller of your personal data is {legalName}, {address}. Huurbaken decides what the data is used for and is your point of contact for any question about it.',
      'You can reach us at {email}.',
    ],
  },
  {
    id: 'data',
    title: 'What data does Huurbaken collect?',
    paragraphs: [
      'Huurbaken collects only what you enter in the request form. If you browse the website without sending the form, you leave no personal data with Huurbaken.',
      'With the form we receive:',
    ],
    list: [
      'the type of property: apartment, house, multi-unit building, shop with homes above, or portfolio;',
      'the town or postcode of the property;',
      'the number of homes;',
      'the monthly rent, if you enter it;',
      'your name and e-mail address;',
      'your phone number, if you enter it;',
      'whether you prefer contact by phone or e-mail;',
      'your message, if you add one;',
      'the page and language you sent the form from, and your consent to being contacted.',
    ],
    after: [
      'We do not ask for a citizen service number, bank details or information about your tenants. Please do not put these in the message field either.',
    ],
  },
  {
    id: 'purpose',
    title: 'What does Huurbaken use your data for, and on what legal basis?',
    paragraphs: [
      'Huurbaken uses your data for two things: preparing an indicative offer for your rented home or building, and contacting you about it. Nothing else.',
      'There are two legal grounds. You ask us for an offer yourself: the processing is necessary to take steps at your request before entering into a contract (Article 6(1)(b) GDPR). In addition, you give your consent to be contacted when you send the form (Article 6(1)(a) GDPR).',
      'Huurbaken does not sell your data, does not use it for advertising, makes no automated decisions about you and builds no profiles.',
    ],
  },
  {
    id: 'recipients',
    title: 'Who receives your data?',
    paragraphs: ['Apart from Huurbaken, your data reaches two parties. There are no others.'],
    list: [
      '<strong>An external form service.</strong> Your browser sends the form directly to this service, which forwards your submission to Huurbaken by e-mail. It acts as a processor: on behalf of Huurbaken and for this purpose only.',
      '<strong>The hosting provider.</strong> This website consists of static files and is hosted on GitHub Pages. With every visit, GitHub’s servers log technical data such as your IP address in order to deliver and secure the service. GitHub is based in the United States, so this data may be processed there. Huurbaken has no access to these log files.',
    ],
    after: ['Within Huurbaken, only the staff who handle your request see your data.'],
  },
  {
    id: 'cookies',
    title: 'Does this website use cookies or tracking?',
    paragraphs: [
      'No. This website sets no cookies and stores nothing in your browser. There is no analytics software, there are no tracking pixels, and no videos, maps or other third-party elements are loaded.',
      'The fonts are served by this website itself too: your browser does not fetch them from an external service. As there is nothing to choose, you will not see a cookie banner on this website.',
    ],
  },
  {
    id: 'retention',
    title: 'How long does Huurbaken keep your data?',
    paragraphs: [
      'If your request does not lead to a purchase, Huurbaken deletes your data within twelve months of your request. If you withdraw your consent earlier, we delete it straight away.',
      'If Huurbaken buys your home or building, we keep the data that belongs to the sale for as long as the law requires, for example for accounting records.',
    ],
  },
  {
    id: 'rights',
    title: 'What rights do you have?',
    paragraphs: ['Privacy law gives you a number of rights. You may:'],
    list: [
      'access the data Huurbaken holds about you;',
      'have incorrect data rectified;',
      'have your data erased;',
      'have the processing restricted;',
      'object to the processing;',
      'receive your data in a form you can pass on to someone else (portability);',
      'withdraw your consent, at any time and without giving a reason.',
    ],
    after: [
      'If you disagree with the way Huurbaken handles your data, you can lodge a complaint with the supervisory authority. If you live in the Netherlands, that is the Autoriteit Persoonsgegevens, the Dutch Data Protection Authority.',
    ],
  },
  {
    id: 'exercise',
    title: 'How do you exercise your rights?',
    paragraphs: [
      'Send an e-mail to {email} and tell us what you would like: access, rectification, erasure or something else. You do not need to give a reason.',
      'Huurbaken replies within one month. To be sure the request comes from you, we reply to the e-mail address you used for your request.',
    ],
  },
  {
    id: 'changes',
    title: 'Can this statement change?',
    paragraphs: [
      'Yes. If the website or the way Huurbaken handles data changes, we update this statement. The date at the top shows when that last happened.',
    ],
  },
];

const en: typeof nl = {
  meta: {
    title: 'Privacy statement: no cookies, no tracking',
    description:
      'Huurbaken privacy statement: what the request form collects, why, who receives it and how long it is kept. No cookies, no analytics and no tracking.',
  },
  hero: {
    eyebrow: 'Privacy',
    title: 'Privacy statement',
    lead: 'In plain language: which data Huurbaken processes about you, what for, and what say you have in it.',
    updated: 'Last updated on',
  },
  demo: {
    title: 'Demonstration website',
    text: 'Huurbaken is a fictional company and this website is a demonstration. Please do not enter real personal data in the form. This statement describes what the website actually does.',
  },
  summary:
    'Huurbaken processes only the data you enter in the request form yourself, and uses it solely to prepare an indicative offer and to contact you. The website sets no cookies, does not measure visitor behaviour and loads nothing from third parties.',
  tocLabel: 'In this statement',
  sections: enSections,
  closing: {
    text: 'Do you have a question about this statement or about your data?',
    link: 'Contact Huurbaken',
  },
};

export default { nl, en } satisfies Record<Lang, typeof nl>;
