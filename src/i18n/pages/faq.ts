import type { Lang } from '@/i18n/config';

/**
 * FAQ page copy.
 * Answers are short HTML strings. Tokens in curly braces are filled in by `getFaqGroups` (`@/lib/faq`):
 * - route keys ({offer}, {howItWorks}, {whatWeBuy}, {tenants}, {about}) become hrefs;
 * - {units}, {municipalities}, {hours}, {weeks}, {founded}, {maxUnits}, {minDeal}, {maxDeal}
 *   come from `company.stats`, formatted for the language.
 */
const nl = {
  meta: {
    title: 'Veelgestelde vragen: verhuurde woning verkopen',
    description:
      'Verhuurde woning verkopen aan Huurbaken: antwoorden op 22 vragen over het proces, het bod en de prijs, uw huurders en het bedrijf. Kort, concreet en eerlijk.',
  },
  hero: {
    eyebrow: 'Veelgestelde vragen',
    title: 'Veelgestelde vragen over het verkopen van verhuurd vastgoed',
    lead: 'Korte, eerlijke antwoorden op wat eigenaren ons het vaakst vragen: over de verkoop, het bod, uw huurders en Huurbaken zelf.',
  },
  million: 'miljoen',
  nav: {
    label: 'Onderwerpen',
    count: { one: 'vraag', other: 'vragen' },
  },
  contact: {
    title: 'Staat uw vraag er niet bij?',
    text: 'Bel of mail ons. U krijgt antwoord van iemand die uw taal spreekt en het dossier kent.',
    link: 'Naar de contactpagina',
  },
  groups: [
    {
      id: 'verkopen',
      title: 'Verkopen en het proces',
      items: [
        {
          q: 'Hoe verkoop ik mijn verhuurde woning aan Huurbaken?',
          a: '<p>U verkoopt in vijf stappen. U laat in ongeveer twee minuten uw gegevens achter, waarna Huurbaken binnen {hours} uur (twee werkdagen) een indicatief bod doet. Daarna volgen de bezichtiging en de controle van de stukken, het definitieve bod met de koopovereenkomst en de overdracht bij de notaris. Op de dag van overdracht ontvangt u de koopsom. Uw huurders blijven wonen. <a href="{howItWorks}">Bekijk het proces stap voor stap</a>.</p>',
        },
        {
          q: 'Moet mijn woning leeg zijn om te kunnen verkopen?',
          a: '<p>Nee, uw woning hoeft niet leeg te zijn. Huurbaken koopt woningen juist in verhuurde staat: de huurovereenkomst loopt door en de huurder blijft er wonen. U hoeft dus geen huur op te zeggen, niet te wachten tot de huurder vertrekt en geen leegstand te overbruggen. Na de overdracht is Huurbaken de nieuwe verhuurder.</p>',
        },
        {
          q: 'Hoe lang duurt de verkoop?',
          a: '<p>Een verkoop aan Huurbaken duurt gemiddeld {weeks} weken, gerekend van het eerste contact tot de overdracht bij de notaris. Het indicatieve bod ontvangt u binnen {hours} uur. Daarna volgen de bezichtiging, de controle van de stukken en de koopovereenkomst. Omdat Huurbaken met eigen middelen koopt, hoeft niemand op een bank te wachten. Wilt u eerder of juist later overdragen, dan kan dat in overleg.</p>',
        },
        {
          q: 'Welke documenten heb ik nodig?',
          a: '<p>Voor een eerste bod heeft u geen documenten nodig: het adres, het type woning en de huidige huur zijn genoeg. Voor het definitieve bod vraagt Huurbaken om de huurovereenkomst, een overzicht van de huur en de betaalde waarborgsom en, als u het heeft, het energielabel. Bij een appartement komen daar de stukken van de vereniging van eigenaren (VvE) bij. Ontbreekt er iets, dan zoeken wij samen met u uit hoe u het opvraagt.</p>',
        },
        {
          q: 'Kan ik de datum van overdracht zelf kiezen?',
          a: '<p>Ja, de datum van overdracht kiest u in overleg met Huurbaken. Gemiddeld vindt de overdracht bij de notaris {weeks} weken na het eerste contact plaats, maar eerder of later kan ook. Sommige eigenaren willen snel afronden, anderen kiezen een datum die past bij een verhuizing of de afwikkeling van een nalatenschap. De afgesproken datum leggen wij vast in de koopovereenkomst.</p>',
        },
        {
          q: 'Koopt Huurbaken ook woningen met achterstallig onderhoud of een laag energielabel?',
          a: '<p>Ja, Huurbaken koopt verhuurde woningen in elke staat van onderhoud en met elk energielabel. U hoeft vóór de verkoop niets op te knappen of te verduurzamen. De staat van de woning en het energielabel wegen wel mee in de prijs; dat lichten wij bij het bod toe. Na de overdracht is Huurbaken als nieuwe eigenaar verantwoordelijk voor het onderhoud.</p>',
        },
        {
          q: 'Koopt Huurbaken ook één enkele woning?',
          a: '<p>Ja, Huurbaken koopt ook één enkel verhuurd appartement of één verhuurde eengezinswoning. De koopsom ligt tussen {minDeal} en {maxDeal} per aankoop. Daarbinnen valt veel: losse woningen, gebouwen en complexen tot {maxUnits} woningen, panden met een winkel en woningen erboven, en hele portefeuilles. <a href="{whatWeBuy}">Bekijk wat wij kopen</a>.</p>',
        },
      ],
    },
    {
      id: 'bod-en-prijs',
      title: 'Bod en prijs',
      items: [
        {
          q: 'Hoe snel ontvang ik een bod?',
          a: '<p>U ontvangt binnen {hours} uur een indicatief bod, dat wil zeggen binnen twee werkdagen nadat u uw gegevens heeft achtergelaten. Een indicatief bod is een eerste prijs op basis van het adres, het type woning en de huur. Na de bezichtiging en de controle van de stukken volgt het definitieve bod met de koopovereenkomst. <a href="{offer}">Vraag een bod aan</a>; het invullen kost ongeveer twee minuten.</p>',
        },
        {
          q: 'Hoe bepaalt Huurbaken de prijs?',
          a: '<p>Huurbaken bepaalt de prijs op basis van de woning in verhuurde staat, dus met de zittende huurder en het lopende contract. Daarbij tellen de huurinkomsten, het soort huurcontract (gereguleerd, middenhuur of vrije sector), de locatie, de staat van onderhoud en het energielabel. Bij het bod krijgt u een toelichting, zodat u kunt zien hoe de prijs is opgebouwd.</p>',
        },
        {
          q: 'Wat kost verkopen aan Huurbaken mij?',
          a: '<p>Verkopen aan Huurbaken kost u € 0 aan verkoopkosten. U betaalt geen makelaarscourtage, want Huurbaken is zelf de koper. Huurbaken koopt bovendien ‘kosten koper’: de koper betaalt de overdrachtsbelasting en de notariskosten van de overdracht. Het bod is ook gratis. Alleen kosten die bij uw eigen situatie horen, zoals het doorhalen van een hypotheek of eigen fiscaal advies, blijven voor uw rekening.</p>',
        },
        {
          q: 'Is het bod vrijblijvend?',
          a: '<p>Ja, het bod van Huurbaken is gratis en vrijblijvend. U zit nergens aan vast wanneer u een bod aanvraagt of ontvangt, en u mag het zonder opgaaf van reden naast u neerleggen. Ook de bezichtiging verplicht u tot niets. De verkoop is pas bindend wanneer u en Huurbaken de koopovereenkomst hebben ondertekend.</p>',
        },
        {
          q: 'Geldt er een financieringsvoorbehoud?',
          a: '<p>Nee, Huurbaken koopt zonder financieringsvoorbehoud. Een financieringsvoorbehoud is een voorwaarde waarmee een koper van de koop af kan als de bank geen lening geeft. Huurbaken betaalt met eigen middelen en heeft die voorwaarde niet nodig. Voor u betekent dat zekerheid: is de koopovereenkomst getekend, dan hangt de verkoop niet meer af van een bank. De koopsom ontvangt u op de dag van overdracht bij de notaris.</p>',
        },
        {
          q: 'Waarom verschilt de prijs van een verhuurde woning van die van een lege woning?',
          a: '<p>De prijs verschilt omdat de waarde van een verhuurde woning de huurinkomsten volgt, terwijl een koper die er zelf gaat wonen betaalt voor vrij gebruik. De prijs in verhuurde staat is daardoor meestal anders, en vaak lager, dan die van dezelfde woning leeg. Daar staat tegenover dat u nu verkoopt, met zekerheid, zonder te wachten tot de woning vrijkomt en zonder verkoopkosten.</p>',
        },
      ],
    },
    {
      id: 'huurders',
      title: 'Huurders',
      items: [
        {
          q: 'Wat gebeurt er met mijn huurders?',
          a: '<p>Uw huurders blijven gewoon wonen. Het huurcontract, de huurprijs en de waarborgsom lopen ongewijzigd door; alleen de verhuurder verandert. Dat volgt uit de Nederlandse regel ‘koop breekt geen huur’ (artikel 7:226 BW): bij verkoop gaat een huurovereenkomst over op de nieuwe eigenaar. Na de overdracht is Huurbaken het aanspreekpunt voor de huurder. <a href="{tenants}">Lees wat de verkoop voor huurders betekent</a>.</p>',
        },
        {
          q: 'Moet ik mijn huurders informeren?',
          a: '<p>Ons advies: informeer uw huurders zodra de verkoop rond is, dus nadat de koopovereenkomst is getekend. Huurbaken stelt daarvoor een gezamenlijke brief op, waarin u en wij uitleggen wie de nieuwe verhuurder wordt, vanaf welke datum en bij wie de huurder terechtkan. Zo hoort de huurder het van u en niet van een ander. Alleen de bezichtiging stemt u al eerder met de huurder af.</p>',
        },
        {
          q: 'Komen er bezichtigingen?',
          a: '<p>Alleen Huurbaken zelf komt de woning bekijken. Er komen geen vreemden over de vloer, er zijn geen kijkdagen en uw woning verschijnt niet op openbare woningsites. De bezichtiging plannen wij in overleg met u en de huurder, op een moment dat de huurder past. Zo blijft de verkoop discreet en heeft de huurder er zo weinig mogelijk last van.</p>',
        },
        {
          q: 'Wat gebeurt er met de waarborgsom?',
          a: '<p>De waarborgsom blijft van de huurder en gaat mee naar Huurbaken. Bij Huurbaken werkt dat zo: de waarborgsom die de huurder aan u heeft betaald, wordt bij de notaris met de koopsom verrekend. Huurbaken betaalt het bedrag aan het einde van de huur terug aan de huurder, volgens de afspraken in het huurcontract. De huurder hoeft niets opnieuw te betalen en u hoeft niets terug te storten.</p>',
        },
      ],
    },
    {
      id: 'over-huurbaken',
      title: 'Over Huurbaken',
      items: [
        {
          q: 'Wie is Huurbaken?',
          a: '<p>Huurbaken is een Duits bedrijf dat verhuurde woningen en gebouwen in Nederland rechtstreeks van eigenaren koopt. Huurbaken GmbH is in {founded} opgericht in Keulen en heeft een Nederlands kantoor in Arnhem. Het bedrijf kocht tot nu toe meer dan {units} woningen in {municipalities} gemeenten en houdt die voor de lange termijn aan. De huurders blijven er wonen. <a href="{about}">Lees meer over Huurbaken</a>.</p>',
        },
        {
          q: 'Is Huurbaken een makelaar?',
          a: '<p>Nee, Huurbaken is geen makelaar maar zelf de koper. Wij bemiddelen niet en zoeken geen andere koper voor uw woning: Huurbaken koopt met eigen middelen en wordt zelf eigenaar. Daarom betaalt u geen courtage en hoeft uw woning niet op een woningsite te staan. U heeft één gesprekspartner, van het eerste bod tot de overdracht bij de notaris.</p>',
        },
        {
          q: 'Waarom koopt een Duits bedrijf woningen in Nederland?',
          a: '<p>Huurbaken koopt uitsluitend in Nederland, omdat het zich sinds de oprichting in {founded} op één ding richt: verhuurde Nederlandse woningen kopen om ze lang te houden. Het hoofdkantoor is gevestigd in Keulen, het Nederlandse kantoor in Arnhem. U spreekt met ons in het Nederlands, en de koop verloopt naar Nederlands recht bij een Nederlandse notaris. Voor u als verkoper is het dus een gewone Nederlandse verkoop.</p>',
        },
        {
          q: 'Verkoopt Huurbaken de woningen weer door?',
          a: '<p>Nee, Huurbaken koopt om te houden. Wij kopen woningen niet om ze na korte tijd met winst door te verkopen. Huurbaken is een belegger voor de lange termijn: het blijft eigenaar en verhuurder, en de huur is waar het om gaat. Voor uw huurder betekent dat rust: één vaste verhuurder, met hetzelfde contract, dezelfde huur en dezelfde waarborgsom.</p>',
        },
        {
          q: 'Waar in Nederland koopt Huurbaken?',
          a: '<p>Huurbaken koopt verhuurde woningen in heel Nederland, in grote steden en in kleinere gemeenten. Tot nu toe kocht Huurbaken meer dan {units} woningen in {municipalities} gemeenten. De locatie telt mee in de prijs, maar geen regio is bij voorbaat uitgesloten. Buiten Nederland koopt Huurbaken niet, en ook vakantiewoningen en onbebouwde bouwkavels vallen af. Twijfelt u of uw woning past? <a href="{offer}">Vraag een vrijblijvend bod aan</a>.</p>',
        },
      ],
    },
  ],
  cta: {
    title: 'Liever een antwoord over uw eigen woning?',
    text: 'Laat in twee minuten uw gegevens achter. U ontvangt binnen 48\u00a0uur een indicatief bod, gratis en vrijblijvend.',
  },
};

