import type { Lang } from '@/i18n/config';

/** "For tenants" page. Tokens in braces ({name}) are filled from `company` in the view. */
const nl = {
  meta: {
    title: 'Woning met huurder verkocht: wat verandert er voor u?',
    description:
      'Uw verhuurder verkoopt aan Huurbaken? Uw huurcontract, huurprijs en waarborgsom blijven gelijk: koop breekt geen huur. Lees wat er wel en niet verandert.',
  },
  hero: {
    eyebrow: 'Voor huurders',
    title: 'Uw verhuurder verkoopt aan Huurbaken. Wat verandert er voor u?',
    lead: 'Bijna niets. U blijft wonen waar u woont, met hetzelfde huurcontract en dezelfde huur. U krijgt alleen een nieuwe verhuurder, en één vast aanspreekpunt.',
    cta: 'Stel uw vraag',
    faqLink: 'Naar de veelgestelde vragen',
  },
  answer: {
    text: 'Uw huurcontract, uw huurprijs en uw waarborgsom blijven precies zoals ze zijn. In Nederland beëindigt een verkoop de huur niet: <em>koop breekt geen huur</em> (artikel 7:226 van het Burgerlijk Wetboek). U krijgt alleen een nieuwe verhuurder, Huurbaken, en een vast aanspreekpunt voor vragen en reparaties.',
  },
  same: {
    title: 'Wat blijft hetzelfde?',
    intro: 'Alles wat in uw huurcontract staat. Huurbaken neemt de afspraken over zoals ze zijn.',
    items: [
      'Uw huurcontract en de looptijd',
      'Uw huurprijs en servicekosten',
      'Uw waarborgsom',
      'Uw rechten als huurder',
    ],
    note: 'Wettelijk geregeld in artikel 7:226 van het Burgerlijk Wetboek.',
  },
  changes: {
    title: 'Wat verandert er wel?',
    intro: 'Drie praktische dingen. U krijgt ze altijd schriftelijk en ruim van tevoren te horen.',
    items: [
      {
        title: 'De naam van uw verhuurder',
        text: 'Vanaf de dag van overdracht is Huurbaken uw verhuurder.',
      },
      {
        title: 'Het rekeningnummer voor de huur',
        text: 'Dat verandert pas nadat u daarover een brief heeft ontvangen van uw huidige verhuurder én van Huurbaken. Tot die tijd betaalt u zoals u gewend bent.',
      },
      {
        title: 'Uw aanspreekpunt',
        text: 'Voor vragen en reparaties belt of mailt u voortaan met ons huurderscontact.',
      },
    ],
  },
  law: {
    eyebrow: 'De wet in gewone taal',
    title: 'Wat betekent ‘koop breekt geen huur’?',
    paragraphs: [
      '‘Koop breekt geen huur’ betekent dat uw huurcontract gewoon doorloopt als de woning een andere eigenaar krijgt. De nieuwe eigenaar wordt uw verhuurder en neemt de rechten en plichten van de vorige verhuurder over. Dat staat in artikel 7:226 van het Burgerlijk Wetboek.',
      'U hoeft daar niets voor te doen. U tekent geen nieuw contract en u hoeft nergens mee in te stemmen. De verkoop is op zichzelf geen reden om uw huur op te zeggen of uw contract aan te passen.',
      'Huurbaken koopt woningen juist omdat ze verhuurd zijn. Wij kopen om te houden: uw woning blijft een huurwoning, en u blijft de huurder.',
    ],
    termLabel: 'Begrip',
    term: 'Koop breekt geen huur',
    definition: 'Wettelijke regel: bij verkoop van een verhuurde woning gaat het huurcontract ongewijzigd over op de nieuwe eigenaar.',
    source: 'Artikel 7:226 Burgerlijk Wetboek',
  },
  viewing: {
    eyebrow: 'Bezichtiging',
    title: 'Komt er iemand bij mij thuis kijken?',
    lead: 'Ja, één keer. Voordat Huurbaken een definitief bod doet, bekijkt een medewerker van Huurbaken de woning. Dat gebeurt altijd op afspraak, op een moment dat u past, en uw verhuurder laat het u vooraf weten. Er komen geen kijkdagen en geen onbekende kijkers.',
    points: [
      {
        title: 'Eén bezichtiging',
        text: 'Eén bezoek van een medewerker van Huurbaken, soms samen met een bouwkundige. Meestal duurt het minder dan een uur.',
      },
      {
        title: 'Op een moment dat u past',
        text: 'Uw verhuurder kondigt de bezichtiging aan. Daarna spreken wij een dag en tijd af die u schikt.',
      },
      {
        title: 'Geen onbekenden aan de deur',
        text: 'Uw woning komt niet op een woningsite te staan. Er zijn geen kijkdagen en er komt geen bord in de tuin.',
      },
    ],
  },
  contact: {
    eyebrow: 'Uw aanspreekpunt',
    title: 'Bij wie kan ik terecht?',
    lead: 'Bij {name}, ons huurderscontact. Zij is vanaf de dag van overdracht uw vaste aanspreekpunt en spreekt Nederlands. U krijgt binnen twee werkdagen antwoord.',
    topicsLabel: 'Waarvoor u ons kunt bereiken',
    topics: [
      'Een reparatie of gebrek melden',
      'Vragen over uw huur of servicekosten',
      'Vragen over de verkoop en de overdracht',
    ],
    phone: 'Telefoon',
    email: 'E-mail',
    hours: 'Bereikbaar',
    reply: 'Antwoord binnen twee werkdagen',
    safetyTitle: 'Let op bij betaalverzoeken',
    safety:
      'Huurbaken vraagt u nooit per telefoon, sms of via een link in een e\u2011mail om uw huur naar een ander rekeningnummer over te maken. Een nieuw rekeningnummer ontvangt u altijd per brief, van uw huidige verhuurder én van Huurbaken. Twijfelt u? Bel ons.',
  },
  faq: {
    eyebrow: 'Veelgestelde vragen',
    title: 'Vragen van huurders',
    lead: 'Staat uw vraag er niet bij? Neem gerust contact op; u krijgt binnen twee werkdagen antwoord.',
    items: [
      {
        q: 'Moet ik verhuizen als mijn woning wordt verkocht?',
        a: 'Nee. Huurbaken koopt uw woning in verhuurde staat: met u als huurder erin. Uw huurcontract loopt door en u blijft wonen waar u woont. Dat volgt uit de regel <em>koop breekt geen huur</em> (artikel 7:226 van het Burgerlijk Wetboek).',
      },
      {
        q: 'Gaat mijn huur omhoog door de verkoop?',
        a: 'Nee. De verkoop verandert niets aan uw huurprijs of servicekosten. Latere huurverhogingen volgen de afspraken in uw huurcontract en de wettelijke regels, precies zoals bij uw huidige verhuurder.',
      },
      {
        q: 'Krijg ik een nieuw huurcontract?',
        a: 'Nee. Uw bestaande huurcontract blijft geldig, met dezelfde afspraken en dezelfde looptijd. U hoeft niets te tekenen. U ontvangt alleen een brief met de naam en de gegevens van uw nieuwe verhuurder.',
      },
      {
        q: 'Wat gebeurt er met mijn waarborgsom?',
        a: 'Huurbaken neemt uw waarborgsom bij de overdracht over van uw huidige verhuurder. U hoeft niets opnieuw te betalen. Aan het einde van de huur rekent Huurbaken de waarborgsom met u af volgens uw huurcontract.',
      },
      {
        q: 'Wie doet reparaties na de verkoop?',
        a: 'Huurbaken. Vanaf de dag van overdracht meldt u reparaties en gebreken bij ons huurderscontact, per telefoon of e-mail. Tot die dag blijft uw huidige verhuurder uw aanspreekpunt.',
      },
      {
        q: 'Kan ik mijn woning zelf kopen?',
        a: 'Dat kunt u aan uw verhuurder laten weten. Aan wie de eigenaar verkoopt, beslist de eigenaar zelf; Huurbaken staat daarbuiten.',
      },
    ],
  },
  owner: {
    title: 'Bent u eigenaar van een verhuurde woning?',
    text: 'Zo gaan wij met uw huurders om. Wilt u weten wat uw woning in verhuurde staat waard is? U ontvangt binnen 48 uur een indicatief bod, gratis en vrijblijvend.',
  },
  cta: {
    title: 'Nog een vraag over uw huurwoning?',
    text: 'Bel of schrijf ons. U krijgt binnen twee werkdagen antwoord, in het Nederlands.',
    primary: 'Neem contact op',
  },
};

