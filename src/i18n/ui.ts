import type { Lang } from './config';
import type { RouteKey } from './routes';

/**
 * Shared UI strings: navigation, calls to action, header/footer chrome, 404.
 * Usage: `ui[lang].nav.howItWorks`, `ui[lang].cta.offer`.
 */
const nl = {
  /** One label per route key, used for navigation, footer links and breadcrumbs. */
  nav: {
    home: 'Home',
    howItWorks: 'Zo werkt het',
    whatWeBuy: 'Wat wij kopen',
    tenants: 'Voor huurders',
    about: 'Over ons',
    faq: 'Veelgestelde vragen',
    insights: 'Kennisbank',
    offer: 'Bod aanvragen',
    contact: 'Contact',
    thanks: 'Bedankt',
    brand: 'Merk en logo',
    privacy: 'Privacy',
    imprint: 'Colofon',
  },
  cta: {
    offer: 'Vraag een bod aan',
    offerShort: 'Bod aanvragen',
    offerNote: 'Gratis en vrijblijvend. Indicatief bod binnen 48 uur.',
    call: 'Bel ons',
    callAria: 'Bel Huurbaken',
    email: 'Stuur een e-mail',
    howItWorks: 'Bekijk hoe het werkt',
    readMore: 'Lees verder',
    backHome: 'Terug naar de homepage',
  },
  a11y: {
    skipToContent: 'Direct naar de inhoud',
    mainNav: 'Hoofdnavigatie',
    mobileNav: 'Menu',
    footerNav: 'Voettekstnavigatie',
    legalNav: 'Juridische informatie',
    breadcrumb: 'Kruimelpad',
    homeLink: 'Huurbaken, naar de homepage',
    openMenu: 'Menu openen',
    closeMenu: 'Menu sluiten',
    menu: 'Menu',
    close: 'Sluiten',
    langSwitch: 'Taal kiezen',
    /** Visually hidden suffixes after the visible code: "NL, huidige taal: Nederlands". */
    langCurrent: 'huidige taal: Nederlands',
    /** Suffix on the link to the OTHER language, written in that language: "EN, switch to English". */
    langSwitchTo: 'switch to English',
    stickyCta: 'Snel contact',
    externalLink: 'opent in een nieuw tabblad',
  },
  footer: {
    statement: 'Huurbaken koopt verhuurde woningen en gebouwen in Nederland, rechtstreeks van de eigenaar. Uw huurders blijven wonen.',
    colSell: 'Verkopen',
    colCompany: 'Huurbaken',
    colContact: 'Contact',
    phone: 'Telefoon',
    email: 'E-mail',
    hours: 'Bereikbaar',
    nlOffice: 'Kantoor Nederland',
    hq: 'Hoofdkantoor',
    disclaimer: 'Huurbaken is een fictief bedrijf. Deze website is een demonstratie met testgegevens.',
  },
  meta: {
    siteName: 'Huurbaken',
    tagline: 'Verhuurde woning verkopen, huurders blijven wonen',
    description:
      'Huurbaken koopt verhuurde woningen en gebouwen in Nederland rechtstreeks van eigenaren, in verhuurde staat en zonder financieringsvoorbehoud. Huurders blijven wonen.',
    ogImageAlt: 'Huurbaken: verhuurde woning verkopen, uw huurders blijven wonen',
  },
  notFound: {
    title: 'Pagina niet gevonden',
    description: 'Deze pagina bestaat niet of is verplaatst. Ga terug naar de homepage van Huurbaken of vraag direct een bod aan op uw verhuurde woning.',
    eyebrow: 'Fout 404',
    heading: 'Deze pagina hebben wij niet kunnen vinden',
    text: 'De pagina bestaat niet of is verplaatst. Via de homepage vindt u de weg terug, of vraag direct een vrijblijvend bod aan op uw verhuurde woning.',
    home: 'Naar de homepage',
  },
};

const en: typeof nl = {
  nav: {
    home: 'Home',
    howItWorks: 'How it works',
    whatWeBuy: 'What we buy',
    tenants: 'For tenants',
    about: 'About us',
    faq: 'FAQ',
    insights: 'Insights',
    offer: 'Request an offer',
    contact: 'Contact',
    thanks: 'Thank you',
    brand: 'Brand and logo',
    privacy: 'Privacy',
    imprint: 'Imprint',
  },
  cta: {
    offer: 'Request an offer',
    offerShort: 'Request offer',
    offerNote: 'Free and without obligation. Indicative offer within 48 hours.',
    call: 'Call us',
    callAria: 'Call Huurbaken',
    email: 'Send an e-mail',
    howItWorks: 'See how it works',
    readMore: 'Read more',
    backHome: 'Back to the homepage',
  },
  a11y: {
    skipToContent: 'Skip to content',
    mainNav: 'Main navigation',
    mobileNav: 'Menu',
    footerNav: 'Footer navigation',
    legalNav: 'Legal information',
    breadcrumb: 'Breadcrumb',
    homeLink: 'Huurbaken, to the homepage',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    menu: 'Menu',
    close: 'Close',
    langSwitch: 'Choose language',
    langCurrent: 'current language: English',
    langSwitchTo: 'wissel naar Nederlands',
    stickyCta: 'Quick contact',
    externalLink: 'opens in a new tab',
  },
  footer: {
    statement: 'Huurbaken buys rented homes and buildings in the Netherlands, directly from the owner. Your tenants stay.',
    colSell: 'Selling',
    colCompany: 'Huurbaken',
    colContact: 'Contact',
    phone: 'Phone',
    email: 'E-mail',
    hours: 'Opening hours',
    nlOffice: 'Dutch office',
    hq: 'Head office',
    disclaimer: 'Huurbaken is a fictional company. This website is a demonstration with test data.',
  },
  meta: {
    siteName: 'Huurbaken',
    tagline: 'Sell your rented property, your tenants stay',
    description:
      'Huurbaken buys rented homes and buildings in the Netherlands directly from owners, in rented state and without a financing condition. Tenants stay in their homes.',
    ogImageAlt: 'Huurbaken: sell your rented property, your tenants stay',
  },
  notFound: {
    title: 'Page not found',
    description: 'This page does not exist or has moved. Return to the Huurbaken homepage or request an offer for your rented property straight away.',
    eyebrow: 'Error 404',
    heading: 'We could not find this page',
    text: 'The page does not exist or has moved. The homepage will get you back on course, or request a no-obligation offer for your rented property straight away.',
    home: 'To the homepage',
  },
};

export type UiStrings = typeof nl;

export const ui = { nl, en } satisfies Record<Lang, UiStrings>;

/** Route keys shown in the primary navigation (desktop header), in order. */
export const PRIMARY_NAV = ['howItWorks', 'whatWeBuy', 'tenants', 'about', 'insights'] as const satisfies readonly RouteKey[];
/** Extra items appended in the mobile menu. */
export const SECONDARY_NAV = ['faq', 'contact'] as const satisfies readonly RouteKey[];

export default ui;
