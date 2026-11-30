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
  /** Extra blok met kaarten, bijv. sectoren of werkwijze. */
  cardSections?: Array<{
    eyebrow: string;
    heading: string;
    intro?: string;
    cards: RegioCard[];
  }>;
  /** Extra vragen bovenop de standaard FAQ. */
  extraFaqs?: Array<{ question: string; answer: string }>;
};

const werkwijzeBarneveld = {
  eyebrow: "Zo werken wij",
  heading: "Duidelijke afspraken vanaf de eerste kennismaking",
  cards: [
    {
      title: "1. Kennismaking op locatie",
      body: "We komen vrijblijvend langs in uw pand in Barneveld en bekijken samen welke ruimtes, werkzaamheden en tijden voor u belangrijk zijn.",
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
};

export const regioOverrides: Record<string, RegioPageOverride> = {
  "schoonmaakbedrijf:barneveld": {
    title: "Zakelijk schoonmaakbedrijf Barneveld",
    description:
      "Zakelijk schoonmaakbedrijf uit Barneveld. Vaste schoonmaakploeg voor kantoren, hotels, recreatieparken, horeca en scholen. Vraag vrijblijvend een offerte aan.",
    h1Prefix: "Zakelijk schoonmaakbedrijf in",
    intro:
      "Puurix is gevestigd in Barneveld en verzorgt professionele schoonmaak voor bedrijven in de hele gemeente: van kantoren en bedrijfspanden op De Harselaar en De Briellaerd tot hotels en recreatieparken rond Voorthuizen en Garderen.",
    cardSections: [
      {
        eyebrow: "Voor wie",
        heading: "Schoonmaak voor bedrijven in Barneveld",
        intro:
          "Wij werken uitsluitend voor zakelijke klanten. Per type locatie stemmen we de werkzaamheden, frequentie en tijden af op uw bedrijfsvoering.",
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
            title: "Recreatieparken & wisselschoonmaak",
            body: "Snelle, gestructureerde wisselschoonmaak van vakantieverblijven en groepsaccommodaties rond Voorthuizen en Garderen.",
            href: "/short-stay/barneveld",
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
      werkwijzeBarneveld,
    ],
  },

  "kantoorschoonmaak:barneveld": {
    title: "Kantoorschoonmaak Barneveld | Vaste ploeg",
    description:
      "Kantoorschoonmaak in Barneveld voor werkplekken, sanitair, pantry en vergaderruimtes. Vast team, planning buiten werktijd en een offerte op maat.",
    intro:
      "Voor kantoren en bedrijfspanden in Barneveld: een vast schoonmaakteam dat werkplekken, vergaderruimtes, pantry en sanitair schoonhoudt, op tijden die passen bij uw werkdag. Puurix is zelf gevestigd in Barneveld en werkt alleen voor zakelijke klanten.",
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
      werkwijzeBarneveld,
    ],
    extraFaqs: [
      {
        question: "Wat kost kantoorschoonmaak in Barneveld?",
        answer:
          "Dat hangt af van de oppervlakte, het aantal werkplekken en hoe vaak er wordt schoongemaakt. Met de rekentool op deze pagina krijgt u direct een indicatie; na een kennismaking op locatie ontvangt u een offerte op maat.",
      },
      {
        question: "Komen jullie ook naar Voorthuizen, Kootwijkerbroek en Lunteren?",
        answer:
          "Ja. Vanuit Barneveld zijn we ook actief in onder meer Voorthuizen, Kootwijkerbroek, Lunteren, Terschuur, Stroe en Garderen.",
      },
    ],
  },
};

export function getRegioOverride(basePath: string, regio: string): RegioPageOverride | undefined {
  return regioOverrides[`${basePath}:${regio}`];
}
