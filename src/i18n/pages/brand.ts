import type { Lang } from '@/i18n/config';

/** The specimen under Typography is Dutch in both languages: it shows the typefaces at work on real copy. */
const dutchSample = {
  eyebrow: 'Zo werkt het',
  headline: 'Uw verhuurde woning verkopen terwijl uw huurder blijft wonen',
  paragraph:
    'Huurbaken koopt verhuurde woningen en gebouwen in verhuurde staat, rechtstreeks van de eigenaar. U ontvangt binnen 48 uur een indicatief bod en betaalt geen verkoopkosten.',
};

const nl = {
  meta: {
    title: 'Merk en logo: downloads, kleuren en lettertypen',
    description:
      'Het merk Huurbaken: logo’s als SVG en PNG om te downloaden, kleurcodes in HEX en RGB, de lettertypen Fraunces en Figtree en de toon van de teksten.',
  },
  hero: {
    eyebrow: 'Merk',
    title: 'Het merk Huurbaken',
    lead: 'Huurbaken is huur plus baken: een vast baken voor eigenaren die het verhuren achter zich willen laten. Hier vindt u het logo, de kleuren, de lettertypen en de toon van het merk.',
    primary: 'Download het logo',
    secondary: 'Bekijk de kleuren',
  },
  ids: { logo: 'logo', downloads: 'downloads', colour: 'kleur', type: 'typografie', voice: 'toon', motif: 'motief' },
  logo: {
    eyebrow: 'Logo',
    title: 'Hoe is het logo van Huurbaken opgebouwd?',
    lead: 'Het beeldmerk is een H die tegelijk een huis is. Twee muren dragen een zadeldak en daarboven brandt het licht van het baken. Samen met het woordmerk in Fraunces vormt het beeldmerk het logo.',
    panels: {
      navy: { label: 'Navy logo', text: 'Op crème, wit en zand.', alt: 'Het logo van Huurbaken in navy op een crèmekleurige achtergrond' },
      light: {
        label: 'Licht logo',
        text: 'Op navy 800 of donkerder, en op donkere foto’s.',
        alt: 'Het logo van Huurbaken in crème op een donkerblauwe achtergrond',
      },
    },
    construction: {
      title: 'De opbouw van het beeldmerk',
      alt: 'Constructietekening van het beeldmerk met drie genummerde onderdelen: de muren, het dak en het baken',
      parts: [
        {
          title: 'Twee muren vormen de H',
          text: 'Twee rechte stammen met licht afgeronde hoeken. Samen zijn ze de H van Huurbaken en de muren van een huis.',
        },
        {
          title: 'Het zadeldak is de dwarsbalk',
          text: 'Waar een H een streep heeft, staat hier een dak. Zo wordt de letter een woning.',
        },
        {
          title: 'Het baken staat erboven',
          text: 'Een amberkleurige stip: het licht waarop u koers houdt. Het is het enige accent in het logo.',
        },
      ],
    },
    rules: {
      clear: {
        title: 'Vrije ruimte',
        text: 'Houd rond het logo en het beeldmerk minstens één muurbreedte (x) vrij van tekst en beeld. Dat is ongeveer 21% van de hoogte van het logo.',
        alt: 'Het beeldmerk met rondom een vrije zone van één muurbreedte, aangeduid met x',
      },
      size: {
        title: 'Minimale grootte',
        text: 'Op een scherm is het logo minstens 120 px breed en het beeldmerk minstens 20 px. In druk is dat 30 mm en 6 mm. Is er minder ruimte, gebruik dan het favicon.',
        actual: 'Ware grootte',
        logo: 'Logo, 120 px',
        mark: 'Beeldmerk, 20 px',
      },
      donts: {
        title: 'Zo niet',
        items: [
          'Verander de kleuren niet. Het baken blijft altijd amber.',
          'Rek het logo niet uit, kantel het niet en geef het geen rand, schaduw of ander effect.',
          'Zet het logo niet op middentinten of drukke foto’s waar het contrast wegvalt.',
        ],
      },
    },
  },
  downloads: {
    eyebrow: 'Downloads',
    title: 'Waar download ik het logo van Huurbaken?',
    lead: 'Hier. Gebruik SVG waar het kan: dat blijft op elke grootte scherp. PNG is er voor programma’s die geen SVG aankunnen. De logo’s en beeldmerken hebben een transparante achtergrond.',
    assets: {
      logo: { name: 'Logo, navy', use: 'Voor lichte achtergronden: crème, wit en zand.' },
      logoLight: { name: 'Logo, licht', use: 'Voor navy en andere donkere achtergronden.' },
      mark: { name: 'Beeldmerk, navy', use: 'Waar het woordmerk niet past, zoals een profielfoto.' },
      markLight: { name: 'Beeldmerk, licht', use: 'Het beeldmerk voor donkere achtergronden.' },
      favicon: { name: 'Favicon', use: 'Voor browsertabs en formaten kleiner dan 20 px.' },
    },
    vector: 'vector',
    download: 'Download',
    note: 'U mag het logo gebruiken in berichtgeving over Huurbaken, zolang u het niet aanpast.',
  },
  colour: {
    eyebrow: 'Kleur',
    title: 'Welke kleuren gebruikt Huurbaken?',
    lead: 'Vijf kleuren dragen het merk: navy als inkt, een gedempt blauw voor ondersteunende tekst, zand voor vlakken en lijnen, crème als papier en het amber van het baken als enige accent.',
    labels: { hex: 'HEX', rgb: 'RGB', contrast: 'Contrast', brand: 'Merkkleur', largeOnly: 'AA voor grote tekst', fail: 'niet voor tekst' },
    core: [
      { name: 'Navy 800', role: 'Primair. Logo, koppen en donkere vlakken.', pair: 'Crème op navy 800' },
      { name: 'Navy 600', role: 'Secundair. Ondersteunende tekst en iconen.', pair: 'Crème op navy 600, en omgekeerd' },
      { name: 'Zand 300', role: 'Het zand van het merk. Vlakken en lijnen, niet voor tekst.', pair: 'Navy 900 op zand 300' },
      { name: 'Crème (zand 50)', role: 'Het papier: de achtergrond van elke pagina.', pair: 'Navy 900 op crème' },
      { name: 'Amber (baken 500)', role: 'Het licht van het baken. Knoppen en markeringen, nooit met witte tekst.', pair: 'Navy 900 op amber' },
    ],
    ramps: {
      title: 'De volledige reeksen',
      lead: 'Elke kleur heeft een reeks van licht naar donker, voor vlakken, lijnen en tekst. De vijf merkkleuren zijn gemarkeerd met een stip.',
      navy: { name: 'Navy', text: 'Inkt, tekst en donkere vlakken.' },
      sand: { name: 'Zand', text: 'Papier, lijnen en warme vlakken.' },
      beacon: { name: 'Baken', text: 'Het accent. Baken 700 is de ambertint voor tekst op licht.' },
    },
    credit: {
      before: 'De vier basiskleuren komen uit een ',
      link: 'palet van Color Hunt',
      after: '. Het amber is er voor Huurbaken aan toegevoegd.',
    },
  },
  type: {
    eyebrow: 'Typografie',
    title: 'Welke lettertypen gebruikt Huurbaken?',
    lead: 'Twee lettertypen. Fraunces, een schreefletter met karakter, voor koppen en het woordmerk. Figtree, een heldere schreefloze, voor lopende tekst en bediening.',
    weightsLabel: 'Gewichten in gebruik',
    fraunces: {
      role: 'Koppen en woordmerk',
      text: 'Een variabele schreefletter met een zachte, klassieke tekening. Geeft koppen rust en gewicht.',
      weights: [
        { weight: 400, label: 'Citaten en voorbeelden' },
        { weight: 540, label: 'Koppen' },
        { weight: 600, label: 'Woordmerk' },
      ],
    },
    figtree: {
      role: 'Lopende tekst en bediening',
      text: 'Een open, vriendelijke schreefloze die ook in kleine maten goed leesbaar blijft.',
      weights: [
        { weight: 400, label: 'Lopende tekst' },
        { weight: 600, label: 'Links' },
        { weight: 650, label: 'Knoppen en nadruk' },
        { weight: 700, label: 'Labels' },
      ],
    },
    sample: {
      title: 'Samen op de pagina',
      headlineSpec: 'Kop: Fraunces 540',
      bodySpec: 'Tekst: Figtree 400, 17 px',
      ...dutchSample,
    },
    notes: [
      'Fraunces en Figtree vallen allebei onder de SIL Open Font License 1.1.',
      'De website levert de lettertypen zelf. Er gaat geen verzoek naar een externe dienst.',
    ],
  },
  voice: {
    eyebrow: 'Toon',
    title: 'Hoe klinkt Huurbaken?',
    lead: 'Rustig, helder, concreet en respectvol. Huurbaken schrijft korte zinnen, noemt getallen en gebruikt geen uitroeptekens. In het Nederlands spreken wij eigenaren aan met u.',
    do: 'Zo wel',
    doHint: 'voorbeeld van de goede toon',
    dont: 'Zo niet',
    dontHint: 'fout voorbeeld, zo schrijft Huurbaken niet',
    principles: [
      {
        title: 'Rustig',
        text: 'Geen haast en geen druk. De eigenaar bepaalt het tempo.',
        do: 'Neem de tijd om erover na te denken. Het bod is vrijblijvend.',
        dont: 'Wacht niet langer en verkoop vandaag nog!',
      },
      {
        title: 'Helder',
        text: 'Gewone woorden. Een vakterm leggen wij uit zodra wij hem gebruiken.',
        do: 'Kosten koper betekent: Huurbaken betaalt de overdrachtsbelasting en de notaris.',
        dont: 'De transactie geschiedt k.k., conform de gebruikelijke condities.',
      },
      {
        title: 'Concreet',
        text: 'Getallen en termijnen in plaats van beloftes.',
        do: 'U ontvangt binnen 48 uur een indicatief bod.',
        dont: 'U hoort zo snel mogelijk van ons.',
      },
      {
        title: 'Respectvol',
        text: 'Voor de eigenaar en voor de mensen die er wonen.',
        do: 'Uw huurders blijven wonen. Huur en borg veranderen niet.',
        dont: 'Zo bent u eindelijk van uw huurders af.',
      },
    ],
  },
  motif: {
    eyebrow: 'Motief',
    title: 'Wat is het motief van Huurbaken?',
    lead: 'Het baken. Een kleine amberkleurige stip met een zachte gloed, soms met signaalringen eromheen. De stip markeert waar iets begint: een label, een stap of een opsomming.',
    rings: { title: 'Signaalringen', text: 'Voor grote vlakken en de hoek van een sectie. Altijd dun, altijd op de achtergrond.' },
    marker: {
      title: 'Label en opsomming',
      text: 'Het label boven een kop begint met de stip. In een opsomming is de stip het opsommingsteken.',
      eyebrow: 'Zo werkt het',
      list: ['Indicatief bod binnen 48 uur', 'Geen verkoopkosten', 'Uw huurders blijven wonen'],
    },
    button: { title: 'Primaire knop', text: 'Amber met donkere tekst. Het enige element op een pagina dat om aandacht vraagt.' },
  },
};

