import type { ImageMetadata } from 'astro';
import type { Lang } from '@/i18n/config';

import heroCanal from '@/assets/photos/hero-canal.jpg';
import rowHouses from '@/assets/photos/row-houses.jpg';
import apartments from '@/assets/photos/apartments.jpg';
import mixedUse from '@/assets/photos/mixed-use.jpg';
import complex from '@/assets/photos/complex.jpg';
import facadeDetail from '@/assets/photos/facade-detail.jpg';
import keys from '@/assets/photos/keys.jpg';
import signing from '@/assets/photos/signing.jpg';
import conversation from '@/assets/photos/conversation.jpg';
import tenantLiving from '@/assets/photos/tenant-living.jpg';
import cologne from '@/assets/photos/cologne.jpg';
import dutchCityAerial from '@/assets/photos/dutch-city-aerial.jpg';
import bikesStreet from '@/assets/photos/bikes-street.jpg';
import planning from '@/assets/photos/planning.jpg';

/** All photos are free Unsplash photos (Unsplash License); `credit` feeds the photo credits list. */
export type PhotoEntry = {
  src: ImageMetadata;
  alt: Record<Lang, string>;
  credit: {
    name: string;
    /** Photographer profile on Unsplash. */
    url: string;
    /** Photo page on Unsplash. */
    photoUrl: string;
  };
};