const en: typeof nl = {
  meta: {
    title: 'Your rented home has been sold: what changes for you?',
    description:
      'Is your landlord selling to Huurbaken? Your tenancy agreement, rent and deposit stay the same under Dutch law. Read what changes for you and what does not.',
  },
  hero: {
    eyebrow: 'For tenants',
    title: 'Your landlord is selling to Huurbaken. What changes for you?',
    lead: 'Almost nothing. You stay in your home, with the same tenancy agreement and the same rent. You only get a new landlord, and one fixed point of contact.',
    cta: 'Ask your question',
    faqLink: 'Go to the tenant questions',
  },
  answer: {
    text: 'Your tenancy agreement, your rent and your deposit stay exactly as they are. Under Dutch law a sale does not end a tenancy: <em lang="nl">koop breekt geen huur</em> (article 7:226 of the Dutch Civil Code). You only get a new landlord, Huurbaken, and a fixed contact person for questions and repairs.',
  },
  same: {
    title: 'What stays the same?',
    intro: 'Everything in your tenancy agreement. Huurbaken takes over the arrangements as they are.',
    items: [
      'Your tenancy agreement and its term',
      'Your rent and service charges',
      'Your deposit',
      'Your rights as a tenant',
    ],
    note: 'Laid down by law in article 7:226 of the Dutch Civil Code.',
  },
  changes: {
    title: 'What does change?',
    intro: 'Three practical things. You always hear about them in writing and well in advance.',
    items: [
      {
        title: 'The name of your landlord',
        text: 'From the day of transfer, Huurbaken is your landlord.',
      },
      {
        title: 'The account number for your rent',
        text: 'Only after you have received a letter from both your current landlord and Huurbaken. Until then you pay as you always have.',
      },
      {
        title: 'Your point of contact',
        text: 'For questions and repairs you call or e-mail our tenant relations contact.',
      },
    ],
  },
  law: {
    eyebrow: 'The law in plain language',
    title: 'What does ‘koop breekt geen huur’ mean?',
    paragraphs: [
      '‘Koop breekt geen huur’ translates as ‘a sale does not break a tenancy’. It means your tenancy agreement simply continues when your home gets a new owner. The new owner becomes your landlord and takes over the rights and duties of the previous one. This is laid down in article 7:226 of the Dutch Civil Code.',
      'You do not have to do anything. You do not sign a new agreement and you do not have to consent to anything. The sale in itself is no reason to end your tenancy or to change your agreement.',
      'Huurbaken buys homes precisely because they are let. We buy to keep: your home remains a rented home, and you remain the tenant.',
    ],
    termLabel: 'Term',
    term: 'Koop breekt geen huur',
    definition: 'Statutory rule: when a rented home is sold, the tenancy agreement passes unchanged to the new owner.',
    source: 'Article 7:226 of the Dutch Civil Code',
  },
  viewing: {
    eyebrow: 'Viewing',
    title: 'Will someone come to look at my home?',
    lead: 'Yes, once. Before Huurbaken makes a final offer, a member of the Huurbaken team views the home. This is always by appointment, at a time that suits you, and your landlord informs you first. There are no open days and no strangers coming round.',
    points: [
      {
        title: 'One viewing',
        text: 'One visit by a member of the Huurbaken team, sometimes with a building surveyor. It usually takes less than an hour.',
      },
      {
        title: 'At a time that suits you',
        text: 'Your landlord announces the viewing. We then agree a day and time that works for you.',
      },
      {
        title: 'No strangers at the door',
        text: 'Your home is not listed on any property website. There are no open days and no sign in the garden.',
      },
    ],
  },
  contact: {
    eyebrow: 'Your point of contact',
    title: 'Who can I turn to?',
    lead: '{name}, our tenant relations contact. From the day of transfer she is your fixed point of contact, in Dutch or in English. You will receive a reply within two working days.',
    topicsLabel: 'What you can contact us about',
    topics: [
      'Reporting a repair or a defect',
      'Questions about your rent or service charges',
      'Questions about the sale and the transfer',
    ],
    phone: 'Phone',
    email: 'E-mail',
    hours: 'Available',
    reply: 'Reply within two working days',
    safetyTitle: 'Be careful with payment requests',
    safety:
      'Huurbaken never asks you by phone, by text message or through a link in an e\u2011mail to pay your rent into a different account. A new account number always arrives by letter, from your current landlord and from Huurbaken. In doubt? Call us.',
  },
  faq: {
    eyebrow: 'Frequently asked questions',
    title: 'Questions from tenants',
    lead: 'Is your question not listed? Feel free to ask; you will receive a reply within two working days.',
    items: [
      {
        q: 'Do I have to move out if my home is sold?',
        a: 'No. Huurbaken buys your home in rented state: with you living in it as the tenant. Your tenancy agreement continues and you stay where you are. This follows from the Dutch rule <em lang="nl">koop breekt geen huur</em>, a sale does not end a tenancy (article 7:226 of the Dutch Civil Code).',
      },
      {
        q: 'Will my rent go up because of the sale?',
        a: 'No. The sale changes nothing about your rent or service charges. Later rent increases follow your tenancy agreement and the statutory rules, exactly as they would with your current landlord.',
      },
      {
        q: 'Do I get a new tenancy agreement?',
        a: 'No. Your existing tenancy agreement remains valid, with the same terms and the same duration. You do not have to sign anything. You only receive a letter with the name and details of your new landlord.',
      },
      {
        q: 'What happens to my deposit?',
        a: 'Huurbaken takes over your deposit from your current landlord at transfer. You do not pay anything again. At the end of the tenancy Huurbaken settles the deposit with you as set out in your tenancy agreement.',
      },
      {
        q: 'Who carries out repairs after the sale?',
        a: 'Huurbaken. From the day of transfer you report repairs and defects to our tenant relations contact, by phone or e-mail. Until that day your current landlord remains your point of contact.',
      },
      {
        q: 'Can I buy my home myself?',
        a: 'You can let your landlord know. The owner decides who to sell to; Huurbaken has no part in that.',
      },
    ],
  },
  owner: {
    title: 'Do you own a rented home?',
    text: 'This is how we treat your tenants. Would you like to know what your property is worth in rented state? You will receive an indicative offer within 48 hours, free of charge and without obligation.',
  },
  cta: {
    title: 'Another question about your rented home?',
    text: 'Call or write to us. You will receive a reply within two working days, in Dutch or in English.',
    primary: 'Get in touch',
  },
};

export default { nl, en } satisfies Record<Lang, typeof nl>;
