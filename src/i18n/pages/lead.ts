import type { Lang } from '@/i18n/config';

/**
 * Copy for the lead form and the rent indicator.
 * Placeholders: {hours} = company.stats.offerHours, {current}/{total} = wizard step.
 */
const nl = {
  form: {
    compactHeading: 'Ontvang binnen {hours} uur een indicatief bod',
    fullHeading: 'Uw aanvraag in twee stappen',
    fullIntro: 'Eerst uw vastgoed, daarna uw contactgegevens.',
    progress: 'Stap {current} van {total}',
    optional: 'optioneel',
    steps: { property: 'Uw vastgoed', details: 'Uw gegevens' },
    propertyType: {
      label: 'Wat wilt u verkopen?',
      options: {
        apartment: 'Appartement',
        house: 'Eengezinswoning',
        multi_unit: 'Meerdere woningen of complex',
        mixed_use: 'Woon-winkelpand',
        portfolio: 'Portefeuille',
      },
      /** Compact variant; each must be contained in the full label (it stays the accessible name). */
      shortOptions: {
        apartment: 'Appartement',
        // Soft hyphen: in narrow cards the word breaks as "Eengezins-woning", never mid-syllable.
        house: 'Eengezins\u00ADwoning',
        multi_unit: 'Complex',
        mixed_use: 'Woon-winkelpand',
        portfolio: 'Portefeuille',
      },
    },
    location: { label: 'Plaats of postcode', placeholder: 'Bijv. Arnhem of 6811 AB' },
    units: { label: 'Aantal verhuurde woningen', shortLabel: 'Aantal woningen' },
    monthlyRent: {
      label: 'Totale kale huur per maand (EUR)',
      hint: 'Een schatting is voldoende.',
      placeholder: 'Bijv. 1250',
      shortLabel: 'Huur per maand (€)',
      shortPlaceholder: 'Optioneel',
    },
    name: { label: 'Naam' },
    email: { label: 'E-mailadres' },
    phone: { label: 'Telefoonnummer', hint: 'Zo bereiken wij u sneller.' },
    contactPreference: {
      label: 'Hoe mogen wij u benaderen?',
      options: { none: 'Geen voorkeur', phone: 'Telefonisch', email: 'Per e-mail' },
    },
    message: {
      label: 'Toelichting',
      hint: 'Bijvoorbeeld het type huurcontract, de staat van onderhoud of het gewenste moment van overdracht.',
    },
    consent: {
      before: 'Ik ga ermee akkoord dat Huurbaken mijn gegevens gebruikt om contact met mij op te nemen over deze aanvraag. Lees de ',
      link: 'privacyverklaring',
      after: '.',
    },
    honeypot: 'Laat dit veld leeg',
    next: 'Volgende stap',
    back: 'Terug',
    submit: 'Vraag mijn bod aan',
    sending: 'Bezig met verzenden…',
    reassurance: ['Gratis en vrijblijvend', 'Uw huurders blijven', 'Discreet'],
    errors: {
      property_type: 'Kies wat u wilt verkopen.',
      location: 'Vul een plaats of postcode in.',
      units: 'Vul een aantal in van 1 tot en met 500.',
      monthly_rent: 'Vul een bedrag in hele euro’s in, of laat dit veld leeg.',
      name: 'Vul uw naam in.',
      email_required: 'Vul uw e-mailadres in.',
      email_invalid: 'Dit e-mailadres lijkt niet te kloppen. Controleer het, bijvoorbeeld naam@voorbeeld.nl.',
      phone: 'Dit telefoonnummer lijkt niet te kloppen. Controleer het of laat dit veld leeg.',
      consent: 'Geef uw akkoord, zodat wij contact met u mogen opnemen.',
      summary: 'Nog niet alles is ingevuld.',
    },
    failure: {
      title: 'Verzenden is niet gelukt',
      body: 'Uw gegevens staan nog in het formulier. Probeer het opnieuw, of neem direct contact met ons op:',
      callLabel: 'Bel',
      mailLabel: 'Mail',
      retry: 'Opnieuw proberen',
    },
    emailSubject: 'Nieuwe aanvraag via huurbaken-website',
  },
  indicator: {
    heading: 'Wat is een verhuurde woning waard?',
    intro:
      'De waarde van een verhuurde woning hangt vooral af van de huur die zij opbrengt. Met deze rekenhulp ziet u in een paar seconden een eerste bandbreedte.',
    rentLabel: 'Totale kale huur per maand (EUR)',
    rentHint: 'Alle woningen samen, zonder servicekosten.',
    sliderLabel: 'Kale huur per maand, schuifregelaar',
    unitsLabel: 'Aantal woningen',
    annualLabel: 'Jaarhuur',
    rangeLabel: 'Indicatieve waarde in verhuurde staat',
    perHomeLabel: 'Gemiddeld per woning',
    rangeSeparator: 'tot',
    method:
      'Zo rekenen wij: de jaarhuur gedeeld door een bruto aanvangsrendement van 5 tot 7%. Dat is ongeveer 14 tot 20 keer de jaarhuur.',
    disclaimer:
      'Dit is een rekenvoorbeeld, geen bod. Ligging, huurvoorwaarden, staat van onderhoud en energielabel bepalen het werkelijke bedrag.',
    cta: 'Vraag een onderbouwd bod aan',
  },
};