const en: typeof nl = {
  meta: {
    title: 'FAQ: selling a rented property in the Netherlands',
    description:
      'Sell rented property in the Netherlands to Huurbaken: plain answers to 22 questions on the process, the offer and price, your tenants and the company itself.',
  },
  hero: {
    eyebrow: 'Frequently asked questions',
    title: 'Frequently asked questions about selling rented property',
    lead: 'Short, honest answers to what owners ask us most: about the sale, the offer, your tenants and Huurbaken itself.',
  },
  million: 'million',
  nav: {
    label: 'Topics',
    count: { one: 'question', other: 'questions' },
  },
  contact: {
    title: 'Is your question not listed?',
    text: 'Call or e-mail us. You will hear from someone who speaks your language and knows the file.',
    link: 'Go to the contact page',
  },
  groups: [
    {
      id: 'selling',
      title: 'Selling and the process',
      items: [
        {
          q: 'How do I sell my rented property to Huurbaken?',
          a: '<p>You sell in five steps. You leave your details, which takes about two minutes, and Huurbaken makes an indicative offer within {hours} hours (two working days). A viewing and document checks follow, then the final offer with the purchase agreement and the transfer at the civil-law notary. You receive the purchase price on the day of transfer. Your tenants stay. <a href="{howItWorks}">See the process step by step</a>.</p>',
        },
        {
          q: 'Does my property have to be vacant before I can sell?',
          a: '<p>No, your property does not have to be vacant. Huurbaken buys homes in rented state: the lease continues and the tenant stays in the home. You do not need to end a tenancy, wait for the tenant to leave or carry an empty property in the meantime. After the transfer, Huurbaken is the new landlord.</p>',
        },
        {
          q: 'How long does the sale take?',
          a: '<p>A sale to Huurbaken takes {weeks} weeks on average, from first contact to the transfer at the civil-law notary. You receive the indicative offer within {hours} hours. The viewing, the document checks and the purchase agreement follow. Because Huurbaken buys with its own funds, nobody has to wait for a bank. If you would like to transfer sooner or later, that can be agreed.</p>',
        },
        {
          q: 'Which documents do I need?',
          a: '<p>You need no documents for a first offer: the address, the type of property and the current rent are enough. For the final offer Huurbaken asks for the lease, an overview of the rent and the deposit paid and, if you have it, the energy label. For an apartment, add the documents of the owners’ association (VvE in Dutch). If something is missing, we work out with you how to obtain it.</p>',
        },
        {
          q: 'Can I choose the transfer date myself?',
          a: '<p>Yes, you choose the transfer date in consultation with Huurbaken. On average the transfer at the civil-law notary takes place {weeks} weeks after first contact, but earlier or later is possible. Some owners want to complete quickly; others pick a date that suits a move or the settlement of an estate. The agreed date is recorded in the purchase agreement.</p>',
        },
        {
          q: 'Does Huurbaken buy properties with overdue maintenance or a low energy label?',
          a: '<p>Yes, Huurbaken buys rented homes in any condition and with any energy label. You do not have to repair or upgrade anything before the sale. The condition of the property and its energy label do count towards the price, and we explain how in the offer. After the transfer Huurbaken, as the new owner, is responsible for maintenance.</p>',
        },
        {
          q: 'Does Huurbaken also buy a single home?',
          a: '<p>Yes, Huurbaken also buys a single rented apartment or a single rented family home. The purchase price per transaction lies between {minDeal} and {maxDeal}. That covers a lot: individual homes, buildings and complexes of up to {maxUnits} homes, mixed-use buildings with a shop and homes above, and entire portfolios. <a href="{whatWeBuy}">See what we buy</a>.</p>',
        },
      ],
    },
    {
      id: 'offer-and-price',
      title: 'Offer and price',
      items: [
        {
          q: 'How quickly will I receive an offer?',
          a: '<p>You receive an indicative offer within {hours} hours, meaning within two working days of leaving your details. An indicative offer is a first price based on the address, the type of property and the rent. After the viewing and the document checks, the final offer follows together with the purchase agreement. <a href="{offer}">Request an offer</a>; the form takes about two minutes.</p>',
        },
        {
          q: 'How does Huurbaken determine the price?',
          a: '<p>Huurbaken prices the property in rented state, that is, with the sitting tenant and the current lease. What counts is the rental income, the type of lease (regulated, mid-rent or free sector), the location, the state of maintenance and the energy label. The offer comes with an explanation, so you can see how the price is built up.</p>',
        },
        {
          q: 'What does selling to Huurbaken cost me?',
          a: '<p>Selling to Huurbaken costs you €0 in seller fees. You pay no broker commission, because Huurbaken is the buyer itself. Huurbaken also buys <em lang="nl">kosten koper</em>, a Dutch term meaning the buyer pays the transfer tax and the notary’s fees for the transfer. The offer is free as well. Only costs tied to your own situation, such as discharging a mortgage or your own tax advice, remain yours.</p>',
        },
        {
          q: 'Is the offer without obligation?',
          a: '<p>Yes, the offer from Huurbaken is free and without obligation. Requesting or receiving an offer commits you to nothing, and you may decline it without giving a reason. The viewing does not commit you either. The sale only becomes binding once you and Huurbaken have signed the purchase agreement.</p>',
        },
        {
          q: 'Is the purchase subject to a financing condition?',
          a: '<p>No, Huurbaken buys without a financing condition. A financing condition (<em lang="nl">financieringsvoorbehoud</em>) lets a buyer withdraw from the purchase if a bank refuses the loan. Huurbaken pays with its own funds and does not need that clause. For you this means certainty: once the purchase agreement is signed, the sale no longer depends on a bank. You receive the purchase price on the day of transfer at the civil-law notary.</p>',
        },
        {
          q: 'Why does the price of a rented home differ from that of a vacant home?',
          a: '<p>The price differs because the value of a rented home follows its rental income, whereas a buyer who will live there pays for free use of the home. The price in rented state is therefore usually different, and often lower, than that of the same home when vacant. In return you sell now, with certainty, without waiting for the home to become vacant and without seller fees.</p>',
        },
      ],
    },
    {
      id: 'tenants',
      title: 'Tenants',
      items: [
        {
          q: 'What happens to my tenants?',
          a: '<p>Your tenants simply stay. The lease, the rent and the deposit continue unchanged; only the landlord changes. This follows from the Dutch rule <em lang="nl">koop breekt geen huur</em>, ‘a sale does not break a tenancy’ (article 7:226 of the Dutch Civil Code): when a property is sold, the lease passes to the new owner. After the transfer Huurbaken is the tenant’s point of contact. <a href="{tenants}">Read what the sale means for tenants</a>.</p>',
        },
        {
          q: 'Do I have to inform my tenants?',
          a: '<p>Our advice: inform your tenants once the sale is agreed, that is, after the purchase agreement has been signed. Huurbaken drafts a joint letter for this, in which you and we explain who the new landlord will be, from which date, and whom the tenant can turn to. That way the tenant hears it from you and not from someone else. Only the viewing is arranged with the tenant earlier.</p>',
        },
        {
          q: 'Will there be viewings?',
          a: '<p>Only Huurbaken itself comes to view the property. There are no strangers in the home, no open days, and your property is not listed on public property sites. We plan the viewing together with you and the tenant, at a time that suits the tenant. The sale stays discreet and the tenant is disturbed as little as possible.</p>',
        },
        {
          q: 'What happens to the deposit?',
          a: '<p>The deposit remains the tenant’s money and moves with the lease to Huurbaken. This is how Huurbaken handles it: the deposit the tenant paid to you is settled against the purchase price at the civil-law notary. Huurbaken repays the amount to the tenant at the end of the tenancy, as agreed in the lease. The tenant pays nothing again and you do not have to refund anything.</p>',
        },
      ],
    },
    {
      id: 'about-huurbaken',
      title: 'About Huurbaken',
      items: [
        {
          q: 'Who is Huurbaken?',
          a: '<p>Huurbaken is a German company that buys rented homes and buildings in the Netherlands directly from their owners. Huurbaken GmbH was founded in Cologne in {founded} and has a Dutch office in Arnhem. The company has bought more than {units} homes in {municipalities} municipalities so far and holds them for the long term. The tenants stay in their homes. <a href="{about}">Read more about Huurbaken</a>.</p>',
        },
        {
          q: 'Is Huurbaken an estate agent?',
          a: '<p>No, Huurbaken is not an estate agent or broker; it is the buyer itself. We do not act as an intermediary or look for another buyer: Huurbaken buys with its own funds and becomes the owner. That is why you pay no commission and your property does not need to appear on a property site. You deal with one party, from the first offer to the transfer at the civil-law notary.</p>',
        },
        {
          q: 'Why does a German company buy homes in the Netherlands?',
          a: '<p>Huurbaken buys only in the Netherlands, because it has focused on one thing since it was founded in {founded}: buying rented Dutch homes to hold them for the long term. The head office is in Cologne, the Dutch office in Arnhem. You can deal with us in Dutch or English, and the purchase is made under Dutch law at a Dutch civil-law notary. For you as the seller it is an ordinary Dutch sale.</p>',
        },
        {
          q: 'Does Huurbaken sell the homes on?',
          a: '<p>No, Huurbaken buys to hold. We do not buy homes to sell them on at a profit a short time later. Huurbaken is a long-term investor: it remains the owner and the landlord, and the rent is what matters. For your tenant that means stability: one fixed landlord, with the same lease, the same rent and the same deposit.</p>',
        },
        {
          q: 'Where in the Netherlands does Huurbaken buy?',
          a: '<p>Huurbaken buys rented homes throughout the Netherlands, in large cities and in smaller municipalities. So far Huurbaken has bought more than {units} homes in {municipalities} municipalities. Location counts towards the price, but no region is excluded in advance. Huurbaken does not buy outside the Netherlands, nor does it buy holiday homes or vacant building plots. Not sure whether your property fits? <a href="{offer}">Request an offer without obligation</a>.</p>',
        },
      ],
    },
  ],
  cta: {
    title: 'Prefer an answer about your own property?',
    text: 'Leave your details in two minutes. You will receive an indicative offer within 48\u00a0hours, free and without obligation.',
  },
};

export default { nl, en } satisfies Record<Lang, typeof nl>;
