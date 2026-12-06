/**
 * Company fact sheet. Huurbaken is a FICTIONAL company: every value here is test data.
 * - Phone: number from the German regulator's range reserved for fiction (Köln 0221 4710 xxx).
 * - E-mail: reserved ".example" TLD. Street names: "Musterstraße" / "Voorbeeldlaan" = "Example St".
 * Pages, footer, JSON-LD and llms.txt must take facts from here so they never contradict each other.
 */
export const company = {
  name: 'Huurbaken',
  legalName: 'Huurbaken GmbH',
  founded: 2014,
  email: 'hallo@huurbaken.example',
  phone: { display: '+49 221 4710 142', href: 'tel:+492214710142' },
  languages: ['nl', 'de', 'en'],
  hours: { nl: 'ma t/m vr, 9.00–18.00 uur', en: 'Mon–Fri, 9:00–18:00 (CET)' },
  hq: {
    street: 'Musterstraße 12',
    postalCode: '50667',
    city: { nl: 'Keulen', en: 'Cologne' },
    country: { nl: 'Duitsland', en: 'Germany' },
    countryCode: 'DE',
  },
  nlOffice: {
    street: 'Voorbeeldlaan 8',
    postalCode: '6811 AB',
    city: { nl: 'Arnhem', en: 'Arnhem' },
    country: { nl: 'Nederland', en: 'Netherlands' },
    countryCode: 'NL',
  },
  registry: { court: 'Amtsgericht Köln', number: 'HRB 00000', vatId: 'DE000000000' },
  team: [
    { name: 'Jonas Brinkmann', initials: 'JB', role: { nl: 'Directeur (Geschäftsführer)', en: 'Managing Director' } },
    { name: 'Marieke van Dalen', initials: 'MD', role: { nl: 'Hoofd Aankoop Nederland', en: 'Head of Acquisitions, Netherlands' } },
    { name: 'Lukas Hartmann', initials: 'LH', role: { nl: 'Hoofd Vastgoedbeheer', en: 'Head of Asset Management' } },
    { name: 'Sanne de Wit', initials: 'SW', role: { nl: 'Huurderscontact', en: 'Tenant Relations' } },
  ],
  /** Headline numbers (fictional). Use these exact figures everywhere. */
  stats: {
    unitsBought: 640,
    municipalities: 38,
    offerHours: 48,
    avgWeeksToClose: 6,
    sellerFeeEuro: 0,
    minUnits: 1,
    maxUnits: 150,
    minDealEuro: 150_000,
    maxDealEuro: 25_000_000,
  },
} as const;

export type Company = typeof company;
