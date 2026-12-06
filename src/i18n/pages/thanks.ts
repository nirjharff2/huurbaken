import type { Lang } from '@/i18n/config';
import { company } from '@/data/company';

const hours = company.stats.offerHours;
const weeks = company.stats.avgWeeksToClose;

const nl = {
  meta: {
    title: 'Bedankt voor uw aanvraag',
    description: `Uw aanvraag is binnen. Huurbaken bevestigt uw gegevens binnen één werkdag en stuurt u binnen ${hours} uur een indicatief bod op uw verhuurde vastgoed.`,
  },
  hero: {
    eyebrow: 'Aanvraag ontvangen',
    title: 'Bedankt voor uw aanvraag',
    lead: `Wij gaan voor u aan het werk. Binnen ${hours} uur ontvangt u ons indicatieve bod. U hoeft nu niets meer te doen.`,
  },
  steps: {
    title: 'Wat gebeurt er nu?',
    items: [
      {
        title: 'Wij bevestigen uw gegevens',
        text: 'Wij bellen of mailen u om uw gegevens te bevestigen en een enkele vraag te stellen.',
        meta: 'Binnen één werkdag',
      },
      {
        title: 'U ontvangt een indicatief bod',
        text: 'Schriftelijk, gebaseerd op huur, ligging en staat van uw vastgoed.',
        meta: `Binnen ${hours} uur`,
      },
      {
        title: 'U beslist in uw eigen tempo',
        text: 'Het bod is vrijblijvend. Wilt u verder, dan plannen wij een bezichtiging in overleg met uw huurders.',
        meta: 'Geen verplichtingen',
      },
    ],
  },
  meanwhile: {
    title: 'In de tussentijd',
    lead: 'Wilt u zich alvast inlezen? Deze pagina’s beantwoorden de vragen die eigenaren het vaakst stellen.',
    cards: {
      howItWorks: {
        title: 'Zo verloopt de verkoop',
        text: `De vijf stappen van aanvraag tot notaris, in gemiddeld ${weeks} weken.`,
        linkLabel: 'Bekijk de stappen',
      },
      tenants: {
        title: 'Wat verandert er voor uw huurders?',
        text: 'Huurcontract, huur en borg blijven ongewijzigd. Zo leggen wij het uw huurders uit.',
        linkLabel: 'Lees meer voor huurders',
      },
      insights: {
        title: 'Kennisbank',
        text: 'Achtergrond over waarde, belasting en regels bij de verkoop van verhuurd vastgoed.',
        linkLabel: 'Naar de kennisbank',
      },
    },
    urgent: 'Dringende vraag? Bel ons op',
  },
};

const en: typeof nl = {
  meta: {
    title: 'Thank you for your request',
    description: `We have received your request. Huurbaken confirms your details within one working day and sends an indicative offer for your rented property within ${hours} hours.`,
  },
  hero: {
    eyebrow: 'Request received',
    title: 'Thank you for your request',
    lead: `We are getting to work for you. You will receive our indicative offer within ${hours} hours. There is nothing more you need to do now.`,
  },
  steps: {
    title: 'What happens now?',
    items: [
      {
        title: 'We confirm your details',
        text: 'We call or e-mail you to confirm your details and ask a question or two.',
        meta: 'Within one working day',
      },
      {
        title: 'You receive an indicative offer',
        text: 'In writing, based on the rent, location and condition of your property.',
        meta: `Within ${hours} hours`,
      },
      {
        title: 'You decide in your own time',
        text: 'The offer is without obligation. If you wish to continue, we arrange a viewing in consultation with your tenants.',
        meta: 'No obligations',
      },
    ],
  },
  meanwhile: {
    title: 'In the meantime',
    lead: 'Would you like to read up in advance? These pages answer the questions owners ask most often.',
    cards: {
      howItWorks: {
        title: 'How the sale works',
        text: `The five steps from request to notary, in ${weeks} weeks on average.`,
        linkLabel: 'View the steps',
      },
      tenants: {
        title: 'What changes for your tenants?',
        text: 'Lease, rent and deposit stay unchanged. This is how we explain it to your tenants.',
        linkLabel: 'Read more for tenants',
      },
      insights: {
        title: 'Insights',
        text: 'Background on value, tax and rules when selling rented property.',
        linkLabel: 'Go to insights',
      },
    },
    urgent: 'Urgent question? Call us on',
  },
};

export default { nl, en } satisfies Record<Lang, typeof nl>;
