// Projecten / referenties.
//
// Foto's toevoegen: zet ze in public/projecten/<slug>/ (bijv. public/projecten/groepshotel-het-bosgoed-lunteren/).
// - Formaten: .jpg, .jpeg, .png of .webp. Liefst niet breder dan 2000 px.
// - Volgorde: op bestandsnaam. Begin daarom met een nummer: 01-..., 02-...
// - De bestandsnaam wordt de alt-tekst: "02-kamer-na-schoonmaak.jpg" wordt "Kamer na schoonmaak".
// Na het uploaden bouwt Vercel de site opnieuw en staan de foto's vanzelf op de pagina.

export type Project = {
  slug: string;
  titel: string;
  /** Korte omschrijving voor Google (maximaal ongeveer 155 tekens). */
  samenvatting: string;
  plaats: string;
  /** Link naar de plaatspagina, als die bestaat. */
  plaatsHref?: string;
  dienst: string;
  dienstHref: string;
  /** Dienst die in het offerteformulier al wordt ingevuld. */
  formulierType: string;
  intro: string;
  werkzaamheden: string[];
  review?: { tekst: string; naam: string; rol: string };
  /** Optioneel blok voor zakelijke opdrachtgevers: dezelfde dienst, met links naar dienst- en plaatspagina's. */
  zakelijk?: {
    kop: string;
    tekst: string[];
    links: { label: string; href: string }[];
  };
  /** Alleen projecten in het kerngebied krijgen een plek in het overzicht bovenaan. */
  kerngebied: boolean;
};

