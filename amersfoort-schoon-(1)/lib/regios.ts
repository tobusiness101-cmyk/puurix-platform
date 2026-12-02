export type RegioCluster =
  | "Amersfoort, Barneveld & Gelderse Vallei"
  | "Breda, Oosterhout & Noord-Brabant";

export type RegioInfo = {
  cluster: RegioCluster;
  omgeving: string[];
  bedrijventerreinen: string;
  b2bFocus: string;
  highlight: string;
  /** Gemeente waartoe de plaats hoort, als die anders heet (bijv. Lunteren → Ede). */
  gemeente?: string;
  /**
   * Alleen een overzichtspagina (/schoonmaakbedrijf/[plaats]), geen vier dienstvarianten.
   * Voor plaatsen met eigen zoekvolume waar we geen extra sjabloonpagina's willen.
   */
  hubOnly?: boolean;
};

export const regioData: Record<string, RegioInfo> = {
  // ============================================================================
  // CLUSTER 1: AMERSFOORT, BARNEVELD & GELDERSE VALLEI
  // ============================================================================
  amersfoort: {
    cluster: "Amersfoort, Barneveld & Gelderse Vallei",
    omgeving: ["Hoogland", "Vathorst", "Leusden", "Soest", "Hoevelaken"],
    bedrijventerreinen: "De Hoef, Calveen, Isselt en De Wieken-Vinkenhoef",
    b2bFocus: "kantoorpanden, zakelijke dienstverleners, zorgpraktijken en bouwopleveringen langs de A1 en A28",
    highlight:
      "Van moderne kantoorhubs op De Hoef en Calveen tot bedrijfspanden op Isselt en De Wieken-Vinkenhoef: wij zijn dagelijks actief voor het bedrijfsleven in heel Amersfoort.",
  },
  barneveld: {
    cluster: "Amersfoort, Barneveld & Gelderse Vallei",
    omgeving: ["Voorthuizen", "Kootwijkerbroek", "Garderen", "Stroe", "Terschuur", "Zwartebroek", "Lunteren"],
    bedrijventerreinen: "De Harselaar (Harselaar-Oost en Harselaar-Zuid), De Briellaerd en Valkseweg",
    b2bFocus: "bedrijfspanden en kantoren op De Harselaar, mkb-kantoren in het centrum en hotels en vakantieparken rond Voorthuizen en Garderen",
    highlight:
      "Van bedrijfspanden en kantoren op De Harselaar en De Briellaerd tot hotels, B&B's en groepsaccommodaties rond Voorthuizen en Garderen.",
  },
  ede: {
    cluster: "Amersfoort, Barneveld & Gelderse Vallei",
    omgeving: ["Lunteren", "Bennekom", "Ederveen", "Wekerom", "Otterlo"],
    bedrijventerreinen: "Frankeneng, Heestereng, De Vallei en Kievitsmeent",
    b2bFocus: "kantoren en bedrijfspanden op Frankeneng, Heestereng en De Vallei, zakelijke dienstverleners in de Foodvalley, praktijken en hotels en groepsaccommodaties in Lunteren",
    highlight:
      "Van bedrijfspanden op Frankeneng, Heestereng en De Vallei aan de westkant van Ede tot kantoren in Bennekom en groepsaccommodaties in Lunteren.",
  },
  nijkerk: {
    cluster: "Amersfoort, Barneveld & Gelderse Vallei",
    omgeving: ["Hoevelaken", "Nijkerkerveen", "Voorthuizen", "Putten"],
    bedrijventerreinen: "Watergoor, Arkervaart en Horstbeek (Hoevelaken)",
    b2bFocus: "kantoorpanden langs de A28, showrooms, logistieke kantoren en bouwopleveringen",
    highlight:
      "Gunstig gelegen aan de A28 bedienen wij met ons vaste team de bloeiende bedrijventerreinen Watergoor en Arkervaart in Nijkerk én Horstbeek in Hoevelaken.",
  },
  veenendaal: {
    cluster: "Amersfoort, Barneveld & Gelderse Vallei",
    omgeving: ["Renswoude", "Ederveen", "Overberg", "Elst"],
    bedrijventerreinen: "De Faktorij, De Vendel, Compagnie, De Batterijen en Nijverkamp",
    b2bFocus: "ICT- en advieskantoren, bedrijfsverzamelgebouwen en medische centra langs de A12",
    highlight:
      "Van kantoren en bedrijfspanden op De Faktorij en De Vendel aan de A12 tot Compagnie, De Batterijen en Nijverkamp: een vast schoonmaakteam voor bedrijven in heel Veenendaal.",
  },
  leusden: {
    cluster: "Amersfoort, Barneveld & Gelderse Vallei",
    omgeving: ["Achterveld", "Stoutenburg", "Amersfoort"],
    bedrijventerreinen: "De Horst, ’t Hamersveld en Ambachtsweg",
    b2bFocus: "zakelijke dienstverleners, hoofdkantoren en praktijken",
    highlight:
      "Van het bruisende bedrijventerrein De Horst tot de zakelijke dienstverleners en praktijken in het groen: Leusden profiteert wekelijks van onze stipte, vlekkeloze service.",
  },
  soest: {
    cluster: "Amersfoort, Barneveld & Gelderse Vallei",
    omgeving: ["Soesterberg", "Baarn", "Amersfoort"],
    bedrijventerreinen: "De Grachten, Richelleweg en Soesterberg-Noord",
    b2bFocus: "MKB-kantoren, zorglocaties, showrooms en zakelijke dienstverlening",
    highlight:
      "Van bedrijfspanden op bedrijventerrein De Grachten in Soest tot zakelijke locaties in Soesterberg: wij leveren een vast en betrouwbaar schoonmaakteam uit de regio.",
  },
  bunschoten: {
    cluster: "Amersfoort, Barneveld & Gelderse Vallei",
    omgeving: ["Spakenburg", "Eemdijk", "Nijkerk", "Amersfoort"],
    bedrijventerreinen: "De Kronkels en Haarbrug-Noord & Zuid",
    b2bFocus: "productie- en handelsbedrijven, moderne kantoren en voedselveilige zakelijke omgevingen",
    highlight:
      "In Bunschoten-Spakenburg onderhouden wij kantoren en bedrijfspanden op onder meer De Kronkels en Haarbrug met een nuchtere, grondige aanpak.",
  },
  baarn: {
    cluster: "Amersfoort, Barneveld & Gelderse Vallei",
    omgeving: ["Soest", "Lage Vuursche", "Eemnes"],
    bedrijventerreinen: "Noordschil en Hermesweg",
    b2bFocus: "kantoorvilla's, zakelijke dienstverlening, horeca en monumentale kantoorpanden",
    highlight:
      "Voor de karakteristieke kantoorvilla's, praktijken en bedrijfspanden op Noordschil in Baarn bieden wij discrete en representatieve kantoorschoonmaak.",
  },
  putten: {
    cluster: "Amersfoort, Barneveld & Gelderse Vallei",
    omgeving: ["Voorthuizen", "Nijkerk", "Ermelo", "Garderen"],
    bedrijventerreinen: "Keizerswoert en Hoge Eng",
    b2bFocus: "hotels, vakantieparken, MKB-kantoren en zorgpraktijken op de Veluwe",
    highlight:
      "Op de grens van de Gelderse Vallei en de Veluwe ontzorgen wij bedrijven op Keizerswoert en Hoge Eng én hotels en recreatieparken rondom Putten.",
  },
  ermelo: {
    cluster: "Amersfoort, Barneveld & Gelderse Vallei",
    omgeving: ["Putten", "Horst", "Speuld"],
    bedrijventerreinen: "Veldzicht (Noord en Zuid)",
    b2bFocus: "recreatieparken, hotels, zorginstellingen en MKB-kantoren",
    highlight:
      "Van zakelijke kantoorpanden op bedrijventerrein Veldzicht tot hotels, B&B's en vakantieparken in de bosrijke omgeving van Ermelo: wij werken met een vaste ploeg en duidelijke afspraken.",
  },
  scherpenzeel: {
    cluster: "Amersfoort, Barneveld & Gelderse Vallei",
    omgeving: ["Renswoude", "Woudenberg", "Barneveld"],
    bedrijventerreinen: "'t Zwarte Land en Glashorst",
    b2bFocus: "moderne kantoren, showrooms, bouwbedrijven en medische praktijken",
    highlight:
      "In deze ondernemende Gelderse gemeente bieden wij persoonlijke, vaste schoonmaakploegen voor kantoren, showrooms en praktijken op onder meer 't Zwarte Land.",
  },
  renswoude: {
    cluster: "Amersfoort, Barneveld & Gelderse Vallei",
    omgeving: ["Scherpenzeel", "Veenendaal", "Ederveen"],
    bedrijventerreinen: "Groot Overeem",
    b2bFocus: "kantoorhoudende bedrijven, aannemers en lokale bedrijfspanden",
    highlight:
      "Voor de ondernemers en kantoorhoudende bedrijven op bedrijventerrein Groot Overeem en in Renswoude leveren wij betrouwbare schoonmaak zonder onnodige overhead.",
  },
  woudenberg: {
    cluster: "Amersfoort, Barneveld & Gelderse Vallei",
    omgeving: ["Maarn", "Scherpenzeel", "Austerlitz", "Leusden"],
    bedrijventerreinen: "Parallelweg en Klein Landaas",
    b2bFocus: "MKB-kantoren, logistieke dienstverleners en praktijken",
    highlight:
      "Centraal gelegen tussen Amersfoort en de Utrechtse Heuvelrug zorgen wij voor een strakke en representatieve uitstraling van uw kantoor of praktijk in Woudenberg.",
  },
  lunteren: {
    cluster: "Amersfoort, Barneveld & Gelderse Vallei",
    gemeente: "Ede",
    hubOnly: true,
    omgeving: ["Ede", "Barneveld", "Wekerom", "Ederveen"],
    bedrijventerreinen: "bedrijventerrein De Stroet",
    b2bFocus: "groepsaccommodaties, hotels en conferentielocaties, mkb-bedrijven op De Stroet en praktijken",
    highlight:
      "Lunteren ligt in de gemeente Ede, op een paar kilometer van onze vestiging in Barneveld. Hier verzorgen we onder meer de schoonmaak van groepsaccommodaties en bedrijfspanden.",
  },
  wageningen: {
    cluster: "Amersfoort, Barneveld & Gelderse Vallei",
    hubOnly: true,
    omgeving: ["Bennekom", "Renkum", "Ede"],
    bedrijventerreinen: "Business & Science Park Wageningen, Nudepark en Kortenoord",
    b2bFocus: "kantoren van kennisbedrijven, bedrijfspanden op Nudepark en Kortenoord en praktijken",
    highlight:
      "Van kantoren op het Business & Science Park tot bedrijfspanden op Nudepark en Kortenoord: schoonmaak op vaste tijden, afgestemd op uw werkdag.",
  },

  // ============================================================================
  // CLUSTER 2: BREDA, OOSTERHOUT & NOORD-BRABANT
  // ============================================================================
  breda: {
    cluster: "Breda, Oosterhout & Noord-Brabant",
    omgeving: ["Ginneken", "Prinsenbeek", "Bavel", "Ulvenhout", "Teteringen"],
    bedrijventerreinen: "het centrum, Rithmeesterpark, Emer, Steenakker, Hoogeind en De Krogten",
    b2bFocus: "kantoorpanden, bedrijfsverzamelgebouwen, tandartspraktijken, hotels en bouwopleveringen",
    highlight:
      "Van kantoren in het centrum en op Rithmeesterpark tot bedrijfspanden op Emer, Steenakker en Hoogeind, en logistiek op Hazeldonk aan de A16.",
  },
  oosterhout: {
    cluster: "Breda, Oosterhout & Noord-Brabant",
    omgeving: ["Dorst", "Den Hout", "Oosteind"],
    bedrijventerreinen: "Hoevestein, Europark, Weststad-Statendam, Vijf Eiken en Everdenberg",
    b2bFocus: "kantorenpark Hoevestein, tandarts- en zorgpraktijken, mkb-panden en bouwopleveringen",
    highlight:
      "Van kantorenpark Hoevestein en Europark tot Weststad-Statendam, Vijf Eiken langs de A27 en Everdenberg: in Oosterhout werken meer dan vier op de tien mensen op een bedrijventerrein of kantorenpark.",
  },
  tilburg: {
    cluster: "Breda, Oosterhout & Noord-Brabant",
    omgeving: ["Berkel-Enschot", "Udenhout", "Goirle"],
    bedrijventerreinen: "Vossenberg, Kraaiven, Katsbogten, Loven en de Spoorzone",
    b2bFocus: "kantoren, logistieke bedrijven, medische praktijken en vastgoedopleveringen",
    highlight:
      "Van kantoren in de Spoorzone tot bedrijventerreinen als Vossenberg en Loven, met hun spoor- en containerterminal, en Kraaiven en Katsbogten.",
  },
  "etten-leur": {
    cluster: "Breda, Oosterhout & Noord-Brabant",
    omgeving: ["Sprundel", "Rijsbergen", "Zundert", "Sint Willebrord"],
    bedrijventerreinen: "Vosdonk",
    b2bFocus: "kantoren en bedrijfspanden op Vosdonk en zorgpraktijken",
    highlight:
      "Vosdonk ligt aan de westkant van Etten-Leur, direct aan de A58, en is met zo'n 350 hectare het grote bedrijventerrein van de gemeente.",
  },
  teteringen: {
    cluster: "Breda, Oosterhout & Noord-Brabant",
    omgeving: ["Breda", "Oosterhout"],
    bedrijventerreinen: "de Oosterhoutseweg en het dorp",
    b2bFocus: "kleinere kantoren, praktijken en nieuwbouwopleveringen",
    highlight:
      "Teteringen is sinds 1997 een dorpswijk van Breda, aan de weg naar Oosterhout. Kantoren zitten hier vooral langs de Oosterhoutseweg en in het dorp.",
  },
  waalwijk: {
    cluster: "Breda, Oosterhout & Noord-Brabant",
    omgeving: ["Sprang-Capelle", "Waspik", "Drunen"],
    bedrijventerreinen: "Haven en Zanddonk",
    b2bFocus: "kantoren bij logistieke bedrijven op Haven, showrooms en mkb",
    highlight:
      "Bedrijventerrein Haven is uitgegroeid tot een logistiek centrum met een regionale functie; Zanddonk ligt bij de N261, vlak bij de A59.",
  },
  kaatsheuvel: {
    cluster: "Breda, Oosterhout & Noord-Brabant",
    omgeving: ["Loon op Zand", "De Moer", "Sprang-Capelle"],
    bedrijventerreinen: "Bedrijvenpark Kaatsheuvel (voorheen De Kets)",
    b2bFocus: "hotels, vakantieparken, B&B's, horeca en mkb-kantoren",
    highlight:
      "Kaatsheuvel is de thuisbasis van de Efteling, met veel hotels, vakantieparken en horeca in de omgeving. Bedrijfspanden zitten op Bedrijvenpark Kaatsheuvel aan de noordkant van het dorp.",
  },
  "alphen-chaam": {
    cluster: "Breda, Oosterhout & Noord-Brabant",
    omgeving: ["Alphen", "Chaam", "Galder", "Strijbeek", "Bavel"],
    bedrijventerreinen: "Baarleseweg-Noord (Chaam)",
    b2bFocus: "recreatieparken, groepsaccommodaties en lokale mkb-kantoren",
    highlight:
      "Een landelijke gemeente met recreatieparken in het buitengebied en een klein bedrijventerrein, Baarleseweg-Noord in Chaam.",
  },
  dongen: {
    cluster: "Breda, Oosterhout & Noord-Brabant",
    omgeving: ["'s Gravenmoer", "Dongen-Vaart", "Klein-Dongen"],
    bedrijventerreinen: "Tichelrijt en De Wildert",
    b2bFocus: "mkb-bedrijfspanden op Tichelrijt, kantoren en praktijken",
    highlight:
      "Tichelrijt is een groot, gemengd bedrijventerrein langs het Wilhelminakanaal; De Wildert is kleinschaliger, met een paar grote bedrijven.",
  },
  drimmelen: {
    cluster: "Breda, Oosterhout & Noord-Brabant",
    omgeving: ["Made", "Terheijden", "Hooge Zwaluwe", "Lage Zwaluwe", "Wagenberg"],
    bedrijventerreinen: "Brieltjenspolder en Stuivezand (Made)",
    b2bFocus: "kantoren in Made en Terheijden, bedrijfspanden en recreatieverblijven bij de Biesbosch",
    highlight:
      "De meeste bedrijven zitten in Made, op Brieltjenspolder langs de A59 en op Stuivezand; Drimmelen zelf ligt aan de Biesbosch.",
  },
  geertruidenberg: {
    cluster: "Breda, Oosterhout & Noord-Brabant",
    omgeving: ["Raamsdonksveer", "Raamsdonk"],
    bedrijventerreinen: "Dombosch I en II (Raamsdonksveer)",
    b2bFocus: "kantoor- en bedrijfspanden op Dombosch bij knooppunt Hooipolder (A27/A59)",
    highlight:
      "Van de historische vestingstad Geertruidenberg tot Dombosch in Raamsdonksveer, met zo'n 165 hectare een van de grootste bedrijventerreinen in de regio.",
  },
  "gilze-en-rijen": {
    cluster: "Breda, Oosterhout & Noord-Brabant",
    omgeving: ["Gilze", "Rijen", "Hulten", "Molenschot"],
    bedrijventerreinen: "De Haansberg (Rijen), Broekakkers (Gilze) en Midden-Brabant Poort",
    b2bFocus: "mkb-kantoren, bedrijfspanden en luchtvaartgerelateerde bedrijven tussen Breda en Tilburg",
    highlight:
      "Tussen Breda en Tilburg: De Haansberg in Rijen, met bedrijven uit de luchtvaartsector op het voormalige Ericsson-terrein, Broekakkers in Gilze en Midden-Brabant Poort langs de A58.",
  },
  "loon-op-zand": {
    cluster: "Breda, Oosterhout & Noord-Brabant",
    omgeving: ["Kaatsheuvel", "De Moer"],
    bedrijventerreinen: "De Hoogt",
    b2bFocus: "hotels, verblijfsrecreatie, zorgpraktijken en lokale kantoren",
    highlight:
      "Aan de rand van Nationaal Park De Loonse en Drunense Duinen, met de meeste bedrijfspanden op bedrijventerrein De Hoogt.",
  },
};

