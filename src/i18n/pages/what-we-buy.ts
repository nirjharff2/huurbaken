import type { Lang } from '@/i18n/config';
import type { IconName } from '@/components/ui/Icon.astro';
import type { PhotoKey } from '@/data/photos';

type PropertyType = { photo: PhotoKey; title: string; text: string; example: string };
type Situation = { icon: IconName; title: string; text: string };

/** Placeholders filled in the view from `company.stats`: {minUnits} {maxUnits} {minDeal} {maxDeal} {units} {municipalities}. */
const nl = {
  meta: {
    title: 'Verhuurd vastgoed verkopen: wat koopt Huurbaken?',
    description:
      'Verhuurd vastgoed verkopen? Huurbaken koopt appartementen, eengezinswoningen, complexen en woon-winkelpanden in verhuurde staat, in heel Nederland.',
  },
  hero: {
    eyebrow: 'Wat wij kopen',
    title: 'Welk verhuurd vastgoed koopt Huurbaken?',
    lead: 'Van één verhuurd appartement tot een complex van {maxUnits} woningen. Overal in Nederland, in elke staat van onderhoud en met elk energielabel. De huurders blijven wonen.',
    secondary: 'Zo werkt de verkoop',
  },
  million: 'miljoen',
  answer:
    'Huurbaken koopt verhuurde woningen en woongebouwen in heel Nederland, in verhuurde staat: de huurders blijven wonen en hun contract loopt door. Het gaat om {minUnits} tot {maxUnits} woningen per transactie, met een waarde van {minDeal} tot {maxDeal}, in elke staat van onderhoud en met elk energielabel.',
  types: {
    eyebrow: 'Soorten vastgoed',
    title: 'Welke soorten panden koopt Huurbaken?',
    lead: 'Vijf soorten verhuurd vastgoed, van een enkele woning tot een hele portefeuille. Herkent u uw pand hieronder, dan past het vrijwel zeker binnen onze aankoopcriteria.',
    exampleLabel: 'Bijvoorbeeld',
    items: [
      {
        photo: 'apartments',
        title: 'Appartement',
        text: 'Eén verhuurd appartement of meerdere appartementen in hetzelfde gebouw, met of zonder actieve Vereniging van Eigenaars (VvE). Ook als de VvE weinig reserve heeft of er onderhoud aan het gebouw gepland staat.',
        example: 'Driekamerappartement in Arnhem, sinds 2011 verhuurd met een contract voor onbepaalde tijd.',
      },
      {
        photo: 'rowHouses',
        title: 'Eengezinswoning',
        text: 'Tussenwoningen, hoekwoningen en vrijstaande huizen die als geheel zijn verhuurd. Vaak met een huurder die er al jaren woont en een huur die daardoor onder het huidige marktniveau ligt.',
        example: 'Tussenwoning uit de jaren dertig in Utrecht, energielabel E, dezelfde huurder sinds 2006.',
      },
      {
        photo: 'complex',
        title: 'Meerdere woningen of complex',
        text: 'Woongebouwen en complexen tot {maxUnits} woningen: portiekflats, galerijflats en gesplitste herenhuizen. Gedeeltelijke leegstand of achterstallig onderhoud is geen bezwaar.',
        example: 'Portiekflat met 24 woningen in Zwolle, deels gereguleerde huur, dak aan vervanging toe.',
      },
      {
        photo: 'mixedUse',
        title: 'Woon-winkelpand',
        text: 'Panden met een winkel of kantoor op de begane grond en woningen erboven. Huurbaken neemt zowel de woninghuurders als de zakelijke huurder over.',
        example: 'Hoekpand in een binnenstad met een winkel beneden en drie bovenwoningen.',
      },
      {
        photo: 'dutchCityAerial',
        title: 'Portefeuille',
        text: 'Meerdere verhuurde woningen op verschillende adressen of in verschillende gemeenten. U verkoopt ze in één transactie of in delen, in het tempo dat u past.',
        example: 'Elf woningen in vier gemeenten, overgedragen in twee delen.',
      },
    ] as PropertyType[],
  },
  criteria: {
    eyebrow: 'Aankoopcriteria',
    title: 'Aan welke criteria moet mijn pand voldoen?',
    lead: 'Het pand ligt in Nederland en is verhuurd als woonruimte. Verder stelt Huurbaken weinig eisen: de staat, het energielabel en het soort huurcontract zijn geen reden om af te zien van een bod. Ze wegen wel mee in de prijs.',
    rows: [
      { label: 'Locatie', value: 'Heel Nederland', note: 'Steden en dorpen, in alle provincies.' },
      { label: 'Omvang', value: '{minUnits} tot {maxUnits} woningen per transactie', note: '' },
      { label: 'Transactiewaarde', value: '{minDeal} tot {maxDeal}', note: '' },
      { label: 'Staat', value: 'Elke staat', note: 'Ook met achterstallig onderhoud.' },
      { label: 'Energielabel', value: 'Alle labels', note: 'Van A tot en met G.' },
      { label: 'Huur', value: 'Gereguleerd, middenhuur en vrije sector', note: 'Vaste en tijdelijke contracten.' },
      { label: 'Eigendom', value: 'Vol eigendom en appartementsrecht', note: 'Erfpacht in overleg.' },
    ],
  },
  excluded: {
    eyebrow: 'Eerlijk vooraf',
    title: 'Wat kopen wij niet?',
    lead: 'Huurbaken koopt geen vastgoed zonder huurders en geen vastgoed buiten Nederland. Wij zijn een langetermijnbelegger in verhuurde woningen en bieden alleen op panden die daarbij passen. Zo weet u vooraf waar u aan toe bent.',
    items: [
      { title: 'Onbebouwde bouwkavels', text: 'Wij ontwikkelen niet en kopen geen grond zonder bestaande woningen.' },
      { title: 'Vakantiewoningen', text: 'Recreatiewoningen en woningen voor korte verhuur vallen buiten ons aankoopbeleid.' },
      { title: 'Vastgoed buiten Nederland', text: 'Ons hoofdkantoor staat in Keulen, maar wij kopen uitsluitend in Nederland.' },
      {
        title: 'Woningen zonder huurder',
        text: 'Een lege woning brengt op de vrije markt doorgaans meer op. Dat zeggen wij u liever eerlijk dan dat wij een bod doen dat u tekortdoet.',
      },
    ],
  },
  situations: {
    eyebrow: 'Uw situatie',
    title: 'In welke situatie verkopen eigenaren aan ons?',
    lead: 'Eigenaren verkopen meestal aan Huurbaken omdat verhuren niet meer past bij hun plannen, terwijl zij hun huurders niet willen laten vertrekken. Dit zijn de vijf situaties die wij het vaakst tegenkomen.',
    items: [
      {
        icon: 'scale',
        title: 'Verhuren levert minder op dan vroeger',
        text: 'Meer regels, hogere belastingdruk en duurder onderhoud: verhuren kost u meer tijd en u houdt er minder aan over.',
      },
      {
        icon: 'compass',
        title: 'U wilt afbouwen richting pensioen',
        text: 'U wilt minder omkijken naar uw vastgoed en uw vermogen vrijmaken, zonder uw huurders in onzekerheid te brengen.',
      },
      {
        icon: 'key',
        title: 'U heeft een verhuurde woning geërfd',
        text: 'U en de andere erfgenamen willen de nalatenschap verdelen. Een verkoop met één koper en een vaste datum geeft rust.',
      },
      {
        icon: 'wrench',
        title: 'Er staat groot onderhoud voor de deur',
        text: 'Een nieuw dak, funderingsherstel of verduurzaming vraagt een investering die u liever niet meer zelf doet.',
      },
      {
        icon: 'layers',
        title: 'U wilt uw portefeuille verkopen',
        text: 'In één keer of in delen. U heeft één aanspreekpunt en één planning, in plaats van een aparte verkoop per woning.',
      },
    ] as Situation[],
    cta: {
      title: 'Herkent u uw situatie?',
      text: 'Vraag een indicatief bod aan. U ontvangt het binnen 48 uur, kosteloos en vrijblijvend.',
    },
  },
  where: {
    eyebrow: 'Werkgebied',
    title: 'Waar in Nederland koopt Huurbaken?',
    lead: 'In heel Nederland. Sinds 2014 heeft Huurbaken ruim {units} verhuurde woningen gekocht in {municipalities} gemeenten, van grote steden tot kleinere kernen. Er is geen voorkeursregio: elke locatie met een blijvende vraag naar huurwoningen komt in aanmerking.',
    text: 'Onze aankopers werken vanuit het Nederlandse kantoor in Arnhem en komen voor de opname naar u toe, waar het pand ook staat.',
    stats: [
      { value: '{units}+', label: 'woningen gekocht', note: 'sinds 2014' },
      { value: '{municipalities}', label: 'gemeenten', note: 'verspreid over Nederland' },
      { value: '{minUnits}–{maxUnits}', label: 'woningen per aankoop', note: 'van appartement tot complex' },
    ],
  },
  cta: {
    title: 'Twijfelt u of uw pand past? Vraag het ons.',
    text: 'Laat het adres en de huidige huur achter. Binnen 48 uur weet u of Huurbaken een bod doet en hoe hoog dat is.',
  },
};

