import type { Lang } from '@/i18n/config';

const nl = {
  meta: {
    title: 'Verhuurde woning verkopen? Huurbaken koopt direct',
    description:
      'Verhuurde woning verkopen? Huurbaken koopt rechtstreeks van eigenaren: indicatief bod binnen 48 uur, geen makelaarskosten en uw huurders blijven wonen.',
  },
  hero: {
    /** Two phrases; the view sets a "·" between them that disappears when the second phrase wraps. */
    eyebrow: ['Rechtstreeks verkopen', 'huurders blijven'] as [string, string],
    /** Three fixed lines; the last one is set in the secondary colour. */
    titleLines: ['Verkoop uw', 'verhuurde woning.', 'Zonder omwegen.'],
    lead: 'Huurbaken koopt verhuurde woningen en gebouwen rechtstreeks van eigenaren in heel Nederland. U ontvangt binnen 48 uur een indicatief bod en uw huurders blijven gewoon wonen.',
    checks: ['Geen makelaarskosten', 'Geen financieringsvoorbehoud', 'Gemiddeld na 6 weken bij de notaris'],
    callTitle: 'Liever eerst even overleggen?',
    callText: 'Bel het aankoopteam op',
  },
  stats: {
    title: 'Huurbaken in cijfers',
    hoursUnit: 'uur',
    weeksUnit: 'weken',
    offer: { label: 'Indicatief bod', note: 'Binnen twee werkdagen na uw aanvraag' },
    fees: { label: 'Kosten voor u als verkoper', note: 'Geen courtage, wij kopen kosten koper' },
    weeks: { label: 'Gemiddeld tot de overdracht', note: 'Van het eerste contact tot de notaris' },
    units: { label: 'Woningen gekocht sinds 2014', note: 'In 38 Nederlandse gemeenten' },
  },
  what: {
    eyebrow: 'Huurbaken in het kort',
    title: 'Wat doet Huurbaken?',
    answer:
      'Huurbaken koopt verhuurde woningen en woongebouwen rechtstreeks van eigenaren in heel Nederland, van één appartement tot een complex met 150 woningen. Wij kopen in verhuurde staat: de huurders blijven wonen en hun huurcontract loopt ongewijzigd door. U hoeft dus niet te wachten tot uw woning leeg is.',
    detail:
      'Verkopen in verhuurde staat betekent dat de woning wordt verkocht met de lopende huurovereenkomst erbij: de koper wordt de nieuwe verhuurder. Huurbaken GmbH, opgericht in 2014 in Keulen en met een Nederlands kantoor in Arnhem, koopt om te houden. Wij verhuren de woningen zelf door, voor de lange termijn.',
    aboutLink: 'Meer over Huurbaken',
    cards: [
      {
        title: 'Verkopen in verhuurde staat',
        text: 'U verkoopt de woning met het lopende huurcontract. U hoeft niemand de huur op te zeggen en mist geen huurinkomsten terwijl u op een koper wacht.',
      },
      {
        title: 'Eén koper, één aanspreekpunt',
        text: 'U doet rechtstreeks zaken met de koper. Eén vaste contactpersoon begeleidt u in het Nederlands, van het eerste bod tot de overdracht bij de notaris.',
      },
      {
        title: 'Zekerheid vooraf',
        text: 'Huurbaken koopt met eigen middelen en dus zonder financieringsvoorbehoud. Ons definitieve bod hangt niet af van een bank of geldverstrekker.',
      },
    ],
  },
  how: {
    eyebrow: 'Zo werkt het',
    title: 'Hoe verkoopt u aan Huurbaken?',
    lead: 'In vijf stappen. U laat uw gegevens achter, ontvangt binnen 48 uur een indicatief bod en beslist daarna zelf of u verder wilt. Na een opname en een definitief bod volgt de overdracht bij de notaris, gemiddeld zes weken na het eerste contact.',
    steps: [
      {
        title: 'Gegevens achterlaten',
        text: 'Een paar gegevens over de woning en de huur zijn genoeg. Documenten opzoeken hoeft nog niet.',
        meta: '2 minuten',
      },
      {
        title: 'Indicatief bod',
        text: 'U ontvangt een indicatief bod met een korte toelichting. Gratis en vrijblijvend.',
        meta: 'Binnen 48 uur',
      },
      {
        title: 'Opname en controle',
        text: 'Wij bekijken de woning één keer, in overleg met uw huurders, en lopen de stukken na.',
        meta: 'Op afspraak',
      },
      {
        title: 'Definitief bod',
        text: 'Gaat u akkoord met ons definitieve bod, dan leggen wij de afspraken vast in een koopovereenkomst.',
        meta: 'U beslist',
      },
      {
        title: 'Overdracht bij de notaris',
        text: 'De notaris verzorgt de overdracht op een datum die u past. U ontvangt de koopsom op de dag zelf.',
        meta: 'Gemiddeld na 6 weken',
      },
    ],
    link: 'Bekijk het hele proces',
  },
  buy: {
    eyebrow: 'Wat wij kopen',
    title: 'Welk vastgoed kopen wij?',
    lead: 'Huurbaken koopt verhuurd woonvastgoed in heel Nederland: van één appartement tot een complex met 150 woningen, in elke staat van onderhoud en met elk energielabel. Gereguleerde huur, middenhuur of vrije sector maakt voor ons geen verschil.',
    criteriaLabel: 'Onze aankoopcriteria',
    criteria: ['1–150 woningen', 'Elke staat van onderhoud', 'Elk energielabel', 'Heel Nederland'],
    /** \u00AD = soft hyphen: where a compound may break in the narrow phone cards. */
    types: {
      apartment: { title: 'Appartement', text: 'Eén verhuurd appartement, ook als het deel uitmaakt van een VvE.' },
      house: { title: 'Eengezins\u00ADwoning', text: 'Tussenwoning, hoekwoning of twee-onder-een-kap met een zittende huurder.' },
      multiUnit: { title: 'Woongebouw', text: 'Meerdere woningen onder één dak, van portiekflat tot complex met 150 woningen.' },
      mixedUse: { title: 'Winkel met boven\u00ADwoningen', text: 'Gemengd gebruik: een winkel of bedrijfsruimte beneden, woningen erboven.' },
      portfolio: { title: 'Portefeuille', text: 'Meerdere woningen of gebouwen, ook verspreid over het land, in één transactie.' },
    },
    link: 'Bekijk wat wij kopen en wat niet',
  },
  compare: {
    eyebrow: 'Vergelijking',
    title: 'Waarom rechtstreeks verkopen?',
    lead: 'Omdat u vooraf weet waar u aan toe bent. Bij een rechtstreekse verkoop aan Huurbaken heeft u één koper, een bod zonder financieringsvoorbehoud en geen makelaarskosten. Via de openbare markt bereikt u meer kopers, maar het traject duurt doorgaans langer en de uitkomst staat minder vast.',
    caption: 'Een verhuurde woning verkopen: via de openbare markt of rechtstreeks aan Huurbaken',
    columns: ['Onderwerp', 'Via de openbare markt', 'Rechtstreeks aan Huurbaken'] as [string, string, string],
    rows: [
      { label: 'Doorlooptijd', a: 'Vaak maanden, afhankelijk van de belangstelling', b: 'Gemiddeld 6 weken tot de notaris' },
      { label: 'Kosten', a: 'Courtage en presentatiekosten', b: '€ 0: geen courtage, wij kopen kosten koper' },
      { label: 'Bezichtigingen', a: 'Meerdere bezichtigingen door belangstellenden', b: 'Eén opname, op afspraak' },
      { label: 'Zekerheid van het bod', a: 'Vaak onder voorbehoud van financiering', b: 'Eigen middelen, geen financieringsvoorbehoud' },
      { label: 'Uw huurders', a: 'Onzekerheid over wie de nieuwe verhuurder wordt', b: 'Huurcontract, huurprijs en waarborgsom blijven gelijk' },
      { label: 'Openbaarheid', a: 'Advertentie op openbare woningsites', b: 'Discreet, zonder advertentie' },
    ],
    note: 'De openbare markt kan een goede keuze zijn als u de tijd heeft en uw woning breed wilt aanbieden. Een indicatief bod van Huurbaken is vrijblijvend: u kunt het altijd naast andere opties leggen.',
  },
  tenants: {
    eyebrow: 'Voor uw huurders',
    title: 'Uw huurders blijven gewoon wonen',
    text: 'In Nederland geldt de regel ‘koop breekt geen huur’: bij verkoop gaat de huurovereenkomst automatisch over op de nieuwe eigenaar. Huurbaken wordt de verhuurder en neemt alle rechten en plichten over. Voor uw huurders veranderen in de praktijk alleen de naam van de verhuurder en het rekeningnummer voor de huur.',
    checks: [
      'Huurcontract, huurprijs en waarborgsom blijven ongewijzigd',
      'Eén opname, op afspraak en in overleg met de huurder',
      'Een vast aanspreekpunt voor vragen en reparaties',
    ],
    lawTitle: 'Koop breekt geen huur',
    lawText: 'Artikel 7:226 Burgerlijk Wetboek',
    link: 'Lees wat er voor huurders verandert',
  },
  stories: {
    eyebrow: 'Ervaringen',
    title: 'Hoe ervaren eigenaren de verkoop?',
    lead: 'Drie eigenaren vertellen hoe hun verkoop aan Huurbaken verliep.',
    items: [
      {
        quote:
          'Na dertig jaar verhuren wilden we rust. We zagen op tegen bezichtigingen en onrust bij onze huurders. Er is één keer iemand komen kijken en zes weken later zaten we bij de notaris. Onze huurders wonen er nog steeds.',
        name: 'Henk en Tineke Hoekstra',
        detail: 'Verkochten vier bovenwoningen in Deventer',
        initials: 'HT',
      },
      {
        quote:
          'Ik erfde het huis van mijn vader, met een huurder die er al achttien jaar woonde. Ik wilde verkopen, maar haar niet in onzekerheid brengen. Het bod kwam binnen twee dagen en alles is rustig uitgelegd, zonder druk.',
        name: 'Marloes Verbeek',
        detail: 'Verkocht een geërfde eengezinswoning in Tilburg',
        initials: 'MV',
      },
      {
        quote:
          'Voor mij telde zekerheid. Geen voorbehoud van financiering, een duidelijke planning en één contactpersoon die terugbelde wanneer dat was afgesproken. Het definitieve bod week nauwelijks af van het indicatieve.',
        name: 'Ruud Janssen',
        detail: 'Verkocht een gebouw met 12 appartementen in Enschede',
        initials: 'RJ',
      },
    ],
  },
  insights: {
    eyebrow: 'Kennisbank',
    title: 'Eerst meer weten?',
    lead: 'In de kennisbank leest u hoe de verkoop van een verhuurde woning werkt: van waardebepaling tot de rechten van uw huurders.',
    link: 'Naar de kennisbank',
  },
  faq: {
    eyebrow: 'Veelgestelde vragen',
    title: 'Wat willen eigenaren vooraf weten?',
    items: [
      {
        q: 'Wat kost verkopen aan Huurbaken?',
        a: 'Niets. U betaalt geen makelaarscourtage en geen bemiddelingskosten. Huurbaken koopt kosten koper: dat betekent dat de koper de overdrachtsbelasting en de notariskosten van de overdracht betaalt.',
      },
      {
        q: 'Moet mijn woning leeg zijn?',
        a: 'Nee. Huurbaken koopt juist woningen in verhuurde staat. Uw huurders blijven wonen en het huurcontract gaat over op Huurbaken als nieuwe verhuurder. U hoeft niemand de huur op te zeggen en niet te wachten tot de woning vrijkomt.',
      },
      {
        q: 'Hoe snel krijg ik een bod?',
        a: 'Binnen 48 uur, dat wil zeggen binnen twee werkdagen nadat u uw gegevens heeft achtergelaten. Dit indicatieve bod is gebaseerd op uw opgave. Na een opname van de woning volgt het definitieve bod. Gemiddeld zit u zes weken na het eerste contact bij de notaris.',
      },
      {
        q: 'Wat merken mijn huurders ervan?',
        a: 'Weinig. Er is één opname op afspraak en er komen geen bezichtigingen door onbekenden. Huurcontract, huurprijs en waarborgsom blijven ongewijzigd, want koop breekt geen huur. Na de overdracht stelt Huurbaken zich aan uw huurders voor, met een vast aanspreekpunt.',
      },
      {
        q: 'Ben ik ergens aan gebonden?',
        a: 'Nee. Het indicatieve bod is gratis en vrijblijvend. U zit pas ergens aan vast wanneer u de koopovereenkomst ondertekent. Tot dat moment kunt u zonder kosten en zonder opgaaf van reden stoppen.',
      },
    ],
    link: 'Alle vragen en antwoorden',
  },
};