const defaultRegioInfo: RegioInfo = {
  cluster: "Breda, Oosterhout & Noord-Brabant",
  omgeving: [],
  bedrijventerreinen: "lokale bedrijventerreinen en kantoorlocaties",
  b2bFocus: "kantoren, praktijken, horeca en zakelijke opleveringen",
  highlight:
    "Wij werken met een vast, herkenbaar schoonmaakteam uit de regio, waardoor we snel kunnen schakelen en altijd dichtbij zijn.",
};

export function getRegioInfo(slug: string): RegioInfo {
  return regioData[slug] ?? defaultRegioInfo;
}

const CITY_OVERRIDES: Record<string, string> = {
  "etten-leur": "Etten-Leur",
  "alphen-chaam": "Alphen-Chaam",
  "gilze-en-rijen": "Gilze en Rijen",
  "loon-op-zand": "Loon op Zand",
  "s-hertogenbosch": "'s-Hertogenbosch",
};

export function parseRegioSlug(slug: string): string {
  return decodeURIComponent(slug).trim().toLowerCase();
}

export function formatCityName(slug: string): string {
  const safe = slug.trim().toLowerCase();
  if (CITY_OVERRIDES[safe]) return CITY_OVERRIDES[safe];
  return safe
    .split("-")
    .map((word) => (word ? word.charAt(0).toUpperCase() + word.slice(1) : word))
    .join(" ");
}

