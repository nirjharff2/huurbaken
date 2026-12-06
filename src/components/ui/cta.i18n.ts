import type { Lang } from '@/i18n/config';

const nl = {
  title: 'Benieuwd wat uw verhuurde vastgoed waard is?',
  text: 'Laat uw gegevens achter. U ontvangt binnen 48 uur een indicatief bod, gratis en vrijblijvend.',
  primary: 'Vraag een bod aan',
  /** `{phone}` is replaced by the display number from company.ts. */
  secondary: 'Bel {phone}',
};

const en: typeof nl = {
  title: 'Curious what your rented property is worth?',
  text: 'Leave your details. You will receive an indicative offer within 48 hours, free and without obligation.',
  primary: 'Request an offer',
  secondary: 'Call {phone}',
};

export default { nl, en } satisfies Record<Lang, typeof nl>;