const en: typeof nl = {
  meta: {
    title: 'Sell your rented property directly to Huurbaken',
    description:
      'Sell rented property in the Netherlands directly to Huurbaken: an indicative offer within 48 hours, no estate agent fees, and your tenants stay in their homes.',
  },
  hero: {
    eyebrow: ['Sell directly', 'tenants stay'],
    titleLines: ['Sell your', 'rented property.', 'Without detours.'],
    lead: 'Huurbaken buys rented homes and buildings directly from owners across the Netherlands. You receive an indicative offer within 48 hours, and your tenants simply stay.',
    checks: ['No estate agent fees', 'No financing condition', 'At the notary in 6 weeks on average'],
    callTitle: 'Prefer to talk it through first?',
    callText: 'Call the acquisitions team on',
  },
  stats: {
    title: 'Huurbaken in figures',
    hoursUnit: 'hours',
    weeksUnit: 'weeks',
    offer: { label: 'Indicative offer', note: 'Within two working days of your request' },
    fees: { label: 'Costs for you as the seller', note: 'No commission; the buyer pays the transfer costs' },
    weeks: { label: 'On average to completion', note: 'From first contact to the notary' },
    units: { label: 'Homes bought since 2014', note: 'In 38 Dutch municipalities' },
  },
  what: {
    eyebrow: 'Huurbaken in brief',
    title: 'What does Huurbaken do?',
    answer:
      'Huurbaken buys rented homes and residential buildings directly from their owners across the Netherlands, from a single apartment to a complex of 150 homes. We buy with the tenancy in place: the tenants stay and their lease continues unchanged. So there is no need to wait until your property is empty.',
    detail:
      'Selling in rented state (in Dutch: in verhuurde staat) means the property is sold together with the current lease: the buyer becomes the new landlord. Huurbaken GmbH, founded in Cologne in 2014 and with a Dutch office in Arnhem, buys to hold. We continue to let the homes ourselves, for the long term.',
    aboutLink: 'More about Huurbaken',
    cards: [
      {
        title: 'Sell with the tenancy in place',
        text: 'You sell the property together with the current lease. There is no notice to give and no rental income lost while you wait for a buyer.',
      },
      {
        title: 'One buyer, one point of contact',
        text: 'You deal directly with the buyer. One dedicated contact guides you in Dutch or English, from the first offer to the transfer at the notary.',
      },
      {
        title: 'Certainty up front',
        text: 'Huurbaken buys with its own funds, so there is no financing condition. Our final offer does not depend on a bank or any other lender.',
      },
    ],
  },
  how: {
    eyebrow: 'How it works',
    title: 'How do you sell to Huurbaken?',
    lead: 'In five steps. You leave your details, receive an indicative offer within 48 hours and then decide for yourself whether to continue. After a viewing and a final offer, the transfer takes place at the notary, on average six weeks after first contact.',
    steps: [
      {
        title: 'Leave your details',
        text: 'A few details about the property and the rent are enough. There is no need to dig out documents yet.',
        meta: '2 minutes',
      },
      {
        title: 'Indicative offer',
        text: 'You receive an indicative offer with a short explanation. Free and without obligation.',
        meta: 'Within 48 hours',
      },
      {
        title: 'Viewing and checks',
        text: 'We view the property once, in consultation with your tenants, and go through the paperwork.',
        meta: 'By appointment',
      },
      {
        title: 'Final offer',
        text: 'If you accept our final offer, we record what has been agreed in a purchase agreement.',
        meta: 'You decide',
      },
      {
        title: 'Transfer at the notary',
        text: 'The notary handles the transfer on a date that suits you. You are paid on the day itself.',
        meta: '6 weeks on average',
      },
    ],
    link: 'See the whole process',
  },
  buy: {
    eyebrow: 'What we buy',
    title: 'Which properties do we buy?',
    lead: 'Huurbaken buys rented residential property throughout the Netherlands: from a single apartment to a complex of 150 homes, in any condition and with any energy label. Regulated, mid-market or free-sector rent makes no difference to us.',
    criteriaLabel: 'Our purchase criteria',
    criteria: ['1–150 homes', 'Any condition', 'Any energy label', 'All of the Netherlands'],
    types: {
      apartment: { title: 'Apartment', text: 'A single rented apartment, including one within an owners’ association (VvE).' },
      house: { title: 'Family home', text: 'A terraced, end-of-terrace or semi-detached house with a sitting tenant.' },
      multiUnit: { title: 'Residential building', text: 'Several homes under one roof, from a small block of flats to a complex of 150 homes.' },
      mixedUse: { title: 'Shop with flats above', text: 'Mixed use: a shop or commercial unit at street level, homes above.' },
      portfolio: { title: 'Portfolio', text: 'Several homes or buildings, even spread across the country, in a single transaction.' },
    },
    link: 'See what we buy and what we do not',
  },
  compare: {
    eyebrow: 'Comparison',
    title: 'Why sell directly?',
    lead: 'Because you know where you stand from the start. Selling directly to Huurbaken means one buyer, an offer with no financing condition and no estate agent fees. The open market reaches more buyers, but the process usually takes longer and the outcome is less certain.',
    caption: 'Selling a rented property: on the open market or directly to Huurbaken',
    columns: ['Topic', 'On the open market', 'Directly to Huurbaken'],
    rows: [
      { label: 'Timeline', a: 'Often months, depending on interest', b: 'Six weeks to the notary on average' },
      { label: 'Costs', a: 'Commission and marketing costs', b: '€0: no commission; the buyer pays the transfer costs' },
      { label: 'Viewings', a: 'Several viewings by interested parties', b: 'One viewing, by appointment' },
      { label: 'Certainty of the offer', a: 'Often subject to financing', b: 'Own funds, no financing condition' },
      { label: 'Your tenants', a: 'Uncertainty about who the new landlord will be', b: 'Lease, rent and deposit stay the same' },
      { label: 'Publicity', a: 'Listed on public property websites', b: 'Discreet, with no public listing' },
    ],
    note: 'The open market can be a good choice if you have the time and want to offer your property widely. An indicative offer from Huurbaken is without obligation: you can always weigh it against other options.',
  },
  tenants: {
    eyebrow: 'For your tenants',
    title: 'Your tenants simply stay',
    text: 'Dutch law has a clear rule: koop breekt geen huur, or “sale does not break the lease”. When a property is sold, the lease passes automatically to the new owner. Huurbaken becomes the landlord and takes over every right and obligation. In practice, the only things that change for your tenants are the landlord’s name and the bank account for the rent.',
    checks: [
      'Lease, rent and deposit remain unchanged',
      'One viewing, by appointment and agreed with the tenant',
      'A fixed point of contact for questions and repairs',
    ],
    lawTitle: 'Sale does not break the lease',
    lawText: 'Article 7:226 of the Dutch Civil Code',
    link: 'Read what changes for tenants',
  },
  stories: {
    eyebrow: 'Owner stories',
    title: 'How do owners look back on the sale?',
    lead: 'Three owners describe how their sale to Huurbaken went.',
    items: [
      {
        quote:
          'After thirty years as landlords we wanted some peace. We were dreading viewings and unsettling our tenants. Someone came to look once, and six weeks later we were at the notary. Our tenants still live there.',
        name: 'Henk and Tineke Hoekstra',
        detail: 'Sold four upstairs flats in Deventer',
        initials: 'HT',
      },
      {
        quote:
          'I inherited the house from my father, with a tenant who had lived there for eighteen years. I wanted to sell without leaving her in uncertainty. The offer arrived within two days and everything was explained calmly, with no pressure.',
        name: 'Marloes Verbeek',
        detail: 'Sold an inherited family home in Tilburg',
        initials: 'MV',
      },
      {
        quote:
          'Certainty was what mattered to me. No financing condition, a clear timetable and one contact who called back when agreed. The final offer barely differed from the indicative one.',
        name: 'Ruud Janssen',
        detail: 'Sold a building with 12 apartments in Enschede',
        initials: 'RJ',
      },
    ],
  },
  insights: {
    eyebrow: 'Knowledge base',
    title: 'Want to know more first?',
    lead: 'The knowledge base explains how selling a rented property works: from valuation to the rights of your tenants.',
    link: 'Go to the knowledge base',
  },
  faq: {
    eyebrow: 'Frequently asked questions',
    title: 'What do owners want to know beforehand?',
    items: [
      {
        q: 'What does selling to Huurbaken cost?',
        a: 'Nothing. You pay no estate agent fees. Huurbaken buys kosten koper, which means the buyer pays the transfer tax and the notary’s fees for the transfer.',
      },
      {
        q: 'Does my property have to be empty?',
        a: 'No. Huurbaken specifically buys properties with the tenancy in place. Your tenants stay and the lease passes to Huurbaken as the new landlord. You do not need to give anyone notice or wait until the property becomes vacant.',
      },
      {
        q: 'How quickly will I receive an offer?',
        a: 'Within 48 hours, meaning within two working days of leaving your details. This indicative offer is based on the information you provide. The final offer follows after a viewing of the property. On average you are at the notary six weeks after first contact.',
      },
      {
        q: 'What will my tenants notice?',
        a: 'Very little. There is one viewing by appointment and there are no viewings by strangers. Lease, rent and deposit remain unchanged, because under Dutch law a sale does not break the lease. After the transfer Huurbaken introduces itself to your tenants, with a fixed point of contact.',
      },
      {
        q: 'Am I committed to anything?',
        a: 'No. The indicative offer is free and without obligation. You are only committed once you sign the purchase agreement. Until then you can stop at no cost and without giving a reason.',
      },
    ],
    link: 'All questions and answers',
  },
};

export default { nl, en } satisfies Record<Lang, typeof nl>;
