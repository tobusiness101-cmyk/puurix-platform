import { createRegioPage } from "@/lib/createRegioPage";
import { getProject } from "@/lib/projecten";

// URL blijft /short-stay/{plaats}; op de pagina heet de dienst "Hotelschoonmaak",
// want daar zoeken hotels en vakantieparken op (niet op "short-stay").
const bosgoed = getProject("groepshotel-het-bosgoed-lunteren");

const { generateStaticParams, generateMetadata, Component } = createRegioPage({
  serviceName: "Hotelschoonmaak",
  basePath: "short-stay",
  hospitality: true,
  description: (city) =>
    `Hotelschoonmaak en housekeeping in ${city} voor hotels, B&B's, groepsaccommodaties en vakantieparken. Vast team, planning rond aankomst en vertrek.`,
  cardSections: (city) => [
    {
      eyebrow: "Uit de praktijk",
      heading: "Housekeeping voor een groepsaccommodatie op de Veluwe",
      intro: bosgoed?.review
        ? `“${bosgoed.review.tekst}” — ${bosgoed.review.naam}, ${bosgoed.review.rol}`
        : undefined,
      cards: [
        {
          title: "Allegoeds groepshotel Het Bosgoed, Lunteren",
          body: "Kamers en slaapzalen, sanitair en douches, gemeenschappelijke ruimtes en entree, gepland rond aankomst en vertrek van groepen.",
          href: "/projecten/groepshotel-het-bosgoed-lunteren",
        },
        {
          title: `Dezelfde aanpak in ${city}`,
          body: `Voor hotels, B&B's en vakantieparken in ${city} werken we met dezelfde checklist per wissel en een vast team dat uw locatie kent.`,
          href: "#contact",
        },
      ],
    },
  ],
  extraFaqs: (city) => [
    {
      question: `Wat kost hotelschoonmaak of housekeeping in ${city}?`,
      answer:
        "Dat hangt af van het aantal kamers, hoe vaak er gewisseld wordt, de algemene ruimtes en of bedden en linnen worden meegenomen. Na een kennismaking op locatie ontvangt u een offerte op maat; de rekentool geeft vooraf een eerste indicatie.",
    },
  ],
});

export { generateStaticParams, generateMetadata };
export default Component;
