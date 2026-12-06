import type { Lang } from '@/i18n/config';
import type { IconName } from '@/components/ui/Icon.astro';

type Factor = { icon: IconName; title: string; text: string };

const nl = {
  meta: {
    title: 'Verhuurde woning verkopen: zo werkt het in vijf stappen',
    description:
      'Verhuurde woning verkopen aan Huurbaken gaat in vijf stappen: indicatief bod binnen 48 uur, één opname en na gemiddeld zes weken de overdracht bij de notaris.',
  },
  hero: {
    eyebrow: 'Zo werkt het',
    title: 'Zo verkoopt u uw verhuurde woning aan Huurbaken',
    lead: 'Vijf duidelijke stappen, gemiddeld zes weken van eerste contact tot notaris. Kosteloos en vrijblijvend tot u de koopovereenkomst tekent.',
    secondary: 'Bekijk de veelgestelde vragen',
  },
  answer:
    'U laat uw gegevens achter en ontvangt binnen 48 uur een indicatief bod. Daarna volgt één opname van de woning, een definitief bod en de koopovereenkomst. De overdracht vindt plaats bij de notaris; u ontvangt de koopsom op dezelfde dag. Uw huurders blijven al die tijd gewoon wonen.',
  steps: {
    eyebrow: 'De vijf stappen',
    title: 'Hoe verloopt de verkoop stap voor stap?',
    lead: 'De stappen hebben een vaste volgorde en elk een duidelijke termijn. U weet steeds wat wij doen, wat wij van u vragen en wanneer u van ons hoort.',
    schemaName: 'Een verhuurde woning verkopen aan Huurbaken',
    items: [
      {
        title: 'U laat uw gegevens achter',
        text: 'U vult het adres, het type woning, het aantal woningen en de huidige huur in. Meer hebben wij voor een eerste beoordeling niet nodig. U zit nergens aan vast.',
        meta: '2 minuten',
      },
      {
        title: 'U ontvangt een indicatief bod',
        text: 'Huurbaken beoordeelt uw pand op basis van de huur, de locatie en de gegevens van de woning. Binnen 48 uur, dus binnen twee werkdagen, ontvangt u een indicatief bod met een korte toelichting op de berekening.',
        meta: 'Binnen 48 uur',
      },
      {
        title: 'Opname en controle',
        text: 'Past het bod bij uw verwachting, dan komen wij één keer langs. De afspraak stemmen wij vooraf af met uw huurders. Tegelijk controleren wij de documenten, zoals de huurovereenkomsten en het huuroverzicht.',
        meta: '± 1 tot 2 weken',
      },
      {
        title: 'Definitief bod en koopovereenkomst',
        text: 'Na de opname ontvangt u ons definitieve bod. Gaat u akkoord, dan stelt de notaris de koopovereenkomst op. Huurbaken koopt met eigen middelen: er is geen financieringsvoorbehoud.',
        meta: 'Zonder financieringsvoorbehoud',
      },
      {
        title: 'Overdracht bij de notaris',
        text: 'U bepaalt de datum van de overdracht. Op die dag tekent u de leveringsakte bij de notaris en ontvangt u de koopsom. De huurovereenkomsten gaan vanaf dat moment over op Huurbaken.',
        meta: 'Gemiddeld in week 6',
      },
    ],
  },
  documents: {
    eyebrow: 'Voorbereiding',
    title: 'Wat hebben wij van u nodig?',
    lead: 'Voor het indicatieve bod volstaan vier gegevens. De overige documenten vragen wij pas op als u verder wilt, vóór het definitieve bod.',
    note: 'Ontbreekt er iets, of is een contract zoekgeraakt? Dat is geen belemmering. Wij helpen u de stukken te verzamelen en vragen ontbrekende gegevens waar mogelijk zelf op.',
    groups: [
      {
        label: 'Stap 1 en 2',
        title: 'Voor het indicatieve bod',
        items: [
          'Adres van de woning of het gebouw',
          'Type: appartement, eengezinswoning, complex of woon-winkelpand',
          'Aantal woningen',
          'Huidige kale huur per maand',
        ],
      },
      {
        label: 'Stap 3 en 4',
        title: 'Voor het definitieve bod',
        items: [
          'Huurovereenkomsten',
          'Huuroverzicht, inclusief servicekosten',
          'Energielabels, voor zover aanwezig',
          'Stukken van de Vereniging van Eigenaars (VvE), bij appartementen',
          'Bekende gebreken en uitgevoerd of gepland onderhoud',
        ],
      },
    ],
  },
  costs: {
    eyebrow: 'Kosten',
    title: 'Wat kost verkopen aan Huurbaken?',
    lead: 'Niets. Verkopen aan Huurbaken kost u als eigenaar € 0. U betaalt geen makelaarscourtage en geen kosten voor de taxatie of de opname. Het bod dat u ontvangt, is het bedrag dat de notaris op de dag van overdracht aan u uitbetaalt, na aflossing van een eventuele hypotheek.',
    term: 'Huurbaken koopt kosten koper. Dat betekent dat de koper de overdrachtsbelasting, de notariskosten en de kosten van het Kadaster betaalt.',
    table: {
      caption: 'Wie betaalt wat bij verkoop aan Huurbaken?',
      colItem: 'Kostenpost',
      colPayer: 'Wie betaalt',
      // \u00AD = soft hyphen: long compounds break at the word boundary in the narrow table column.
      rows: [
        { item: 'Makelaars\u00ADcourtage', payer: 'Niemand', note: 'U verkoopt rechtstreeks, zonder makelaar.', seller: false },
        { item: 'Taxatie en opname', payer: 'Huurbaken', note: '', seller: false },
        { item: 'Notaris en Kadaster', payer: 'Huurbaken', note: '', seller: false },
        { item: 'Overdrachts\u00ADbelasting', payer: 'Huurbaken', note: '', seller: false },
        { item: 'Hypotheek en eigen adviseurs', payer: 'U', note: 'Het doorhalen van een eventuele hypotheek en advies dat u zelf inschakelt.', seller: true },
      ],
    },
  },
  valuation: {
    eyebrow: 'Het bod',
    title: 'Hoe komt het bod tot stand?',
    lead: 'Een verhuurde woning wordt vooral gewaardeerd op de huurinkomsten, niet op de prijs die dezelfde woning leeg zou opbrengen. Huurbaken kijkt naar vier factoren en licht bij elk bod toe hoe zwaar ze wegen. Zo kunt u de berekening zelf volgen.',
    factors: [
      { icon: 'map-pin', title: 'Locatie', text: 'De gemeente, de buurt en de vraag naar huurwoningen op die plek.' },
      { icon: 'document', title: 'Huur en contract', text: 'De huidige huur, het soort huurovereenkomst en de looptijd.' },
      { icon: 'leaf', title: 'Staat en energielabel', text: 'De bouwkundige staat, het onderhoud dat te verwachten is en het energielabel.' },
      { icon: 'buildings', title: 'Omvang', text: 'De oppervlakte en het aantal woningen dat u in één keer verkoopt.' },
    ] as Factor[],
    linkIntro: 'Wilt u de rekensom vooraf begrijpen?',
    link: 'Lees meer over waardering in de kennisbank',
  },
  tenants: {
    eyebrow: 'Uw huurders',
    title: 'En mijn huurders?',
    lead: 'Voor uw huurders verandert er niets, behalve de naam van de verhuurder. In Nederland geldt de regel ‘koop breekt geen huur’: bij verkoop gaat de huurovereenkomst ongewijzigd over op de nieuwe eigenaar. Huurbaken koopt om te houden en te verhuren.',
    points: [
      'Huurovereenkomst, huurprijs en waarborgsom blijven gelijk',
      'Eén opname op afspraak, geen bezichtigingen door onbekenden',
      'Geen advertentie op woningsites, geen bord in de tuin',
    ],
    link: 'Lees wat de verkoop voor huurders betekent',
  },
  rethink: {
    eyebrow: 'Vrijblijvend',
    title: 'Wat als ik me bedenk?',
    lead: 'Dan stopt het traject, zonder kosten en zonder dat u een reden hoeft te geven. Tot u de koopovereenkomst tekent, zit u nergens aan vast. Het indicatieve en het definitieve bod zijn kosteloos, ook als u ze afwijst.',
    points: [
      'Een bod aanvragen verplicht u tot niets',
      'Geen kosten als u het bod afwijst',
      'Uw gegevens behandelen wij vertrouwelijk en delen wij niet met derden',
    ],
  },
  faq: {
    eyebrow: 'Veelgestelde vragen',
    title: 'Vragen over het verkoopproces',
    lead: 'Staat uw vraag er niet bij? Op de pagina met veelgestelde vragen vindt u meer antwoorden.',
    more: 'Alle veelgestelde vragen',
    items: [
      {
        q: 'Hoe lang duurt de verkoop van een verhuurde woning aan Huurbaken?',
        a: 'Gemiddeld zes weken van het eerste contact tot de overdracht bij de notaris. Het indicatieve bod ontvangt u binnen 48 uur. De datum van overdracht kiest u zelf: eerder als de stukken compleet zijn, later als dat u beter uitkomt.',
      },
      {
        q: 'Is het indicatieve bod bindend?',
        a: 'Nee. Het indicatieve bod is een eerste prijsopgave op basis van uw gegevens en bindt u en Huurbaken niet. Na de opname en de controle van de documenten volgt het definitieve bod. Pas met de ondertekende koopovereenkomst ligt de verkoop vast.',
      },
      {
        q: 'Kan het definitieve bod afwijken van het indicatieve bod?',
        a: 'Ja, in beide richtingen. Het definitieve bod is gebaseerd op wat wij bij de opname en in de documenten aantreffen. Wijkt dat af van de eerste gegevens, bijvoorbeeld in huur of staat van onderhoud, dan leggen wij het verschil per punt uit.',
      },
      {
        q: 'Moet ik mijn huurders vooraf inlichten?',
        a: 'Voor het indicatieve bod is dat niet nodig. Voor de opname wel: die plannen wij in overleg met u en uw huurders, op een moment dat hun past. Na de overdracht ontvangen de huurders een brief met de nieuwe contactgegevens en het nieuwe rekeningnummer.',
      },
      {
        q: 'Wanneer ontvang ik de koopsom?',
        a: 'Op de dag van de overdracht. Huurbaken maakt de koopsom vooraf over naar de derdengeldenrekening van de notaris. Zodra de leveringsakte is getekend en ingeschreven, betaalt de notaris het bedrag aan u uit.',
      },
    ],
  },
  cta: {
    title: 'Benieuwd wat uw verhuurde woning waard is?',
    text: 'Laat in twee minuten uw gegevens achter. U ontvangt binnen 48 uur een indicatief bod, kosteloos en vrijblijvend.',
  },
};