const en: typeof nl = {
  form: {
    compactHeading: 'Get an indicative offer within {hours} hours',
    fullHeading: 'Your request in two steps',
    fullIntro: 'First your property, then your contact details.',
    progress: 'Step {current} of {total}',
    optional: 'optional',
    steps: { property: 'Your property', details: 'Your details' },
    propertyType: {
      label: 'What would you like to sell?',
      options: {
        apartment: 'Apartment',
        house: 'Family home',
        multi_unit: 'Multi-unit building',
        mixed_use: 'Mixed-use building',
        portfolio: 'Portfolio',
      },
      shortOptions: {
        apartment: 'Apartment',
        house: 'Family home',
        multi_unit: 'Multi-unit',
        mixed_use: 'Mixed-use',
        portfolio: 'Portfolio',
      },
    },
    location: { label: 'Town or postcode', placeholder: 'E.g. Arnhem or 6811 AB' },
    units: { label: 'Number of rented homes', shortLabel: 'Number of homes' },
    monthlyRent: {
      label: 'Total basic rent per month (EUR)',
      hint: 'An estimate is fine.',
      placeholder: 'E.g. 1250',
      shortLabel: 'Rent per month (€)',
      shortPlaceholder: 'Optional',
    },
    name: { label: 'Name' },
    email: { label: 'E-mail address' },
    phone: { label: 'Phone number', hint: 'Lets us reach you faster.' },
    contactPreference: {
      label: 'How may we contact you?',
      options: { none: 'No preference', phone: 'By phone', email: 'By e-mail' },
    },
    message: {
      label: 'Additional information',
      hint: 'For example the type of lease, the condition of the property or your preferred transfer date.',
    },
    consent: {
      before: 'I agree that Huurbaken uses my details to contact me about this request. Read the ',
      link: 'privacy statement',
      after: '.',
    },
    honeypot: 'Leave this field empty',
    next: 'Next step',
    back: 'Back',
    submit: 'Request my offer',
    sending: 'Sending…',
    reassurance: ['Free and without obligation', 'Your tenants stay', 'Discreet'],
    errors: {
      property_type: 'Choose what you would like to sell.',
      location: 'Enter a town or postcode.',
      units: 'Enter a number from 1 to 500.',
      monthly_rent: 'Enter an amount in whole euros, or leave this field empty.',
      name: 'Enter your name.',
      email_required: 'Enter your e-mail address.',
      email_invalid: 'This e-mail address does not look right. Please check it, for example name@example.com.',
      phone: 'This phone number does not look right. Please check it or leave this field empty.',
      consent: 'Please give your consent so that we may contact you.',
      summary: 'Some details are still missing.',
    },
    failure: {
      title: 'Your request could not be sent',
      body: 'Your details are still in the form. Please try again, or contact us directly:',
      callLabel: 'Call',
      mailLabel: 'E-mail',
      retry: 'Try again',
    },
    emailSubject: 'New request via the Huurbaken website',
  },
  indicator: {
    heading: 'What is a rented home worth?',
    intro:
      'The value of a rented home depends mainly on the rent it brings in. This calculator shows you a first range in a few seconds.',
    rentLabel: 'Total basic rent per month (EUR)',
    rentHint: 'All homes together, excluding service charges.',
    sliderLabel: 'Basic rent per month, slider',
    unitsLabel: 'Number of homes',
    annualLabel: 'Annual rent',
    rangeLabel: 'Indicative value in rented state',
    perHomeLabel: 'Average per home',
    rangeSeparator: 'to',
    method:
      'How we calculate: the annual rent divided by a gross initial yield of 5 to 7%. That is roughly 14 to 20 times the annual rent.',
    disclaimer:
      'This is a calculation example, not an offer. Location, lease terms, condition and energy label determine the actual figure.',
    cta: 'Request a substantiated offer',
  },
};

export default { nl, en } satisfies Record<Lang, typeof nl>;