export const formatRegionName = formatCityName;

export function getClusterCities(cluster: RegioCluster, excludeSlug?: string): string[] {
  return Object.entries(regioData)
    .filter(([slug, info]) => info.cluster === cluster && slug !== excludeSlug)
    .map(([slug]) => slug);
}

/**
 * Plaatsen waar Puurix niet meer werkt (regio Dordrecht / Drechtsteden, verwijderd dec 2026).
 * Hun oude pagina's sturen permanent naar /werkgebied (middleware.ts).
 */
export const REMOVED_TOWNS: readonly string[] = [
  "dordrecht", "zwijndrecht", "papendrecht", "sliedrecht", "hendrik-ido-ambacht", "alblasserdam",
  "hardinxveld-giessendam", "gorinchem", "ridderkerk", "barendrecht", "hoeksche-waard", "molenlanden", "altena",
];

/**
 * Per dienst: welke plaatsen een eigen pagina /{dienst}/{plaats} hebben, omdat er unieke
 * lokale tekst voor is (lib/regio-overrides.ts). Een dienstpagina in een plaats die hier
 * niet staat, stuurt permanent naar /schoonmaakbedrijf/{plaats} (middleware.ts).
 * Een plaats toevoegen? Schrijf eerst unieke tekst met echte, controleerbare feiten.
 */
