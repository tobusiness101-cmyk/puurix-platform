import { createRegioPage, HORECA_REGIOS } from "@/lib/createRegioPage";

// Alleen plaatsen uit HORECA_REGIOS; andere adressen geven een 404.
export const dynamicParams = false;

const LOKAAL: Record<string, string> = {
  barneveld:
    "In Barneveld werken we voor restaurants en lunchrooms in het centrum, en voor hotelrestaurants, zalen en recreatieparken rond Voorthuizen en Garderen.",
  ede: "In Ede werken we voor restaurants, lunchrooms en cafés in het centrum, en voor conferentiehotels en zalen in Lunteren en Bennekom.",
  amersfoort:
    "In Amersfoort werken we voor restaurants, cafés en lunchrooms in de binnenstad, en voor hotelrestaurants en zalen langs de A1 en A28.",
};

const { generateStaticParams, generateMetadata, Component } = createRegioPage({
  serviceName: "Horeca schoonmaak",
  basePath: "horeca-schoonmaak",
  hubHref: "/kennisbank/horeca-en-scholen-schoonmaak",
  regios: HORECA_REGIOS,
  hospitality: true,
  description: (city) =>
    `Horeca schoonmaak in ${city} voor restaurants, cafés, lunchrooms en grootkeukens. Keuken, restaurant en sanitair na sluitingstijd of vroeg in de ochtend.`,
  cardSections: (city) => [
    {
      eyebrow: `Horeca in ${city}`,
      heading: `Voor welke horeca werken we in ${city}?`,
      intro: LOKAAL[city.toLowerCase()],
      cards: [
        {
          title: "Restaurants en lunchrooms",
          body: "Keuken, restaurantgedeelte en sanitair klaar voor de volgende dienst: ontvette werkbanken, schone vloeren en een fris toilet voor uw gasten.",
        },
        {
          title: "Cafés en eetcafés",
          body: "Bar, tafels, vloeren en toiletten na sluitingstijd, zodat u de volgende dag schoon opent.",
        },
        {
          title: "Hotelrestaurants, zalen en conferentielocaties",
          body: "Restaurant, zalen en keuken rond uw evenementen en vergaderingen, eventueel samen met de hotelschoonmaak.",
          href: `/short-stay/${city.toLowerCase()}`,
        },
      ],
    },
    {
      eyebrow: "Zo werken we",
      heading: "Een vast schoonmaakplan voor uw keuken en restaurant",
      cards: [
        {
          title: "1. Kennismaking in uw zaak",
          body: "We lopen samen door keuken, restaurant en sanitair en bespreken uw openingstijden, drukke momenten en wat er per dag of per week moet gebeuren.",
        },
        {
          title: "2. Schoonmaakplan en offerte",
          body: "U krijgt een schoonmaakplan per ruimte, afgestemd op de HACCP-afspraken in uw zaak, met een offerte per werkzaamheid.",
        },
        {
          title: "3. Na sluiting of vroeg in de ochtend",
          body: "Een vast team werkt buiten uw openingstijden, zodat uw keukenbrigade en bediening fris kunnen beginnen.",
        },
        {
          title: "4. Aftekenen en evalueren",
          body: "Waar gewenst werken we met aftekenlijsten voor uw keukendossier, en we lopen het plan regelmatig met u door.",
        },
      ],
    },
  ],
  extraFaqs: (city) => [
    {
      question: `Wat kost horeca schoonmaak in ${city}?`,
      answer:
        "Dat hangt af van de grootte van keuken en restaurant, het aantal toiletten, hoe vaak er wordt schoongemaakt en of er periodieke dieptereiniging bij komt. Na een kennismaking in uw zaak ontvangt u een offerte per werkzaamheid; de rekentool geeft vooraf een eerste indicatie.",
    },
    {
      question: "Kunnen jullie na sluitingstijd schoonmaken?",
      answer: "Ja. We plannen het team na sluitingstijd of vroeg in de ochtend, met vaste afspraken over sleutels en alarm.",
    },
  ],
});

export { generateStaticParams, generateMetadata };
export default Component;
