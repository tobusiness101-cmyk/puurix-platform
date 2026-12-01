import { Hero } from "@/components/Hero";
import { Services } from "@/components/Services";
import { HowItWorks } from "@/components/HowItWorks";
import { Quality } from "@/components/Quality";
import { QuoteCalculator } from "@/components/QuoteCalculator";
import { Footer } from "@/components/Footer";
import { StickyContact } from "@/components/StickyContact";
import { Testimonials } from "@/components/Testimonials";
import { FaqSection, type FaqItem } from "@/components/FaqSection";

import { features } from "@/lib/features";
import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  title: { absolute: "Zakelijk schoonmaakbedrijf Barneveld | Puurix" },
  description:
    "Zakelijke schoonmaak voor kantoren, hotels, vakantieparken, horeca en scholen in Barneveld, Amersfoort, Ede en omgeving. Vast team en offerte op maat.",
};

const homeFaqs: FaqItem[] = [
  {
    question: "Voor welke bedrijven werkt Puurix?",
    answer:
      "Voor kantoren en bedrijfspanden, hotels en B&B's, vakantieparken, horeca, scholen en zorg- en praktijkruimtes. Daarnaast verzorgen we glazenwassen en gevelreiniging.",
  },
  {
    question: "In welke regio werkt Puurix?",
    answer:
      "Puurix is gevestigd in Barneveld. We werken in Barneveld, Amersfoort, Ede, Veenendaal, Nijkerk, Putten, Ermelo, Wageningen, Lunteren en de plaatsen tot ongeveer 25 km daaromheen.",
  },
  {
    question: "Hoe verloopt een eerste afspraak?",
    answer:
      "We beginnen met een kennismaking op locatie. Daarna ontvangt u een schoonmaakplan met de werkzaamheden, de frequentie en de prijs.",
  },
  {
    question: "Hoe wordt de prijs bepaald?",
    answer:
      "Op basis van de oppervlakte, het soort ruimte, de frequentie en de werkzaamheden. De rekentool geeft een eerste indicatie; de offerte na de kennismaking is leidend.",
  },
  {
    question: "Wat gebeurt er als mijn vaste schoonmaker ziek is?",
    answer:
      "Dan vangen we dat op binnen ons team, met zoveel mogelijk bekende gezichten. De schoonmaak gaat gewoon door.",
  },
  {
    question: "Kunnen jullie buiten kantooruren schoonmaken?",
    answer: "Ja. We stemmen het tijdstip af op de openingstijden van uw bedrijf, bijvoorbeeld vóór of na kantoortijd.",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: homeFaqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: { "@type": "Answer", text: faq.answer },
  })),
};

export default function Home() {
  return (
    <main className="relative w-full overflow-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c") }}
      />
      {features.hero && <Hero />}
      {features.services && (
        <Services intro="Van kantoorschoonmaak tot glazenwassen en gevelreiniging: Puurix verzorgt de schoonmaak van bedrijfspanden in Barneveld, Amersfoort, Ede en omgeving." />
      )}
      <HowItWorks />
      <Quality />
      <Testimonials />
      <FaqSection heading="Vragen over zakelijke schoonmaak" faqs={homeFaqs} />
      {features.quoteCalculator && <QuoteCalculator />}
      {features.footer && <Footer />}
      {features.stickyContact && <StickyContact />}
    </main>
  );
}
