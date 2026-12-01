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
    titel: "Dieptereiniging van een woning in Barneveld",
    samenvatting:
      "Een grondige dieptereiniging van een woning in Barneveld: keuken, badkamer, sanitair en vloeren, met heldere afspraken vooraf.",
    plaats: "Barneveld",
    plaatsHref: "/schoonmaakbedrijf/barneveld",
    dienst: "Particuliere schoonmaak",
    dienstHref: "/particuliere-schoonmaak",
    formulierType: "Anders",
    intro:
      "Voor een woning in Barneveld verzorgde Puurix een eenmalige dieptereiniging. Vooraf hebben we samen afgesproken welke ruimtes en onderdelen aan de beurt kwamen.",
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
