// Handgeschreven inhoud voor specifieke stad-pagina's.
// Alles wat hier niet staat, komt uit de standaard template (lib/regios.ts).
// Sleutel: "<basePath>:<regio>", bijv. "schoonmaakbedrijf:barneveld".

export type RegioCard = { title: string; body: string; href?: string };

export type RegioPageOverride = {
  /** Paginatitel zonder "| Puurix" (die plakt layout.tsx er zelf achter). */
  title?: string;
  description?: string;
  /** Tekst vóór de plaatsnaam in de H1, bijv. "Zakelijk schoonmaakbedrijf in". */
  h1Prefix?: string;
  /** Vervangt de introtekst onder de H1. */
  intro?: string;
  /** Korte vertrouwenspunten direct onder de intro (boven de vouw). */
  trustPoints?: string[];
  /** Extra blok met kaarten, bijv. sectoren of werkwijze. */
  cardSections?: Array<{
    eyebrow: string;
    heading: string;
    intro?: string;
    cards: RegioCard[];
  }>;
  /** Vervangt de standaard doelgroepzin uit lib/regios.ts (bijv. zonder hotels op een kantoorpagina). */
  b2bFocus?: string;
  /** Extra vragen bovenop de standaard FAQ. */
  extraFaqs?: Array<{ question: string; answer: string }>;
};

// Alleen beloftes die Puurix kan waarmaken. Geen reactietermijn zonder bevestiging.
const trustPoints = [
  "Vaste schoonmaakploeg",
  "Schoonmaak buiten werktijd",
  "Kennismaking op locatie",
  "Offerte op maat",
];

const werkwijze = (city: string) => ({
  eyebrow: "Zo werken wij",
  heading: "Duidelijke afspraken vanaf de eerste kennismaking",
  cards: [
    {
      title: "1. Kennismaking op locatie",
      body: `We komen vrijblijvend langs in uw pand in ${city} en bekijken samen welke ruimtes, werkzaamheden en tijden voor u belangrijk zijn.`,
    },
    {
      title: "2. Schoonmaakplan en offerte",
      body: "U ontvangt een helder schoonmaakplan met frequentie, werkzaamheden en prijs. Geen vage pakketten, maar afspraken die op uw locatie passen.",
    },
    {
      title: "3. Vaste ploeg aan de slag",
      body: "Een vast, ingewerkt team start op de afgesproken tijden, bijvoorbeeld vóór of na openingstijd, zodat de schoonmaak uw werkdag niet verstoort.",
    },
    {
      title: "4. Periodieke evaluatie",
      body: "We lopen de werkzaamheden regelmatig met u door en stellen het plan bij als uw bezetting, openingstijden of wensen veranderen.",
    },
  ],
});

