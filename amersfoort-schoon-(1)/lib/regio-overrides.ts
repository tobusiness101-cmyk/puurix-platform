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
    /** Optioneel anker, bijv. "harselaar" voor /schoonmaakbedrijf/barneveld#harselaar. */
    id?: string;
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

// Alleen beloftes die Puurix kan waarmaken (24 uur en achtervang bevestigd door Puurix, 1 dec 2026).
const trustPoints = [
  "Vast team, ook bij ziekte",
  "Schoonmaak buiten werktijd",
  "Reactie binnen 24 uur",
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

const kostenFaq = (city: string) => ({
  question: `Wat kost zakelijke schoonmaak in ${city}?`,
  answer:
    "Dat hangt af van de oppervlakte, het soort ruimte, de frequentie en de werkzaamheden. Na de kennismaking op locatie krijgt u een offerte met de prijs per werkzaamheid. De rekentool geeft vooraf een eerste indicatie.",
});

const buitenWerktijdFaq = {
  question: "Kunnen jullie buiten openingstijden schoonmaken?",
  answer: "Ja. We stemmen het tijdstip af op de openingstijden van uw bedrijf, bijvoorbeeld vóór of na kantoortijd.",
};

export const regioOverrides: Record<string, RegioPageOverride> = {
  // ==========================================================================
  // BARNEVELD
  // ==========================================================================
  "schoonmaakbedrijf:barneveld": {
    title: "Schoonmaakbedrijf Barneveld voor bedrijven",
    description:
      "Schoonmaakbedrijf in Barneveld voor bedrijfspanden op De Harselaar, kantoren, hotels, vakantieparken, horeca en scholen. Vast team, offerte op maat.",
    h1Prefix: "Zakelijk schoonmaakbedrijf in",
    intro:
      "Puurix is gevestigd in Barneveld en verzorgt schoonmaak voor bedrijven in de gemeente: van kantoren en bedrijfspanden op De Harselaar en De Briellaerd tot hotels en vakantieparken rond Voorthuizen en Garderen. U krijgt een vast team, periodieke schoonmaak op vaste dagen en vooraf duidelijke afspraken.",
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
            title: "Horeca & restaurants",
            body: "Keuken, restaurant en sanitair schoon voordat de eerste gasten binnenkomen, na sluitingstijd of vroeg in de ochtend.",
            href: "/horeca-schoonmaak/barneveld",
          },
          {
            title: "Zakelijke glazenwasser",
            body: "Als zakelijke glazenwasser in Barneveld wassen we ramen, glazen entrees en etalages van bedrijfspanden, op een vaste frequentie.",
            href: "/glazenwassen",
          },
          {
            title: "Gevelreiniging",
            body: "Groene aanslag en vuil van de gevel van uw bedrijfspand, na een inspectie op locatie.",
            href: "/gevelreiniging",
          },
        ],
      },
      {
        id: "harselaar",
        eyebrow: "Bedrijventerrein De Harselaar",
        heading: "Schoonmaak op De Harselaar",
        intro:
          "De Harselaar ligt aan de noordkant van Barneveld, langs de A1. Het bestaat uit het oudere Harselaar-Oost, tussen de A1 en het spoor, en het nieuwere Harselaar-Zuid aan de kant van het centrum. Voor bedrijven op beide delen plannen we de schoonmaak rond uw werktijden.",
        cards: [
          {
            title: "Kantoren en bedrijfspanden",
            body: "Kantoorruimtes, vergaderruimtes, kantine, sanitair en entree, op vaste dagen en waar nodig buiten werktijd.",
            href: "/kantoorschoonmaak/barneveld",
          },
          {
            title: "Productie en logistiek",
            body: "De kantoren en personeelsruimtes bij hallen en werkplaatsen: kantine, kleedruimtes en sanitair.",
          },
          {
            title: "Bedrijfsverzamelgebouwen",
            body: "Algemene ruimtes, entree en sanitair, eventueel in combinatie met de schoonmaak van afzonderlijke huurders.",
          },
        ],
      },
      werkwijze("Barneveld"),
    ],
    extraFaqs: [
      {
        question: "Werken jullie ook op bedrijventerrein De Harselaar?",
        answer:
          "Ja. Voor bedrijfspanden op Harselaar-Oost en Harselaar-Zuid verzorgen we de schoonmaak van kantoren, kantines, sanitair en entree, op tijden die passen bij uw werkdag.",
      },
      {
        question: "Verzorgen jullie periodieke schoonmaak voor bedrijven in Barneveld?",
        answer:
          "Ja. De meeste zakelijke klanten kiezen voor periodieke schoonmaak: wekelijks of meerdere keren per week, op vaste dagen en met een vast team. Zoekt u een schoonmaak- of poetsbedrijf voor uw kantoor of bedrijfspand in Barneveld, dan stemmen we de frequentie af op het gebruik van elke ruimte.",
      },
      {
        question: "Voor welke soorten bedrijven werkt Puurix in Barneveld?",
        answer:
          "Voor kantoren en bedrijfspanden, hotels en B&B's, vakantieparken en groepsaccommodaties, horeca en scholen. Daarnaast verzorgen we glazenwassen en gevelreiniging.",
      },
      {
        question: "Waar is Puurix gevestigd?",
        answer:
          "Aan de Oldenbarnevelderweg 131 in Barneveld. Vanuit hier werken we in de hele gemeente Barneveld en in de plaatsen eromheen.",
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
          "In Barneveld (onder meer De Harselaar, De Briellaerd, Valkseweg en het centrum) en in de kernen Voorthuizen, Garderen, Stroe, Terschuur, Zwartebroek en Kootwijkerbroek. Ook voor bedrijven in Lunteren (gemeente Ede), Ede, Nijkerk, Putten, Ermelo, Veenendaal en Amersfoort.",
      },
    ],
  },

  "kantoorschoonmaak:barneveld": {
    title: "Kantoorschoonmaak Barneveld | Vast team",
    description:
      "Kantoorschoonmaak in Barneveld en op De Harselaar: werkplekken, sanitair, pantry en vergaderruimtes. Vast team, buiten werktijd en offerte op maat.",
    intro:
      "Voor kantoren en bedrijfspanden in Barneveld: een vast schoonmaakteam dat werkplekken, vergaderruimtes, pantry en sanitair schoonhoudt, op tijden die passen bij uw werkdag. Puurix is zelf gevestigd in Barneveld en gespecialiseerd in zakelijke schoonmaak.",
    b2bFocus: "kleine kantoren, mkb en bedrijfsverzamelgebouwen op De Harselaar, De Briellaerd, aan de Valkseweg en in het centrum",
    trustPoints,
    cardSections: [
      {
        eyebrow: "Kantoorschoonmaak in Barneveld",
        heading: "Van De Harselaar tot het centrum",
        intro:
          "Of uw kantoor nu op De Harselaar (Oost of Zuid), De Briellaerd, aan de Valkseweg of in het centrum van Barneveld zit: we stemmen het schoonmaakplan af op de grootte van uw pand, het aantal medewerkers en uw openingstijden.",
        cards: [
          {
            title: "Kleine kantoren en mkb",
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
          {
            title: "Glazenwassen erbij",
            body: "Laat ook de ramen wassen, buiten en desgewenst binnen, in hetzelfde schema als de kantoorschoonmaak. Eén aanspreekpunt voor uw pand.",
            href: "/glazenwassen",
          },
        ],
      },
      werkwijze("Barneveld"),
    ],
    extraFaqs: [
      {
        question: "Kunnen jullie ook de ramen van ons kantoor in Barneveld wassen?",
        answer:
          "Ja. Glazenwassen kan in hetzelfde schema als de kantoorschoonmaak, zodat u één aanspreekpunt heeft. Meer informatie staat op onze pagina over glazenwassen.",
      },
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
    title: "Schoonmaakbedrijf Amersfoort voor bedrijven",
    description:
      "Schoonmaak in Amersfoort voor kantoren, praktijken en bedrijfspanden op De Hoef, Calveen, Isselt en De Wieken. Vast team en offerte op maat.",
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
            title: "Hotelschoonmaak",
            body: "Kamers, sanitair en algemene ruimtes op tijd klaar voor de volgende gasten.",
            href: "/short-stay/amersfoort",
          },
          {
            title: "Horeca & restaurants",
            body: "Keuken, restaurant en sanitair in de binnenstad, na sluitingstijd of vroeg in de ochtend.",
            href: "/horeca-schoonmaak/amersfoort",
          },
          {
            title: "Glazenwassen",
            body: "Ramen, glazen entrees en etalages van kantoren en winkels in Amersfoort, op een vaste frequentie.",
            href: "/glazenwassen",
          },
          {
            title: "Gevelreiniging",
            body: "Groene aanslag en vuil van de gevel van uw bedrijfspand, na een inspectie op locatie.",
            href: "/gevelreiniging",
          },
        ],
      },
      werkwijze("Amersfoort"),
    ],
    extraFaqs: [
      {
        question: "Voor welke bedrijven werkt Puurix in Amersfoort?",
        answer:
          "Voor kantoren en zakelijke dienstverleners, zorg- en praktijkruimtes, hotels en short-stay, en bouw- en opleveringsschoonmaak.",
      },
      kostenFaq("Amersfoort"),
      {
        question: "Op welke bedrijventerreinen in Amersfoort werken jullie?",
        answer:
          "Onder meer op De Hoef, Calveen, Isselt en De Wieken-Vinkenhoef en in het centrum. Ook in Hoogland, Vathorst, Leusden, Soest en Hoevelaken.",
      },
      {
        question: "Doen jullie ook glazenwassen en gevelreiniging in Amersfoort?",
        answer:
          "Ja. Glazenwassen en gevelreiniging kunnen los of samen met de schoonmaak van uw pand. Zo heeft u één aanspreekpunt.",
      },
      buitenWerktijdFaq,
    ],
  },

  "kantoorschoonmaak:amersfoort": {
    title: "Kantoorschoonmaak Amersfoort | Vast team",
    description:
      "Kantoorschoonmaak in Amersfoort op De Hoef, Calveen, Isselt en De Wieken: werkplekken, sanitair, pantry en vergaderruimtes. Vast team, offerte op maat.",
    intro:
      "Puurix maakt kantoren en bedrijfspanden in Amersfoort schoon met een vast team: werkplekken, vergaderruimtes, pantry en sanitair, op tijden die passen bij uw werkdag. Van kantoren op De Hoef en Calveen tot bedrijfspanden op Isselt en De Wieken-Vinkenhoef.",
    b2bFocus:
      "kantoorpanden en zakelijke dienstverleners op De Hoef, Calveen, Isselt en De Wieken-Vinkenhoef en in het centrum",
    trustPoints,
    cardSections: [
      {
        eyebrow: "Kantoorschoonmaak in Amersfoort",
        heading: "Van De Hoef tot De Wieken-Vinkenhoef",
        intro:
          "Of uw kantoor nu op De Hoef, Calveen, Isselt, De Wieken-Vinkenhoef of in het centrum van Amersfoort zit: we stemmen het schoonmaakplan af op de grootte van uw pand, het aantal medewerkers en uw openingstijden.",
        cards: [
          {
            title: "Kleine kantoren en mkb",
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
          {
            title: "Glazenwassen erbij",
            body: "Laat ook de ramen wassen, buiten en desgewenst binnen, in hetzelfde schema als de kantoorschoonmaak. Eén aanspreekpunt voor uw pand.",
            href: "/glazenwassen",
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
        question: "Kunnen jullie ook de ramen van ons kantoor in Amersfoort wassen?",
        answer:
          "Ja. Glazenwassen kan in hetzelfde schema als de kantoorschoonmaak, zodat u één aanspreekpunt heeft. Meer informatie staat op onze pagina over glazenwassen.",
      },
    ],
  },

  // ==========================================================================
  // EDE (incl. Lunteren en Bennekom)
  // ==========================================================================
  "schoonmaakbedrijf:ede": {
    title: "Schoonmaakbedrijf Ede voor bedrijven",
    description:
      "Schoonmaakbedrijf in Ede voor kantoren en bedrijfspanden op Frankeneng, Heestereng en De Vallei, en in Lunteren en Bennekom. Vast team, offerte op maat.",
    h1Prefix: "Zakelijk schoonmaakbedrijf in",
    intro:
      "Puurix verzorgt schoonmaak voor bedrijven in de gemeente Ede: van kantoren en bedrijfspanden op Frankeneng, Heestereng en De Vallei aan de westkant van Ede tot groepsaccommodaties in Lunteren en kantoren in Bennekom. Ede ligt via de A30 op korte afstand van onze vestiging in Barneveld.",
    trustPoints,
    cardSections: [
      {
        eyebrow: "Voor wie",
        heading: "Schoonmaak voor bedrijven in Ede",
        intro: "Per type locatie stemmen we de werkzaamheden, frequentie en tijden af op uw bedrijfsvoering.",
        cards: [
          {
            title: "Kantoren & bedrijfspanden",
            body: "Werkplekken, vergaderruimtes, pantry en sanitair op Frankeneng, Heestereng, De Vallei en Kievitsmeent, buiten kantoortijd waar nodig.",
            href: "/kantoorschoonmaak/ede",
          },
          {
            title: "Zorg- en praktijkruimtes",
            body: "Behandelkamers, wachtkamers en sanitair met vaste werkinstructies en een planning rond uw spreekuren.",
            href: "/medische-schoonmaak/ede",
          },
          {
            title: "Hotelschoonmaak & groepsaccommodaties",
            body: "Kamers, sanitair en algemene ruimtes, afgestemd op aankomst en vertrek van uw gasten, ook in Lunteren en Otterlo.",
            href: "/short-stay/ede",
          },
          {
            title: "Horeca & restaurants",
            body: "Keuken, restaurant en sanitair voor restaurants, lunchrooms en zalen, na sluitingstijd of vroeg in de ochtend.",
            href: "/horeca-schoonmaak/ede",
          },
          {
            title: "Bouw- en opleveringsschoonmaak",
            body: "Nieuwbouw of verbouwing stofvrij en klaar voor gebruik opgeleverd.",
            href: "/opleveringsschoonmaak/ede",
          },
          {
            title: "Glazenwassen",
            body: "Uw glazenwasser in Ede: ramen, glazen entrees en etalages van kantoren en winkels, op een vaste frequentie.",
            href: "/glazenwassen",
          },
          {
            title: "Gevelreiniging",
            body: "Groene aanslag en vuil van de gevel van uw bedrijfspand, na een inspectie op locatie.",
            href: "/gevelreiniging",
          },
        ],
      },
      {
        id: "gemeente-ede",
        eyebrow: "Gemeente Ede",
        heading: "Van Ede tot Lunteren en Bennekom",
        intro: "De gemeente Ede is groter dan de stad alleen. We werken ook in de dorpen eromheen.",
        cards: [
          {
            title: "Ede",
            body: "Frankeneng, Heestereng en De Vallei liggen aan de westkant van de stad, tussen de A12 en de A30. Kievitsmeent ligt aan de westkant tussen de N224, de A30 en het spoor.",
          },
          {
            title: "Lunteren",
            body: "Groepsaccommodaties, hotels en conferentielocaties, en bedrijven op De Stroet. Lunteren ligt tussen Ede en Barneveld.",
            href: "/schoonmaakbedrijf/lunteren",
          },
          {
            title: "Bennekom, Ederveen en Wekerom",
            body: "Kantoren, praktijken en bedrijfspanden in de dorpen van de gemeente, op vaste dagen.",
          },
          {
            title: "Wageningen",
            body: "Net over de gemeentegrens: kantoren op het Business & Science Park en bedrijfspanden op Nudepark.",
            href: "/schoonmaakbedrijf/wageningen",
          },
        ],
      },
      werkwijze("Ede"),
    ],
    extraFaqs: [
      {
        question: "Voor welke bedrijven werkt Puurix in Ede?",
        answer:
          "Voor kantoren en bedrijfspanden, zorg- en praktijkruimtes, hotels en groepsaccommodaties, en bouw- en opleveringsschoonmaak. Daarnaast verzorgen we glazenwassen en gevelreiniging.",
      },
      kostenFaq("Ede"),
      {
        question: "Hebben jullie ook een glazenwasser voor bedrijven in Ede?",
        answer:
          "Ja. We wassen ramen, glazen entrees en etalages van kantoren, winkels en bedrijfspanden in Ede, Lunteren en Bennekom, los of samen met de schoonmaak.",
      },
      {
        question: "Werken jullie ook in Lunteren en Bennekom?",
        answer: "Ja. Naast Ede zelf werken we in Lunteren, Bennekom, Ederveen, Wekerom en Otterlo.",
      },
      buitenWerktijdFaq,
    ],
  },

  "kantoorschoonmaak:ede": {
    title: "Kantoorschoonmaak Ede | Vast team",
    description:
      "Kantoorschoonmaak in Ede en Lunteren: werkplekken, sanitair, pantry en vergaderruimtes. Vast team, schoonmaak buiten werktijd en offerte op maat.",
    intro:
      "Voor kantoren en bedrijfspanden in Ede: een vast schoonmaakteam dat werkplekken, vergaderruimtes, pantry en sanitair schoonhoudt, op tijden die passen bij uw werkdag. Ook voor kantoren in Lunteren, Bennekom en Ederveen.",
    b2bFocus:
      "kantoren en bedrijfspanden op Frankeneng, Heestereng, De Vallei en Kievitsmeent en zakelijke dienstverleners in de Foodvalley",
    trustPoints,
    cardSections: [
      {
        eyebrow: "Kantoorschoonmaak in Ede",
        heading: "Van Frankeneng tot het centrum",
        intro:
          "Of uw kantoor nu op Frankeneng, Heestereng, De Vallei, Kievitsmeent of in het centrum van Ede zit: we stemmen het schoonmaakplan af op de grootte van uw pand, het aantal medewerkers en uw openingstijden.",
        cards: [
          {
            title: "Kleine kantoren en mkb",
            body: "Een vast schema, bijvoorbeeld één of twee keer per week, ook voor een kantoor met een paar werkplekken.",
          },
          {
            title: "Bedrijfspanden met kantoor",
            body: "Kantoor, kantine en sanitair bij een hal of werkplaats, met een duidelijke taakverdeling per ruimte.",
          },
          {
            title: "Kantoren in Lunteren en Bennekom",
            body: "Dezelfde aanpak voor kantoren en praktijken in de dorpen van de gemeente Ede.",
          },
        ],
      },
      werkwijze("Ede"),
    ],
    extraFaqs: [
      {
        question: "Wat kost kantoorschoonmaak in Ede?",
        answer:
          "Dat hangt af van de oppervlakte, het aantal werkplekken en hoe vaak er wordt schoongemaakt. Met de rekentool op deze pagina krijgt u direct een indicatie; na een kennismaking op locatie ontvangt u een offerte op maat.",
      },
    ],
  },

  // ==========================================================================
  // LUNTEREN (gemeente Ede, alleen overzichtspagina)
  // ==========================================================================
  "schoonmaakbedrijf:lunteren": {
    title: "Schoonmaakbedrijf Lunteren voor bedrijven",
    description:
      "Schoonmaakbedrijf in Lunteren voor groepsaccommodaties, hotels, kantoren en bedrijfspanden op De Stroet. Vanuit Barneveld, met een vast team.",
    h1Prefix: "Zakelijk schoonmaakbedrijf in",
    intro:
      "Lunteren ligt in de gemeente Ede, op een paar kilometer van onze vestiging in Barneveld. Puurix verzorgt hier de schoonmaak van groepsaccommodaties, hotels, kantoren en bedrijfspanden op De Stroet.",
    trustPoints,
    cardSections: [
      {
        eyebrow: "Voor wie",
        heading: "Schoonmaak voor bedrijven in Lunteren",
        cards: [
          {
            title: "Groepsaccommodaties & hotels",
            body: "Kamers, sanitair, keuken en algemene ruimtes, gepland rond aankomst en vertrek van uw groepen.",
            href: "/short-stay",
          },
          {
            title: "Kantoren & bedrijfspanden",
            body: "Kantoren, kantines en sanitair in bedrijfspanden op De Stroet en in het dorp.",
            href: "/kantoorschoonmaak",
          },
          {
            title: "Praktijken",
            body: "Behandel- en wachtruimtes met vaste werkinstructies en een planning rond uw spreekuren.",
            href: "/medische-schoonmaak",
          },
        ],
      },
      {
        eyebrow: "Ervaring in Lunteren",
        heading: "Allegoeds groepshotel Het Bosgoed",
        intro: "Een van onze opdrachtgevers in Lunteren is groepsaccommodatie Het Bosgoed.",
        cards: [
          {
            title: "“Een betrouwbare partner voor hotelschoonmaak en housekeeping”",
            body: "“Heel tevreden over de service, kwaliteit en de fijne mensen. Ze hebben onze groepsaccommodatie in Lunteren weer tot in de puntjes verzorgd.” Carin Smand, Allegoeds groepshotel Het Bosgoed",
            href: "/projecten/groepshotel-het-bosgoed-lunteren",
          },
        ],
      },
      werkwijze("Lunteren"),
    ],
    extraFaqs: [
      {
        question: "Hoort Lunteren bij de gemeente Ede of Barneveld?",
        answer:
          "Lunteren hoort bij de gemeente Ede. Het dorp ligt tussen Ede en Barneveld; onze vestiging in Barneveld is dichtbij.",
      },
      kostenFaq("Lunteren"),
      {
        question: "Werken jullie voor groepsaccommodaties en vakantieverblijven?",
        answer:
          "Ja. Voor groepsaccommodaties, hotels en vakantieverblijven plannen we de schoonmaak rond aankomst en vertrek van uw gasten.",
      },
      {
        question: "Werken jullie ook op bedrijventerrein De Stroet?",
        answer: "Ja, voor kantoren, kantines en sanitair in bedrijfspanden op De Stroet.",
      },
    ],
  },

  // ==========================================================================
  // VEENENDAAL
  // ==========================================================================
  "schoonmaakbedrijf:veenendaal": {
    title: "Schoonmaakbedrijf Veenendaal voor bedrijven",
    description:
      "Schoonmaakbedrijf in Veenendaal voor kantoren en bedrijfspanden op De Faktorij, De Vendel, Compagnie en De Batterijen. Vast team, offerte op maat.",
    h1Prefix: "Zakelijk schoonmaakbedrijf in",
    intro:
      "Puurix verzorgt de schoonmaak van kantoren, praktijken en bedrijfspanden in Veenendaal: van De Faktorij en De Vendel aan de A12 tot Compagnie, De Batterijen en Nijverkamp. U krijgt een vast team en vooraf duidelijke afspraken.",
    trustPoints,
    cardSections: [
      {
        eyebrow: "Voor wie",
        heading: "Schoonmaak voor bedrijven in Veenendaal",
        intro: "Per type locatie stemmen we de werkzaamheden, frequentie en tijden af op uw bedrijfsvoering.",
        cards: [
          {
            title: "Kantoren & zakelijke dienstverleners",
            body: "ICT- en advieskantoren: werkplekken, vergaderruimtes, pantry en sanitair, vóór of na kantoortijd.",
            href: "/kantoorschoonmaak/veenendaal",
          },
          {
            title: "Bedrijfsverzamelgebouwen",
            body: "Entree, trappenhuizen, algemene ruimtes en sanitair, eventueel samen met de schoonmaak van afzonderlijke huurders.",
          },
          {
            title: "Medische centra & praktijken",
            body: "Behandelkamers, wachtkamers en sanitair met vaste werkinstructies en een planning rond uw spreekuren.",
            href: "/medische-schoonmaak/veenendaal",
          },
          {
            title: "Bouw- en opleveringsschoonmaak",
            body: "Nieuwbouw of verbouwing stofvrij en klaar voor gebruik opgeleverd.",
            href: "/opleveringsschoonmaak/veenendaal",
          },
          {
            title: "Glazenwassen",
            body: "Uw glazenwasser in Veenendaal: ramen, glazen entrees en etalages van kantoren en winkels, op een vaste frequentie.",
            href: "/glazenwassen",
          },
          {
            title: "Gevelreiniging",
            body: "Groene aanslag en vuil van de gevel van uw bedrijfspand, na een inspectie op locatie.",
            href: "/gevelreiniging",
          },
        ],
      },
      {
        eyebrow: "Bedrijventerreinen",
        heading: "Van De Faktorij tot Nijverkamp",
        cards: [
          {
            title: "De Faktorij en De Vendel",
            body: "Direct aan de A12. Kantoren en bedrijfspanden die we buiten werktijd schoonmaken, zodat uw werkdag ongestoord begint.",
          },
          {
            title: "Compagnie en Compagnie Oost",
            body: "Kantoren, showrooms en bedrijfspanden met een vast schema per ruimte.",
          },
          {
            title: "De Batterijen en Nijverkamp",
            body: "Kantoor, kantine en sanitair bij hallen en werkplaatsen.",
          },
        ],
      },
      werkwijze("Veenendaal"),
    ],
    extraFaqs: [
      {
        question: "Voor welke bedrijven werkt Puurix in Veenendaal?",
        answer:
          "Voor kantoren en zakelijke dienstverleners, bedrijfsverzamelgebouwen, medische centra en praktijken, en bouw- en opleveringsschoonmaak.",
      },
      kostenFaq("Veenendaal"),
      {
        question: "Hebben jullie ook een glazenwasser voor bedrijven in Veenendaal?",
        answer:
          "Ja. We wassen ramen, glazen entrees en etalages van kantoren, winkels en bedrijfspanden in Veenendaal, los of samen met de schoonmaak. Ook gevelreiniging is mogelijk.",
      },
      {
        question: "Werken jullie ook buiten Veenendaal?",
        answer: "Ja, onder meer in Renswoude, Ederveen, Scherpenzeel en Ede.",
      },
      buitenWerktijdFaq,
    ],
  },

  "kantoorschoonmaak:veenendaal": {
    title: "Kantoorschoonmaak Veenendaal | Vast team",
    description:
      "Kantoorschoonmaak in Veenendaal: werkplekken, sanitair, pantry en vergaderruimtes. Vast team, schoonmaak buiten werktijd en offerte op maat.",
    intro:
      "Voor kantoren in Veenendaal: een vast schoonmaakteam dat werkplekken, vergaderruimtes, pantry en sanitair schoonhoudt, op tijden die passen bij uw werkdag.",
    b2bFocus: "ICT- en advieskantoren, bedrijfsverzamelgebouwen en kantoren bij bedrijfspanden op De Faktorij, De Vendel en Compagnie",
    trustPoints,
    cardSections: [
      {
        eyebrow: "Kantoorschoonmaak in Veenendaal",
        heading: "Van De Faktorij tot het centrum",
        intro:
          "Of uw kantoor nu op De Faktorij, De Vendel, Compagnie of in het centrum van Veenendaal zit: we stemmen het schoonmaakplan af op de grootte van uw pand, het aantal medewerkers en uw openingstijden.",
        cards: [
          {
            title: "Kleine kantoren en mkb",
            body: "Een vast schema, bijvoorbeeld één of twee keer per week, ook voor een kantoor met een paar werkplekken.",
          },
          {
            title: "Grotere kantoorpanden",
            body: "Meerdere verdiepingen, kantine of ontvangstruimte: een vaste ploeg met een duidelijke taakverdeling per ruimte.",
          },
          {
            title: "Bedrijfsverzamelgebouwen",
            body: "Algemene ruimtes, entree en sanitair, eventueel in combinatie met de schoonmaak van afzonderlijke huurders.",
          },
        ],
      },
      werkwijze("Veenendaal"),
    ],
    extraFaqs: [
      {
        question: "Wat kost kantoorschoonmaak in Veenendaal?",
        answer:
          "Dat hangt af van de oppervlakte, het aantal werkplekken en hoe vaak er wordt schoongemaakt. Met de rekentool op deze pagina krijgt u direct een indicatie; na een kennismaking op locatie ontvangt u een offerte op maat.",
      },
    ],
  },

  // ==========================================================================
  // NIJKERK (incl. Hoevelaken)
  // ==========================================================================
  "schoonmaakbedrijf:nijkerk": {
    title: "Schoonmaakbedrijf Nijkerk voor bedrijven",
    description:
      "Schoonmaakbedrijf in Nijkerk en Hoevelaken voor kantoren en bedrijfspanden op Watergoor, Arkervaart en Horstbeek. Vast team en offerte op maat.",
    h1Prefix: "Zakelijk schoonmaakbedrijf in",
    intro:
      "Puurix verzorgt schoonmaak voor bedrijven in de gemeente Nijkerk: kantoren en bedrijfspanden op Watergoor en Arkervaart in Nijkerk en op Horstbeek in Hoevelaken. U krijgt een vast team en vooraf duidelijke afspraken.",
    trustPoints,
    cardSections: [
      {
        eyebrow: "Voor wie",
        heading: "Schoonmaak voor bedrijven in Nijkerk",
        cards: [
          {
            title: "Kantoren langs de A28",
            body: "Werkplekken, vergaderruimtes, pantry en sanitair, op vaste dagen en buiten kantoortijd waar nodig.",
            href: "/kantoorschoonmaak/nijkerk",
          },
          {
            title: "Showrooms & bedrijfspanden",
            body: "Showroom, kantoor, kantine en sanitair op Watergoor, Arkervaart en Horstbeek.",
          },
          {
            title: "Praktijken",
            body: "Behandelkamers, wachtkamers en sanitair met vaste werkinstructies.",
            href: "/medische-schoonmaak/nijkerk",
          },
          {
            title: "Bouw- en opleveringsschoonmaak",
            body: "Nieuwbouw of verbouwing stofvrij en klaar voor gebruik opgeleverd.",
            href: "/opleveringsschoonmaak/nijkerk",
          },
        ],
      },
      werkwijze("Nijkerk"),
    ],
    extraFaqs: [
      kostenFaq("Nijkerk"),
      {
        question: "Werken jullie ook in Hoevelaken en Nijkerkerveen?",
        answer: "Ja. Ook in Hoevelaken (onder meer op Horstbeek), Nijkerkerveen en in Putten en Voorthuizen.",
      },
      buitenWerktijdFaq,
    ],
  },

  // ==========================================================================
  // PUTTEN
  // ==========================================================================
  "schoonmaakbedrijf:putten": {
    title: "Schoonmaakbedrijf Putten voor bedrijven",
    description:
      "Schoonmaakbedrijf in Putten voor bedrijfspanden op Keizerswoert en Hoge Eng, kantoren, hotels en vakantieparken. Vast team en offerte op maat.",
    h1Prefix: "Zakelijk schoonmaakbedrijf in",
    intro:
      "Puurix verzorgt schoonmaak voor bedrijven in Putten: kantoren en bedrijfspanden op Keizerswoert en Hoge Eng, en hotels en vakantieparken aan de rand van de Veluwe. Putten grenst aan de gemeente Barneveld, waar we gevestigd zijn.",
    trustPoints,
    cardSections: [
      {
        eyebrow: "Voor wie",
        heading: "Schoonmaak voor bedrijven in Putten",
        cards: [
          {
            title: "Keizerswoert",
            body: "Aan de noordwestkant van Putten, langs het spoor Amersfoort–Zwolle. Kantoren, kantines en sanitair bij bedrijfspanden.",
            href: "/kantoorschoonmaak/putten",
          },
          {
            title: "Hoge Eng",
            body: "Aan de zuidkant van Putten. Kantoren en bedrijfspanden met een vast schema per ruimte.",
          },
          {
            title: "Hotels & vakantieparken",
            body: "Kamers, bungalows en algemene ruimtes, gepland rond uw wisseldagen.",
            href: "/short-stay/putten",
          },
        ],
      },
      werkwijze("Putten"),
    ],
    extraFaqs: [
      kostenFaq("Putten"),
      {
        question: "Doen jullie wisselschoonmaak voor vakantieparken in Putten?",
        answer:
          "Ja. Voor vakantieparken en groepsaccommodaties plannen we de schoonmaak rond uw wisseldagen. Meer daarover staat op onze pagina over hotel- en wisselschoonmaak.",
      },
      {
        question: "Werken jullie ook buiten Putten?",
        answer: "Ja, onder meer in Voorthuizen, Garderen, Nijkerk en Ermelo.",
      },
    ],
  },

  // ==========================================================================
  // ERMELO
  // ==========================================================================
  "schoonmaakbedrijf:ermelo": {
    title: "Schoonmaakbedrijf Ermelo voor bedrijven",
    description:
      "Schoonmaakbedrijf in Ermelo voor kantoren en bedrijfspanden op Veldzicht, zorglocaties, hotels en vakantieparken. Vast team en offerte op maat.",
    h1Prefix: "Zakelijk schoonmaakbedrijf in",
    intro:
      "Puurix verzorgt schoonmaak voor bedrijven in Ermelo: kantoren en bedrijfspanden op Veldzicht, zorg- en praktijklocaties, en hotels en vakantieparken in de bosrijke omgeving van Ermelo, Horst en Speuld.",
    trustPoints,
    cardSections: [
      {
        eyebrow: "Voor wie",
        heading: "Schoonmaak voor bedrijven in Ermelo",
        cards: [
          {
            title: "Veldzicht",
            body: "Kantoren, kantines en sanitair bij bedrijfspanden op Veldzicht-Noord en Veldzicht-Zuid.",
            href: "/kantoorschoonmaak/ermelo",
          },
          {
            title: "Zorg & praktijken",
            body: "Behandelkamers, wachtkamers en sanitair met vaste werkinstructies en een planning rond uw spreekuren.",
            href: "/medische-schoonmaak/ermelo",
          },
          {
            title: "Hotels & vakantieparken",
            body: "Kamers, bungalows en algemene ruimtes, gepland rond uw wisseldagen.",
            href: "/short-stay/ermelo",
          },
        ],
      },
      werkwijze("Ermelo"),
    ],
    extraFaqs: [
      kostenFaq("Ermelo"),
      {
        question: "Doen jullie wisselschoonmaak voor vakantieparken in Ermelo?",
        answer:
          "Ja. Voor vakantieparken en groepsaccommodaties plannen we de schoonmaak rond uw wisseldagen. Meer daarover staat op onze pagina over hotel- en wisselschoonmaak.",
      },
      {
        question: "Werken jullie ook buiten Ermelo?",
        answer: "Ja, onder meer in Putten, Horst, Speuld en Garderen.",
      },
    ],
  },

  // ==========================================================================
  // WAGENINGEN (alleen overzichtspagina)
  // ==========================================================================
  "schoonmaakbedrijf:wageningen": {
    title: "Schoonmaakbedrijf Wageningen voor bedrijven",
    description:
      "Schoonmaakbedrijf in Wageningen voor kantoren op het Business & Science Park en bedrijfspanden op Nudepark en Kortenoord. Vast team, offerte op maat.",
    h1Prefix: "Zakelijk schoonmaakbedrijf in",
    intro:
      "Puurix verzorgt schoonmaak voor bedrijven in Wageningen: kantoren van kennisbedrijven op het Business & Science Park, bedrijfspanden op Nudepark en Kortenoord, en praktijken in de stad. Ook in Bennekom en Renkum.",
    trustPoints,
    cardSections: [
      {
        eyebrow: "Voor wie",
        heading: "Schoonmaak voor bedrijven in Wageningen",
        cards: [
          {
            title: "Kantoren van kennisbedrijven",
            body: "Werkplekken, vergaderruimtes, pantry en sanitair op het Business & Science Park en in de stad.",
            href: "/kantoorschoonmaak",
          },
          {
            title: "Nudepark en Kortenoord",
            body: "Kantoren, kantines en sanitair bij bedrijfspanden, met een vast schema per ruimte.",
            href: "/kantoorschoonmaak",
          },
          {
            title: "Praktijken",
            body: "Behandelkamers, wachtkamers en sanitair met vaste werkinstructies.",
            href: "/medische-schoonmaak",
          },
        ],
      },
      werkwijze("Wageningen"),
    ],
    extraFaqs: [
      kostenFaq("Wageningen"),
      {
        question: "Werken jullie ook in Bennekom en Renkum?",
        answer: "Ja. Ook in Bennekom, Renkum en Ede.",
      },
      buitenWerktijdFaq,
    ],
  },

};

export function getRegioOverride(basePath: string, regio: string): RegioPageOverride | undefined {
  return regioOverrides[`${basePath}:${regio}`];
}