export const photos = {
  heroCanal: {
    src: heroCanal,
    alt: {
      nl: 'Rij Amsterdamse grachtenpanden met bakstenen gevels in warm avondlicht aan het water',
      en: 'Row of Amsterdam canal houses with brick facades in warm evening light by the water',
    },
    credit: {
      name: 'Javier M.',
      url: 'https://unsplash.com/@jmelpri',
      photoUrl: 'https://unsplash.com/photos/assorted-color-buildings-beside-body-of-water-2Hs8zbwOLDA',
    },
  },
  rowHouses: {
    src: rowHouses,
    alt: {
      nl: 'Rij bakstenen arbeiderswoningen met witte kozijnen aan een rustige straat in Utrecht',
      en: 'Terrace of brick houses with white window frames on a quiet street in Utrecht',
    },
    credit: {
      name: 'M Polinder',
      url: 'https://unsplash.com/@margot97',
      photoUrl:
        'https://unsplash.com/photos/brown-and-white-concrete-building-near-green-trees-during-daytime-NzCVjuMW6ww',
    },
  },
  apartments: {
    src: apartments,
    alt: {
      nl: 'Modern appartementengebouw van lichte baksteen met getrapte dakterrassen in Delft onder een blauwe lucht',
      en: 'Modern apartment building in pale brick with stepped roof terraces in Delft under a blue sky',
    },
    credit: {
      name: 'Fer Troulik',
      url: 'https://unsplash.com/@fertroulik',
      photoUrl: 'https://unsplash.com/photos/a-very-tall-building-with-many-windows-on-it-L0MXc6egWks',
    },
  },
  mixedUse: {
    src: mixedUse,
    alt: {
      nl: 'Hoekpand met trapgevel in een Nederlandse binnenstad: winkel op de begane grond, woning erboven',
      en: 'Gabled corner building in a Dutch town centre with a shop at street level and a home above',
    },
    credit: {
      name: 'Daniel Julio',
      url: 'https://unsplash.com/@danieljulio',
      photoUrl: 'https://unsplash.com/photos/brown-and-white-concrete-building-during-daytime-UlWbU-9Dcf4',
    },
  },
  complex: {
    src: complex,
    alt: {
      nl: 'Groot bakstenen wooncomplex met terrassen aan het water op de Amsterdamse Zuidas',
      en: 'Large brick residential complex with terraces beside the water in the Zuidas district of Amsterdam',
    },
    credit: {
      name: 'Rafi Thissen',
      url: 'https://unsplash.com/@rafithissen',
      photoUrl: 'https://unsplash.com/photos/modern-buildings-stand-by-the-water-under-a-blue-sky-GA7veRUT3T8',
    },
  },
  facadeDetail: {
    src: facadeDetail,
    alt: {
      nl: 'Bakstenen gevel in Amsterdam met blauwgroene voordeur, grote ramen en een fiets ervoor',
      en: 'Brick facade in Amsterdam with a teal front door, large windows and a bicycle outside',
    },
    credit: {
      name: 'Ilnur Kalimullin',
      url: 'https://unsplash.com/@kalimullin',
      photoUrl:
        'https://unsplash.com/photos/black-road-bicycles-beside-brown-concrete-wall-during-daytime-kmkvliA5GE0',
    },
  },
  keys: {
    src: keys,
    alt: {
      nl: 'Hand houdt een bos huissleutels omhoog tegen een zachte, warme achtergrond',
      en: 'A hand holding up a bunch of house keys against a soft, warm background',
    },
    credit: {
      name: 'Jakub Żerdzicki',
      url: 'https://unsplash.com/@jakubzerdzicki',
      photoUrl: 'https://unsplash.com/photos/a-person-holding-a-bunch-of-keys-in-their-hand-Ebj87ehFNNU',
    },
  },
  signing: {
    src: signing,
    alt: {
      nl: 'Hand ondertekent met een vulpen een document op een houten tafel',
      en: 'A hand signing a document with a fountain pen on a wooden table',
    },
    credit: {
      name: 'Cytonn Photography',
      url: 'https://unsplash.com/@cytonn_photography',
      photoUrl: 'https://unsplash.com/photos/person-writing-on-white-paper-GJao3ZTX9gU',
    },
  },
  conversation: {
    src: conversation,
    alt: {
      nl: 'Twee mensen in gesprek aan een lichte tafel, elk met een grijze mok in de hand',
      en: 'Two people talking at a pale table, each holding a grey mug',
    },
    credit: {
      name: 'Priscilla Du Preez',
      url: 'https://unsplash.com/@priscilladupreez',
      photoUrl: 'https://unsplash.com/photos/two-people-holding-gray-mugs-at-table-K8XYGbw4Ahg',
    },
  },
  tenantLiving: {
    src: tenantLiving,
    alt: {
      nl: 'Lichte, bewoonde woonkamer met grijze bank, houten stoel, boekenkast en veel planten',
      en: 'Bright, lived-in living room with a grey sofa, wooden chair, bookshelves and many plants',
    },
    credit: {
      name: 'Patrick Perkins',
      url: 'https://unsplash.com/@patrickperkins',
      photoUrl: 'https://unsplash.com/photos/gray-fabric-loveseat-near-brown-wooden-table-3wylDrjxH-E',
    },
  },
  cologne: {
    src: cologne,
    alt: {
      nl: 'De Dom van Keulen en de Hohenzollernbrug over de Rijn op een heldere dag',
      en: 'Cologne Cathedral and the Hohenzollern Bridge across the Rhine on a clear day',
    },
    credit: {
      name: 'Ravi Tripathi',
      url: 'https://unsplash.com/@ravi_kay',
      photoUrl: 'https://unsplash.com/photos/gray-concrete-bridge-over-river-27UG-uqd2e8',
    },
  },
  dutchCityAerial: {
    src: dutchCityAerial,
    alt: {
      nl: 'Luchtfoto van een Nederlandse binnenstad met rode pannendaken rond een hoge kerktoren',
      en: 'Aerial view of a Dutch town centre with red tiled roofs around a tall church tower',
    },
    credit: {
      name: 'Harold Jonker',
      url: 'https://unsplash.com/@haroldjonker',
      photoUrl: 'https://unsplash.com/photos/a-large-city-with-many-buildings-5bVcU0NOEQk',
    },
  },
  bikesStreet: {
    src: bikesStreet,
    alt: {
      nl: 'Fietser rijdt langs statige bakstenen huizen in een Nederlandse straat, een fiets staat tegen het hek',
      en: 'A cyclist rides past stately brick houses on a Dutch street, a bicycle parked by the railings',
    },
    credit: {
      name: 'Denise Jans',
      url: 'https://unsplash.com/@dmjdenise',
      photoUrl:
        'https://unsplash.com/photos/man-in-blue-shirt-riding-bicycle-on-road-during-daytime-L-0fRANH9Rk',
    },
  },
  planning: {
    src: planning,
    alt: {
      nl: 'Bureau met rekenmachine, notitieboekje, laptop en uitgeprinte grafieken',
      en: 'Desk with a calculator, notebook, laptop and printed charts',
    },
    credit: {
      name: 'Jakub Żerdzicki',
      url: 'https://unsplash.com/@jakubzerdzicki',
      photoUrl:
        'https://unsplash.com/photos/a-calculator-sitting-on-top-of-a-table-next-to-a-laptop-8wLZi9OhsWU',
    },
  },
} satisfies Record<string, PhotoEntry>;

export type PhotoKey = keyof typeof photos;