export const regioOverrides: Record<string, RegioPageOverride> = {
  // ==========================================================================
  // BARNEVELD
  // ==========================================================================
  "schoonmaakbedrijf:barneveld": {
    title: "Schoonmaakbedrijf Barneveld voor bedrijven",
    description:
      "Schoonmaakbedrijf in Barneveld voor kantoren, hotels, vakantieparken, horeca en scholen. Vast team, kennismaking op locatie, offerte op maat.",
    h1Prefix: "Zakelijk schoonmaakbedrijf in",
    intro:
      "Puurix is gevestigd in Barneveld en verzorgt schoonmaak voor bedrijven in de gemeente: van kantoren en bedrijfspanden op De Harselaar en De Briellaerd tot hotels en vakantieparken rond Voorthuizen en Garderen. U krijgt een vast team en vooraf duidelijke afspraken.",
    trustPoints,
    cardSections: [
      {
        eyebrow: "Voor wie",
        heading: "Schoonmaak voor bedrijven in Barneveld",
        intro:
          "Wij zijn gespecialiseerd in zakelijke schoonmaak. Per type locatie stemmen we de werkzaamheden, frequentie en tijden af op uw bedrijfsvoering.",
        cards: [
          {
            title: "Kantoren & bedrijfspanden",
            body: "Werkplekken, vergaderruimtes, pantry en sanitair, op vaste dagen en buiten kantoortijd waar dat nodig is.",
            href: "/kantoorschoonmaak/barneveld",
          },
          {
            title: "Hotels & B&B's",
            body: "Kamers, sanitair en algemene ruimtes representatief en op tijd klaar voor de volgende gasten.",
            href: "/short-stay/barneveld",
          },
          {
            title: "Vakantieparken & wisselschoonmaak",
            body: "Gestructureerde wisselschoonmaak van vakantieverblijven en groepsaccommodaties rond Voorthuizen en Garderen.",
            href: "/short-stay#vakantieparken",
          },
          {
            title: "Restaurants & horeca",
            body: "Gastruimtes, sanitair en entree schoon voordat de eerste gasten binnenkomen.",
            href: "/kennisbank/horeca-en-scholen-schoonmaak",
          },
          {
            title: "Scholen",
            body: "Lokalen, gangen en sanitair na schooltijd schoongemaakt, met vaste afspraken door het schooljaar heen.",
            href: "/kennisbank/horeca-en-scholen-schoonmaak",
          },
        ],
      },
      werkwijze("Barneveld"),
    ],
    extraFaqs: [
      {
        question: "Voor welke soorten bedrijven werkt Puurix in Barneveld?",
        answer:
          "Voor kantoren en bedrijfspanden, hotels en B&B's, vakantieparken en groepsaccommodaties, horeca en scholen.",
      },
      {
        question: "Wat kost zakelijke schoonmaak in Barneveld?",
        answer:
          "Dat hangt af van de oppervlakte, het soort ruimte, de frequentie en de werkzaamheden. Na de kennismaking op locatie krijgt u een offerte met de prijs per werkzaamheid. De rekentool geeft vooraf een eerste indicatie.",
      },
      {
        question: "Kunnen jullie buiten openingstijden schoonmaken?",
        answer: "Ja. We stemmen het tijdstip af op de openingstijden van uw bedrijf.",
      },
      {
        question: "Waar in en rond Barneveld werken jullie?",
        answer:
          "In Barneveld (onder meer De Harselaar, De Briellaerd, Valkseweg en het centrum) en in de kernen Voorthuizen, Garderen, Stroe, Terschuur en Kootwijkerbroek. Ook voor bedrijven in Lunteren, Ede, Nijkerk, Putten, Ermelo en Amersfoort.",
      },
    ],
  },

  "kantoorschoonmaak:barneveld": {
    title: "Kantoorschoonmaak Barneveld | Vast team",
    description:
      "Kantoorschoonmaak in Barneveld voor werkplekken, sanitair, pantry en vergaderruimtes. Vast team, planning buiten werktijd en een offerte op maat.",
    intro:
      "Voor kantoren en bedrijfspanden in Barneveld: een vast schoonmaakteam dat werkplekken, vergaderruimtes, pantry en sanitair schoonhoudt, op tijden die passen bij uw werkdag. Puurix is zelf gevestigd in Barneveld en gespecialiseerd in zakelijke schoonmaak.",
    b2bFocus: "kleine kantoren, mkb en bedrijfsverzamelgebouwen op De Harselaar, De Briellaerd, aan de Valkseweg en in het centrum",
    trustPoints,
    cardSections: [
      {
        eyebrow: "Kantoorschoonmaak in Barneveld",
        heading: "Van De Harselaar tot het centrum",
        intro:
          "Of uw kantoor nu op De Harselaar, De Briellaerd, aan de Valkseweg of in het centrum van Barneveld zit: we stemmen het schoonmaakplan af op de grootte van uw pand, het aantal medewerkers en uw openingstijden.",
        cards: [
          {
            title: "Kleine kantoren en MKB",
            body: "Ook voor een kantoor met een handvol werkplekken maken we een vast schema, bijvoorbeeld één of twee keer per week.",
          },
          {
            title: "Grotere bedrijfspanden",
            body: "Voor panden met meerdere verdiepingen, kantines of ontvangstruimtes werken we met een vaste ploeg en een duidelijke taakverdeling per ruimte.",
          },
          {
            title: "Bedrijfsverzamelgebouwen",
            body: "Algemene ruimtes, entree en sanitair van verzamelgebouwen, eventueel in combinatie met de schoonmaak van afzonderlijke huurders.",
          },
        ],
      },
      werkwijze("Barneveld"),
    ],
    extraFaqs: [
      {
        question: "Wat kost kantoorschoonmaak in Barneveld?",
        answer:
          "Dat hangt af van de oppervlakte, het aantal werkplekken en hoe vaak er wordt schoongemaakt. Met de rekentool op deze pagina krijgt u direct een indicatie; na een kennismaking op locatie ontvangt u een offerte op maat.",
      },
    ],
  },

  // ==========================================================================
  // AMERSFOORT
  // ==========================================================================
  "schoonmaakbedrijf:amersfoort": {
    title: "Zakelijk schoonmaakbedrijf Amersfoort",
    description:
      "Zakelijk schoonmaakbedrijf voor Amersfoort: kantoren, praktijken, hotels en bouwopleveringen op De Hoef, Calveen, Isselt en De Wieken. Vraag een offerte aan.",
    h1Prefix: "Zakelijk schoonmaakbedrijf in",
    intro:
      "Puurix verzorgt de schoonmaak van kantoren, praktijken en bedrijfspanden in heel Amersfoort: van kantoorhubs op De Hoef en Calveen tot bedrijfspanden op Isselt en De Wieken-Vinkenhoef, en in Hoogland, Vathorst en Leusden.",
    trustPoints,
    cardSections: [
      {
        eyebrow: "Voor wie",
        heading: "Schoonmaak voor bedrijven in Amersfoort",
        intro:
          "Wij zijn gespecialiseerd in zakelijke schoonmaak. Per type locatie stemmen we de werkzaamheden, frequentie en tijden af op uw bedrijfsvoering.",
        cards: [
          {
            title: "Kantoren & zakelijke dienstverleners",
            body: "Werkplekken, vergaderruimtes, pantry en sanitair, vóór of na kantoortijd, met een vaste ploeg die uw pand kent.",
            href: "/kantoorschoonmaak/amersfoort",
          },
          {
            title: "Zorg- en praktijkruimtes",
            body: "Behandelkamers, wachtkamers en sanitair met vaste werkinstructies en een planning rond uw spreekuren.",
            href: "/medische-schoonmaak/amersfoort",
          },
          {
            title: "Bouw- en opleveringsschoonmaak",
            body: "Nieuwbouw of verbouwing langs de A1 en A28 stofvrij en klaar voor gebruik opgeleverd.",
            href: "/opleveringsschoonmaak/amersfoort",
          },
          {
            title: "Hotels & short-stay",
            body: "Kamers, sanitair en algemene ruimtes op tijd klaar voor de volgende gasten.",
            href: "/short-stay/amersfoort",
          },
        ],
      },
      werkwijze("Amersfoort"),
    ],
  },

  "kantoorschoonmaak:amersfoort": {
    title: "Kantoorschoonmaak Amersfoort | Vaste ploeg",
    description:
      "Kantoorschoonmaak in Amersfoort voor werkplekken, sanitair, pantry en vergaderruimtes. Vast team, planning buiten werktijd en een offerte op maat.",
    intro:
      "Voor kantoren en bedrijfspanden in Amersfoort: een vast schoonmaakteam dat werkplekken, vergaderruimtes, pantry en sanitair schoonhoudt, op tijden die passen bij uw werkdag.",
    trustPoints,
    cardSections: [
      {
        eyebrow: "Kantoorschoonmaak in Amersfoort",
        heading: "Van De Hoef tot De Wieken-Vinkenhoef",
        intro:
          "Of uw kantoor nu op De Hoef, Calveen, Isselt, De Wieken-Vinkenhoef of in het centrum van Amersfoort zit: we stemmen het schoonmaakplan af op de grootte van uw pand, het aantal medewerkers en uw openingstijden.",
        cards: [
          {
            title: "Kleine kantoren en MKB",
            body: "Ook voor een kantoor met een handvol werkplekken maken we een vast schema, bijvoorbeeld één of twee keer per week.",
          },
          {
            title: "Grotere kantoorpanden",
            body: "Voor panden met meerdere verdiepingen, kantines of ontvangstruimtes werken we met een vaste ploeg en een duidelijke taakverdeling per ruimte.",
          },
          {
            title: "Bedrijfsverzamelgebouwen",
            body: "Algemene ruimtes, entree en sanitair van verzamelgebouwen, eventueel in combinatie met de schoonmaak van afzonderlijke huurders.",
          },
        ],
      },
      werkwijze("Amersfoort"),
    ],
    extraFaqs: [
      {
        question: "Wat kost kantoorschoonmaak in Amersfoort?",
        answer:
          "Dat hangt af van de oppervlakte, het aantal werkplekken en hoe vaak er wordt schoongemaakt. Met de rekentool op deze pagina krijgt u direct een indicatie; na een kennismaking op locatie ontvangt u een offerte op maat.",
      },
      {
        question: "Komen jullie ook naar Leusden, Soest en Hoevelaken?",
        answer:
          "Ja. Naast Amersfoort zijn we ook actief in onder meer Hoogland, Vathorst, Leusden, Soest en Hoevelaken.",
      },
    ],
  },
};

export function getRegioOverride(basePath: string, regio: string): RegioPageOverride | undefined {
  return regioOverrides[`${basePath}:${regio}`];
}