const en: typeof nl = {
  meta: {
    title: 'Sell rented property in the Netherlands: five steps',
    description:
      'Sell rented property in the Netherlands to Huurbaken in five steps: indicative offer within 48 hours, one viewing, notary transfer in six weeks on average.',
  },
  hero: {
    eyebrow: 'How it works',
    title: 'How selling your rented property to Huurbaken works',
    lead: 'Five clear steps, on average six weeks from first contact to the notary. Free of charge and without obligation until you sign the purchase agreement.',
    secondary: 'Read the frequently asked questions',
  },
  answer:
    'You leave your details and receive an indicative offer within 48 hours. One viewing of the property follows, then a final offer and the purchase agreement. The transfer takes place at the civil-law notary and you are paid the same day. Your tenants stay in their homes throughout.',
  steps: {
    eyebrow: 'The five steps',
    title: 'How does the sale proceed, step by step?',
    lead: 'The steps follow a fixed order and each has a clear timescale. You always know what we are doing, what we need from you and when you will hear from us.',
    schemaName: 'Selling a rented property to Huurbaken',
    items: [
      {
        title: 'You leave your details',
        text: 'You enter the address, the type of property, the number of homes and the current rent. That is all we need for a first assessment. You are not committed to anything.',
        meta: '2 minutes',
      },
      {
        title: 'You receive an indicative offer',
        text: 'Huurbaken assesses your property on the rent, the location and the property data. Within 48 hours, meaning two working days, you receive an indicative offer with a short explanation of how it was calculated.',
        meta: 'Within 48 hours',
      },
      {
        title: 'Viewing and checks',
        text: 'If the offer meets your expectations, we visit once. We agree the appointment with your tenants in advance. At the same time we check the documents, such as the tenancy agreements and the rent overview.',
        meta: 'About 1 to 2 weeks',
      },
      {
        title: 'Final offer and purchase agreement',
        text: 'After the viewing you receive our final offer. If you accept, the civil-law notary draws up the purchase agreement. Huurbaken buys with its own funds, so there is no financing condition.',
        meta: 'No financing condition',
      },
      {
        title: 'Transfer at the notary',
        text: 'You choose the transfer date. On that day you sign the deed of transfer at the notary’s office and receive the purchase price. From that moment the tenancy agreements pass to Huurbaken.',
        meta: 'Week 6 on average',
      },
    ],
  },
  documents: {
    eyebrow: 'Preparation',
    title: 'What do we need from you?',
    lead: 'Four details are enough for the indicative offer. We only ask for the other documents if you want to continue, before the final offer.',
    note: 'Is something missing, or has a contract been mislaid? That is no obstacle. We help you gather the paperwork and request missing information ourselves where we can.',
    groups: [
      {
        label: 'Steps 1 and 2',
        title: 'For the indicative offer',
        items: [
          'Address of the home or building',
          'Type: apartment, family home, complex or mixed-use building',
          'Number of homes',
          'Current basic rent per month',
        ],
      },
      {
        label: 'Steps 3 and 4',
        title: 'For the final offer',
        items: [
          'Tenancy agreements',
          'Rent overview, including service charges',
          'Energy labels, where available',
          'Owners’ association (VvE) documents, for apartments',
          'Known defects and completed or planned maintenance',
        ],
      },
    ],
  },
  costs: {
    eyebrow: 'Costs',
    title: 'What does selling to Huurbaken cost?',
    lead: 'Nothing. Selling to Huurbaken costs you, the owner, €0. You pay no estate agent fees and nothing for the valuation or the viewing. The offer you receive is the amount the notary pays out to you on the day of transfer, after any mortgage has been repaid.',
    term: 'Huurbaken buys “kosten koper”, the Dutch term for buyer’s costs. It means the buyer pays the transfer tax, the notary’s fees and the land-registry costs.',
    table: {
      caption: 'Who pays what when you sell to Huurbaken?',
      colItem: 'Cost',
      colPayer: 'Who pays',
      rows: [
        { item: 'Estate agent fees', payer: 'No one', note: 'You sell directly, without an estate agent.', seller: false },
        { item: 'Valuation and viewing', payer: 'Huurbaken', note: '', seller: false },
        { item: 'Notary and land registry', payer: 'Huurbaken', note: '', seller: false },
        { item: 'Transfer tax', payer: 'Huurbaken', note: '', seller: false },
        { item: 'Mortgage and own advisers', payer: 'You', note: 'Discharging a mortgage, if there is one, and any advice you arrange yourself.', seller: true },
      ],
    },
  },
  valuation: {
    eyebrow: 'The offer',
    title: 'How is the offer calculated?',
    lead: 'A rented property is valued mainly on its rental income, not on the price the same home would fetch if it were empty. Huurbaken looks at four factors and explains with every offer how much each one weighs, so you can follow the calculation yourself.',
    factors: [
      { icon: 'map-pin', title: 'Location', text: 'The municipality, the neighbourhood and local demand for rental homes.' },
      { icon: 'document', title: 'Rent and lease', text: 'The current rent, the type of tenancy agreement and its term.' },
      { icon: 'leaf', title: 'Condition and energy label', text: 'The structural condition, the maintenance to be expected and the energy label.' },
      { icon: 'buildings', title: 'Size', text: 'The floor area and the number of homes you sell in one transaction.' },
    ] as Factor[],
    linkIntro: 'Would you like to understand the sums beforehand?',
    link: 'Read more about valuation in our insights',
  },
  tenants: {
    eyebrow: 'Your tenants',
    title: 'What about my tenants?',
    lead: 'Nothing changes for your tenants except the name of their landlord. Dutch law has the rule “koop breekt geen huur”, sale does not break a lease: on a sale the tenancy agreement passes unchanged to the new owner. Huurbaken buys to hold and to let.',
    points: [
      'Tenancy agreement, rent and deposit stay the same',
      'One viewing by appointment, no visits by strangers',
      'No listing on property sites, no sign in the garden',
    ],
    link: 'Read what the sale means for tenants',
  },
  rethink: {
    eyebrow: 'No obligation',
    title: 'What if I change my mind?',
    lead: 'Then the process stops, at no cost and without you having to give a reason. Until you sign the purchase agreement you are not committed to anything. The indicative and the final offer are free of charge, even if you decline them.',
    points: [
      'Requesting an offer commits you to nothing',
      'No costs if you decline the offer',
      'We treat your details confidentially and do not share them with third parties',
    ],
  },
  faq: {
    eyebrow: 'Frequently asked questions',
    title: 'Questions about the sales process',
    lead: 'Is your question not listed? You will find more answers on the frequently asked questions page.',
    more: 'All frequently asked questions',
    items: [
      {
        q: 'How long does it take to sell a rented property to Huurbaken?',
        a: 'On average six weeks from first contact to the transfer at the civil-law notary. You receive the indicative offer within 48 hours. You choose the transfer date yourself: sooner if the paperwork is complete, later if that suits you better.',
      },
      {
        q: 'Is the indicative offer binding?',
        a: 'No. The indicative offer is a first price indication based on your details and binds neither you nor Huurbaken. The final offer follows after the viewing and the document check. The sale is only fixed once the purchase agreement has been signed.',
      },
      {
        q: 'Can the final offer differ from the indicative offer?',
        a: 'Yes, in either direction. The final offer is based on what we find at the viewing and in the documents. If that differs from the first details, for example in rent or state of repair, we explain the difference point by point.',
      },
      {
        q: 'Do I need to inform my tenants beforehand?',
        a: 'Not for the indicative offer. For the viewing you do: we plan it together with you and your tenants, at a time that suits them. After the transfer the tenants receive a letter with the new contact details and the new bank account number.',
      },
      {
        q: 'When do I receive the purchase price?',
        a: 'On the day of transfer. Huurbaken pays the purchase price into the notary’s client account beforehand. As soon as the deed of transfer has been signed and registered, the notary pays the amount out to you.',
      },
    ],
  },
  cta: {
    title: 'Curious what your rented property is worth?',
    text: 'Leave your details in two minutes. You receive an indicative offer within 48 hours, free of charge and without obligation.',
  },
};

export default { nl, en } satisfies Record<Lang, typeof nl>;