export const projecten: Project[] = [
  {
    slug: "groepshotel-het-bosgoed-lunteren",
    titel: "Schoonmaak groepshotel Het Bosgoed in Lunteren",
    samenvatting:
      "Puurix verzorgt de schoonmaak en housekeeping van Allegoeds groepshotel Het Bosgoed in Lunteren: kamers, sanitair en algemene ruimtes.",
    plaats: "Lunteren",
    plaatsHref: "/schoonmaakbedrijf/lunteren",
    dienst: "Hotel- en wisselschoonmaak",
    dienstHref: "/short-stay",
    formulierType: "Hotel / B&B",
    intro:
      "Allegoeds groepshotel Het Bosgoed is een groepsaccommodatie in de bossen van Lunteren. Puurix verzorgt hier de schoonmaak en housekeeping, zodat kamers en gemeenschappelijke ruimtes klaar zijn voor de volgende groep.",
    werkzaamheden: [
      "Schoonmaak van kamers en slaapzalen",
      "Sanitair en douches",
      "Gemeenschappelijke ruimtes en entree",
      "Planning rond aankomst en vertrek van groepen",
    ],
    review: {
      tekst:
        "Heel tevreden over de service, kwaliteit en de fijne mensen. Ze hebben onze groepsaccommodatie in Lunteren weer tot in de puntjes verzorgd. Een betrouwbare partner voor hotelschoonmaak en housekeeping.",
      naam: "Carin Smand",
      rol: "Allegoeds groepshotel Het Bosgoed Lunteren",
    },
    kerngebied: true,
  },
  {
    slug: "dieptereiniging-woning-barneveld",
    titel: "Dieptereiniging keuken en badkamer in Barneveld",
    samenvatting:
      "Dieptereiniging van keuken, badkamer en sanitair in Barneveld, met foto's voor en na. Ook voor verhuurders, vakantieparken en bedrijven in de regio.",
    plaats: "Barneveld",
    plaatsHref: "/schoonmaakbedrijf/barneveld",
    dienst: "Dieptereiniging",
    dienstHref: "/opleveringsschoonmaak/barneveld",
    formulierType: "Anders",
    intro:
      "In een woning in Barneveld verzorgde Puurix een eenmalige dieptereiniging van keuken, badkamer en sanitair. Vooraf hebben we samen afgesproken welke ruimtes en onderdelen aan de beurt kwamen. Op de foto's ziet u een deel van het resultaat: vette, roestige keukengrepen en kastdeuren weer schoon, en een frisse wastafel in de badkamer.",
    werkzaamheden: [
      "Keuken: werkbladen, kastjes en apparatuur aan de buitenkant",
      "Badkamer en toilet: sanitair, tegels en voegen",
      "Vloeren en plinten",
      "Stof van kozijnen, deuren en vensterbanken",
    ],
    review: {
      tekst: "Heldere communicatie en de dieptereiniging supergoed gegaan.",
      naam: "Minerva",
      rol: "Particulier, Barneveld",
    },
    zakelijk: {
      kop: "Dieptereiniging voor bedrijven in Barneveld en omgeving",
      tekst: [
        "Dezelfde grondige aanpak zetten we in voor zakelijke opdrachtgevers. Denk aan een eindschoonmaak of opleveringsschoonmaak bij een huurderswissel, het grondig reinigen van vakantiewoningen en groepsaccommodaties tussen twee seizoenen, of een periodieke dieptereiniging van keukens, pantry's en sanitair in kantoren en praktijken.",
        "Wij werken vanuit Barneveld in de hele Gelderse Vallei en op de Veluwe: in Barneveld, Voorthuizen, Lunteren, Ede, Nijkerk en Amersfoort. Na een kennismaking op locatie ontvangt u een helder schoonmaakplan met een offerte op maat.",
      ],
      links: [
        { label: "Opleveringsschoonmaak Barneveld", href: "/opleveringsschoonmaak/barneveld" },
        { label: "Vakantieparken & short-stay Barneveld", href: "/short-stay/barneveld" },
        { label: "Kantoorschoonmaak Barneveld", href: "/kantoorschoonmaak/barneveld" },
        { label: "Schoonmaakbedrijf Ede", href: "/schoonmaakbedrijf/ede" },
        { label: "Schoonmaakbedrijf Nijkerk", href: "/schoonmaakbedrijf/nijkerk" },
        { label: "Schoonmaakbedrijf Lunteren", href: "/schoonmaakbedrijf/lunteren" },
        { label: "Schoonmaakbedrijf Amersfoort", href: "/schoonmaakbedrijf/amersfoort" },
      ],
    },
    kerngebied: true,
  },
  {
    slug: "kantoor-dieptereiniging-oosterhout",
    titel: "Dieptereiniging kantoor in Oosterhout",
    samenvatting:
      "Een zwaar vervuild kantoorpand van 800 m² in één weekend schoongemaakt en klaargemaakt voor de nieuwe huurder.",
    plaats: "Oosterhout",
    plaatsHref: "/schoonmaakbedrijf/oosterhout",
    dienst: "Kantoorschoonmaak",
    dienstHref: "/kantoorschoonmaak",
    formulierType: "Kantoor",
    intro:
      "Een zwaar vervuild kantoorpand van 800 m² in Oosterhout moest in één weekend klaar zijn voor de nieuwe huurder.",
    werkzaamheden: ["Dieptereiniging van werkplekken en vloeren", "Sanitair en pantry", "Oplevering voor de nieuwe huurder"],
    kerngebied: false,
  },
  {
    slug: "bouwoplevering-breda",
    titel: "Bouwoplevering in Breda",
    samenvatting:
      "Na een intensieve verbouwing hebben we deze locatie stofvrij opgeleverd binnen een strakke deadline.",
    plaats: "Breda",
    plaatsHref: "/schoonmaakbedrijf/breda",
    dienst: "Opleveringsschoonmaak",
    dienstHref: "/opleveringsschoonmaak",
    formulierType: "Opleveringsschoonmaak",
    intro: "Na een intensieve verbouwing in Breda moest de locatie binnen een strakke deadline stofvrij worden opgeleverd.",
    werkzaamheden: ["Bouwstof verwijderen van wanden, kozijnen en vloeren", "Sanitair en keuken", "Oplevering voor gebruik"],
    kerngebied: false,
  },
];

export function getProject(slug: string): Project | undefined {
  return projecten.find((p) => p.slug === slug);
}