const KERN = ["barneveld", "ede", "amersfoort", "veenendaal"] as const;
const BRABANT_KANTOOR = [
  "oosterhout", "breda", "teteringen", "dongen", "geertruidenberg", "drimmelen", "tilburg",
  "etten-leur", "waalwijk", "kaatsheuvel", "loon-op-zand", "gilze-en-rijen", "alphen-chaam",
] as const;

export const SERVICE_PAGES: Record<string, readonly string[]> = {
  kantoorschoonmaak: [...KERN, ...BRABANT_KANTOOR],
  "medische-schoonmaak": KERN,
  opleveringsschoonmaak: KERN,
  "short-stay": KERN,
};

/** Heeft deze plaats een eigen pagina voor deze dienst? */
export function hasServicePage(service: string, slug: string): boolean {
  return Boolean(regioData[slug]) && !regioData[slug].hubOnly && Boolean(SERVICE_PAGES[service]?.includes(slug));
}

/** Heeft deze plaats voor minstens één dienst een eigen pagina? */
export function hasServicePages(slug: string): boolean {
  return Object.keys(SERVICE_PAGES).some((service) => hasServicePage(service, slug));
}

export function getServiceRegioSlugs(service?: string): string[] {
  return Object.keys(regioData).filter((slug) => (service ? hasServicePage(service, slug) : hasServicePages(slug)));
}