const en: typeof nl = {
  meta: {
    title: 'Sell rented property in the Netherlands: what we buy',
    description:
      'Sell rented property in the Netherlands: Huurbaken buys tenanted apartments, family homes, complexes and mixed-use buildings nationwide, in any condition.',
  },
  hero: {
    eyebrow: 'What we buy',
    title: 'Which rented property does Huurbaken buy?',
    lead: 'From a single tenanted apartment to a complex of {maxUnits} homes. Anywhere in the Netherlands, in any state of repair and with any energy label. The tenants stay.',
    secondary: 'How the sale works',
  },
  million: 'million',
  answer:
    'Huurbaken buys rented homes and residential buildings throughout the Netherlands with the tenants in place: they stay and their lease continues. We buy {minUnits} to {maxUnits} homes per transaction, with a value of {minDeal} to {maxDeal}, in any state of repair and with any energy label.',
  types: {
    eyebrow: 'Property types',
    title: 'Which types of property does Huurbaken buy?',
    lead: 'Five kinds of rented property, from a single home to an entire portfolio. If you recognise your property below, it almost certainly meets our purchase criteria.',
    exampleLabel: 'For example',
    items: [
      {
        photo: 'apartments',
        title: 'Apartment',
        text: 'A single rented apartment or several apartments in the same building, with or without an active owners’ association (VvE). Also when the association has little in reserve or maintenance of the building is planned.',
        example: 'Two-bedroom apartment in Arnhem, let since 2011 on an open-ended tenancy.',
      },
      {
        photo: 'rowHouses',
        title: 'Family home',
        text: 'Terraced, corner and detached houses let as a whole. Often with a tenant who has lived there for years and a rent that is therefore below the current market level.',
        example: '1930s terraced house in Utrecht, energy label E, the same tenant since 2006.',
      },
      {
        photo: 'complex',
        title: 'Multi-unit building or complex',
        text: 'Residential buildings and complexes of up to {maxUnits} homes: walk-up blocks, deck-access blocks and converted town houses. Partial vacancy or overdue maintenance is no objection.',
        example: 'Walk-up block of 24 homes in Zwolle, partly regulated rents, roof due for replacement.',
      },
      {
        photo: 'mixedUse',
        title: 'Mixed-use building',
        text: 'Buildings with a shop or office at street level and homes above. Huurbaken takes over both the residential tenants and the commercial tenant.',
        example: 'Corner building in a town centre with a shop downstairs and three flats above.',
      },
      {
        photo: 'dutchCityAerial',
        title: 'Portfolio',
        text: 'Several rented homes at different addresses or in different municipalities. You sell them in one transaction or in parts, at the pace that suits you.',
        example: 'Eleven homes in four municipalities, transferred in two parts.',
      },
    ] as PropertyType[],
  },
  criteria: {
    eyebrow: 'Purchase criteria',
    title: 'Which criteria does my property need to meet?',
    lead: 'The property is in the Netherlands and let as housing. Beyond that Huurbaken sets few requirements: the condition, the energy label and the type of lease are no reason to withhold an offer. They do count towards the price.',
    rows: [
      { label: 'Location', value: 'All of the Netherlands', note: 'Cities and villages, in every province.' },
      { label: 'Size', value: '{minUnits} to {maxUnits} homes per transaction', note: '' },
      { label: 'Transaction value', value: '{minDeal} to {maxDeal}', note: '' },
      { label: 'Condition', value: 'Any condition', note: 'Including overdue maintenance.' },
      { label: 'Energy label', value: 'All labels', note: 'From A to G.' },
      { label: 'Rent', value: 'Regulated, mid-rent and free sector', note: 'Open-ended and fixed-term leases.' },
      { label: 'Ownership', value: 'Freehold and apartment rights', note: 'Ground lease (erfpacht) by arrangement.' },
    ],
  },
  excluded: {
    eyebrow: 'Honest up front',
    title: 'What do we not buy?',
    lead: 'Huurbaken does not buy property without tenants or property outside the Netherlands. We are a long-term investor in rented homes and only make offers on property that fits that purpose. That way you know where you stand from the start.',
    items: [
      { title: 'Vacant building plots', text: 'We do not develop, and we do not buy land without existing homes.' },
      { title: 'Holiday homes', text: 'Recreational homes and short-stay lets fall outside our purchasing policy.' },
      { title: 'Property outside the Netherlands', text: 'Our head office is in Cologne, but we buy in the Netherlands only.' },
      {
        title: 'Homes without a tenant',
        text: 'An empty home usually fetches more on the open market. We would rather tell you so honestly than make an offer that sells you short.',
      },
    ],
  },
  situations: {
    eyebrow: 'Your situation',
    title: 'In which situations do owners sell to us?',
    lead: 'Owners usually sell to Huurbaken because letting no longer fits their plans, while they do not want their tenants to have to leave. These are the five situations we come across most often.',
    items: [
      {
        icon: 'scale',
        title: 'Letting yields less than it used to',
        text: 'More rules, a heavier tax burden and costlier maintenance: letting takes more of your time and leaves you with less.',
      },
      {
        icon: 'compass',
        title: 'You are winding down towards retirement',
        text: 'You want to spend less time on your property and release your capital, without leaving your tenants in uncertainty.',
      },
      {
        icon: 'key',
        title: 'You have inherited a rented home',
        text: 'You and the other heirs want to divide the estate. A sale to one buyer on a fixed date brings peace of mind.',
      },
      {
        icon: 'wrench',
        title: 'Major maintenance is coming up',
        text: 'A new roof, foundation repairs or energy upgrades call for an investment you would rather not make yourself.',
      },
      {
        icon: 'layers',
        title: 'You want to sell your portfolio',
        text: 'All at once or in parts. You have one point of contact and one schedule, instead of a separate sale for each home.',
      },
    ] as Situation[],
    cta: {
      title: 'Do you recognise your situation?',
      text: 'Request an indicative offer. You receive it within 48 hours, free of charge and without obligation.',
    },
  },
  where: {
    eyebrow: 'Where we buy',
    title: 'Where in the Netherlands does Huurbaken buy?',
    lead: 'Throughout the Netherlands. Since 2014 Huurbaken has bought more than {units} rented homes in {municipalities} municipalities, from large cities to smaller towns. There is no preferred region: any location with lasting demand for rental homes qualifies.',
    text: 'Our acquisitions team works from the Dutch office in Arnhem and comes to you for the viewing, wherever the property is.',
    stats: [
      { value: '{units}+', label: 'homes bought', note: 'since 2014' },
      { value: '{municipalities}', label: 'municipalities', note: 'across the Netherlands' },
      { value: '{minUnits}–{maxUnits}', label: 'homes per purchase', note: 'from apartment to complex' },
    ],
  },
  cta: {
    title: 'Not sure your property fits? Ask us.',
    text: 'Leave the address and the current rent. Within 48 hours you will know whether Huurbaken will make an offer and for how much.',
  },
};

export default { nl, en } satisfies Record<Lang, typeof nl>;