const en: typeof nl = {
  meta: {
    title: 'Brand and logo: downloads, colours and typefaces',
    description:
      'The Huurbaken brand: logos to download as SVG and PNG, colour codes in HEX and RGB, the typefaces Fraunces and Figtree, and the tone of voice.',
  },
  hero: {
    eyebrow: 'Brand',
    title: 'The Huurbaken brand',
    lead: 'Huurbaken joins huur (rent) and baken (beacon): a fixed beacon for owners who want to leave renting behind. Here you will find the logo, the colours, the typefaces and the voice of the brand.',
    primary: 'Download the logo',
    secondary: 'See the colours',
  },
  ids: { logo: 'logo', downloads: 'downloads', colour: 'colour', type: 'typography', voice: 'voice', motif: 'motif' },
  logo: {
    eyebrow: 'Logo',
    title: 'How is the Huurbaken logo constructed?',
    lead: 'The mark is an H that is also a house. Two walls carry a gable roof, and above it shines the light of the beacon. Together with the wordmark in Fraunces, the mark forms the logo.',
    panels: {
      navy: { label: 'Navy logo', text: 'On cream, white and sand.', alt: 'The Huurbaken logo in navy on a cream background' },
      light: {
        label: 'Light logo',
        text: 'On navy 800 or darker, and on dark photos.',
        alt: 'The Huurbaken logo in cream on a dark blue background',
      },
    },
    construction: {
      title: 'How the mark is built',
      alt: 'Construction drawing of the mark with three numbered parts: the walls, the roof and the beacon',
      parts: [
        {
          title: 'Two walls form the H',
          text: 'Two straight stems with slightly rounded corners. Together they are the H of Huurbaken and the walls of a house.',
        },
        {
          title: 'The gable roof is the crossbar',
          text: 'Where an H has a bar, this one has a roof. That turns the letter into a home.',
        },
        {
          title: 'The beacon sits above',
          text: 'An amber dot: the light you steer by. It is the only accent in the logo.',
        },
      ],
    },
    rules: {
      clear: {
        title: 'Clear space',
        text: 'Keep at least one wall width (x) around the logo and the mark free of text and images. That is about 21% of the height of the logo.',
        alt: 'The mark surrounded by a clear zone of one wall width, labelled x',
      },
      size: {
        title: 'Minimum size',
        text: 'On screen the logo is at least 120 px wide and the mark at least 20 px. In print that is 30 mm and 6 mm. If there is less room, use the favicon.',
        actual: 'Actual size',
        logo: 'Logo, 120 px',
        mark: 'Mark, 20 px',
      },
      donts: {
        title: 'Please don’t',
        items: [
          'Do not change the colours. The beacon always stays amber.',
          'Do not stretch or rotate the logo, and do not add an outline, shadow or other effect.',
          'Do not place the logo on mid-tones or busy photos where the contrast is lost.',
        ],
      },
    },
  },
  downloads: {
    eyebrow: 'Downloads',
    title: 'Where can I download the Huurbaken logo?',
    lead: 'Right here. Use SVG wherever you can: it stays sharp at any size. PNG is there for software that cannot handle SVG. The logos and marks have a transparent background.',
    assets: {
      logo: { name: 'Logo, navy', use: 'For light backgrounds: cream, white and sand.' },
      logoLight: { name: 'Logo, light', use: 'For navy and other dark backgrounds.' },
      mark: { name: 'Mark, navy', use: 'Where the wordmark does not fit, such as a profile picture.' },
      markLight: { name: 'Mark, light', use: 'The mark for dark backgrounds.' },
      favicon: { name: 'Favicon', use: 'For browser tabs and sizes below 20 px.' },
    },
    vector: 'vector',
    download: 'Download',
    note: 'You may use the logo in coverage of Huurbaken, as long as you do not alter it.',
  },
  colour: {
    eyebrow: 'Colour',
    title: 'Which colours does Huurbaken use?',
    lead: 'Five colours carry the brand: navy as ink, a muted blue for supporting text, sand for surfaces and lines, cream as paper, and the amber of the beacon as the only accent.',
    labels: { hex: 'HEX', rgb: 'RGB', contrast: 'Contrast', brand: 'Brand colour', largeOnly: 'AA for large text', fail: 'not for text' },
    core: [
      { name: 'Navy 800', role: 'Primary. Logo, headings and dark surfaces.', pair: 'Cream on navy 800' },
      { name: 'Navy 600', role: 'Secondary. Supporting text and icons.', pair: 'Cream on navy 600, and the reverse' },
      { name: 'Sand 300', role: 'The brand’s sand. Surfaces and lines, not for text.', pair: 'Navy 900 on sand 300' },
      { name: 'Cream (sand 50)', role: 'The paper: the background of every page.', pair: 'Navy 900 on cream' },
      { name: 'Amber (beacon 500)', role: 'The light of the beacon. Buttons and markers, never with white text.', pair: 'Navy 900 on amber' },
    ],
    ramps: {
      title: 'The full ramps',
      lead: 'Each colour has a ramp from light to dark, for surfaces, lines and text. The five brand colours are marked with a dot.',
      navy: { name: 'Navy', text: 'Ink, text and dark surfaces.' },
      sand: { name: 'Sand', text: 'Paper, lines and warm surfaces.' },
      beacon: { name: 'Beacon', text: 'The accent. Beacon 700 is the amber for text on light.' },
    },
    credit: {
      before: 'The four base colours come from a ',
      link: 'Color Hunt palette',
      after: '. The amber was added for Huurbaken.',
    },
  },
  type: {
    eyebrow: 'Typography',
    title: 'Which typefaces does Huurbaken use?',
    lead: 'Two typefaces. Fraunces, a serif with character, for headings and the wordmark. Figtree, a clear sans serif, for body text and interface.',
    weightsLabel: 'Weights in use',
    fraunces: {
      role: 'Headings and wordmark',
      text: 'A variable serif with a soft, classic drawing. It gives headings calm and weight.',
      weights: [
        { weight: 400, label: 'Quotes and examples' },
        { weight: 540, label: 'Headings' },
        { weight: 600, label: 'Wordmark' },
      ],
    },
    figtree: {
      role: 'Body text and interface',
      text: 'An open, friendly sans serif that stays legible at small sizes.',
      weights: [
        { weight: 400, label: 'Body text' },
        { weight: 600, label: 'Links' },
        { weight: 650, label: 'Buttons and emphasis' },
        { weight: 700, label: 'Labels' },
      ],
    },
    sample: {
      title: 'Together on the page',
      headlineSpec: 'Heading: Fraunces 540',
      bodySpec: 'Text: Figtree 400, 17 px',
      ...dutchSample,
    },
    notes: [
      'Fraunces and Figtree are both licensed under the SIL Open Font License 1.1.',
      'The website serves the fonts itself. No request goes to an external service.',
    ],
  },
  voice: {
    eyebrow: 'Voice',
    title: 'What does Huurbaken sound like?',
    lead: 'Calm, clear, concrete and respectful. Huurbaken writes short sentences, names figures and uses no exclamation marks. In Dutch we address owners with the formal u.',
    do: 'Like this',
    doHint: 'example of the right tone',
    dont: 'Not like this',
    dontHint: 'wrong example, Huurbaken does not write like this',
    principles: [
      {
        title: 'Calm',
        text: 'No hurry and no pressure. The owner sets the pace.',
        do: 'Take your time to think it over. The offer is without obligation.',
        dont: 'Don’t wait any longer, sell today!',
      },
      {
        title: 'Clear',
        text: 'Plain words. We explain a technical term as soon as we use it.',
        do: 'Kosten koper means: Huurbaken pays the transfer tax and the notary.',
        dont: 'The transaction is effected k.k., subject to the customary conditions.',
      },
      {
        title: 'Concrete',
        text: 'Figures and deadlines instead of promises.',
        do: 'You receive an indicative offer within 48 hours.',
        dont: 'You will hear from us as soon as possible.',
      },
      {
        title: 'Respectful',
        text: 'Towards the owner and towards the people who live there.',
        do: 'Your tenants stay. Rent and deposit do not change.',
        dont: 'This way you are finally rid of your tenants.',
      },
    ],
  },
  motif: {
    eyebrow: 'Motif',
    title: 'What is the Huurbaken motif?',
    lead: 'The beacon. A small amber dot with a soft glow, sometimes with signal rings around it. The dot marks where something begins: a label, a step or a list.',
    rings: { title: 'Signal rings', text: 'For large surfaces and the corner of a section. Always thin, always in the background.' },
    marker: {
      title: 'Label and list',
      text: 'The label above a heading starts with the dot. In a list, the dot is the bullet.',
      eyebrow: 'How it works',
      list: ['Indicative offer within 48 hours', 'No seller fees', 'Your tenants stay'],
    },
    button: { title: 'Primary button', text: 'Amber with dark text. The only element on a page that asks for attention.' },
  },
};

export default { nl, en } satisfies Record<Lang, typeof nl>;