// Ongeveer het centrum van elke plaats in het kerngebied, voor "omliggende plaatsen".
const COORDS: Record<string, [number, number]> = {
  amersfoort: [52.1561, 5.3878],
  barneveld: [52.1403, 5.5847],
  ede: [52.0402, 5.6649],
  nijkerk: [52.22, 5.4867],
  veenendaal: [52.0286, 5.5589],
  leusden: [52.1325, 5.4297],
  soest: [52.1733, 5.2917],
  bunschoten: [52.2433, 5.3767],
  baarn: [52.2117, 5.2875],
  putten: [52.2592, 5.6083],
  ermelo: [52.2983, 5.6219],
  scherpenzeel: [52.08, 5.49],
  renswoude: [52.075, 5.54],
  woudenberg: [52.08, 5.4167],
  lunteren: [52.085, 5.62],
  wageningen: [51.9692, 5.6653],
};

function distanceKm(a: [number, number], b: [number, number]): number {
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const dLat = toRad(b[0] - a[0]);
  const dLon = toRad(b[1] - a[1]);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(a[0])) * Math.cos(toRad(b[0])) * Math.sin(dLon / 2) ** 2;
  return 2 * 6371 * Math.asin(Math.sqrt(h));
}

/**
 * Plaatsen in hetzelfde cluster, dichtstbijzijnde eerst (als er coördinaten zijn).
 * Met serviceOnly alleen plaatsen die ook dienstpagina's hebben.
 */
export function getNearbyCities(slug: string, { serviceOnly = false }: { serviceOnly?: boolean } = {}): string[] {
  const info = regioData[slug];
  if (!info) return [];
  const candidates = getClusterCities(info.cluster, slug).filter((s) => !serviceOnly || hasServicePages(s));
  const origin = COORDS[slug];
  if (!origin) return candidates;
  return [...candidates].sort((a, b) => {
    const da = COORDS[a] ? distanceKm(origin, COORDS[a]) : Number.POSITIVE_INFINITY;
    const db = COORDS[b] ? distanceKm(origin, COORDS[b]) : Number.POSITIVE_INFINITY;
    return da - db;
  });
}