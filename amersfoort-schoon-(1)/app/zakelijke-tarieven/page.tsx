import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { Footer } from "@/components/Footer";
import { Rekentool } from "@/components/Rekentool";
import { QuoteCalculator } from "@/components/QuoteCalculator";
import { StickyContact } from "@/components/StickyContact";
import { FaqSection, type FaqItem } from "@/components/FaqSection";
import { constructMetadata } from "@/lib/seo";

export const metadata = constructMetadata({
  title: "Kosten zakelijke schoonmaak: bereken uw tarief",
  description:
    "Bereken direct een indicatie van de kosten van kantoorschoonmaak of de schoonmaak van uw praktijk of short-stay. Daarna ontvangt u een offerte op maat.",
  path: "/zakelijke-tarieven",
});

const faqs: FaqItem[] = [
  {
    question: "Is de indicatie hetzelfde als de offerte?",
    answer:
      "Nee. De rekentool geeft een eerste indicatie op basis van uw invoer. Na een kennismaking op locatie ontvangt u een offerte met de prijs per werkzaamheid; die is leidend.",
  },
  {
    question: "Zijn de bedragen inclusief of exclusief btw?",
    answer: "De indicatie in de rekentool is exclusief btw.",
  },
  {
    question: "Wat kost glazenwassen of gevelreiniging?",
    answer:
      "Die prijzen hangen sterk af van het pand: het aantal ramen, de hoogte, het materiaal van de gevel en de bereikbaarheid. Daarom maken we daarvoor een offerte na een inspectie op locatie.",
  },
  {
    question: "Hoe houd ik de kosten van kantoorschoonmaak laag?",
    answer:
      "Door de frequentie af te stemmen op het gebruik van elke ruimte. Sanitair en pantry hebben vaak een hogere frequentie nodig dan bijvoorbeeld een archief of vergaderruimte. In de offerte denken we daarover mee.",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://puurix.nl/" },
        { "@type": "ListItem", position: 2, name: "Tarieven", item: "https://puurix.nl/zakelijke-tarieven" },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: { "@type": "Answer", text: faq.answer },
      })),
    },
  ],
};

export default function ZakelijkeTarievenPage() {
  return (
    <>
    <main className="min-h-screen bg-stone-50">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />

      {/* HERO */}
      <section className="relative bg-primary pb-8 pt-32 text-white lg:pb-12 lg:pt-40">
        <div className="container mx-auto flex max-w-4xl flex-col items-center px-6 text-center">
          <nav aria-label="Kruimelpad" className="mb-8 text-xs text-white/60">
            <ol className="flex flex-wrap items-center justify-center gap-1.5">
              <li>
                <Link href="/" className="transition-colors hover:text-white">Home</Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-white/85">Tarieven</li>
            </ol>
          </nav>

          <span className="mb-6 inline-block rounded-full border border-accent/30 bg-accent/20 px-3 py-1 text-sm font-bold uppercase tracking-wider text-accent">
            Zakelijke schoonmaak
          </span>
          <h1 className="mb-6 text-4xl font-bold leading-tight tracking-tight md:text-5xl">
            Bereken direct uw <span className="text-accent">zakelijke tarief</span>
          </h1>
          <p className="mx-auto max-w-2xl text-lg leading-relaxed text-white/80">
            Vul het type ruimte, de oppervlakte en de frequentie in en zie direct een indicatie van de kosten. Na een
            kennismaking op locatie ontvangt u een offerte op maat.
          </p>
        </div>
      </section>

      <Rekentool contactHref="#contact" />

      {/* WAAR HANGT DE PRIJS VAN AF */}
      <section className="border-t border-[#DDD9CC] bg-white py-20">
        <div className="container mx-auto max-w-4xl px-6">
          <h2 className="mb-6 text-3xl font-medium text-primary sm:text-4xl">Waar hangen de kosten van schoonmaak van af?</h2>
          <ul className="space-y-3">
            {[
              "De oppervlakte en het aantal ruimtes",
              "Het soort ruimte: kantoor, praktijk, short-stay of oplevering",
              "De frequentie: dagelijks, wekelijks of periodiek",
              "Het gebruik: aantal medewerkers of gasten, sanitair en pantry",
              "Extra werkzaamheden, zoals glazenwassen of periodieke dieptereiniging",
            ].map((item) => (
              <li key={item} className="flex items-start gap-3">
                <CheckCircle2 className="mt-1 shrink-0 text-accent" size={20} />
                <span className="font-medium text-stone-700">{item}</span>
              </li>
            ))}
          </ul>
          <p className="mt-8 text-stone-600">
            Meer over de dienst zelf leest u op de pagina over{" "}
            <Link href="/kantoorschoonmaak" className="font-semibold text-accent underline">kantoorschoonmaak</Link>. Voor{" "}
            <Link href="/glazenwassen" className="font-semibold text-accent underline">glazenwassen</Link> en{" "}
            <Link href="/gevelreiniging" className="font-semibold text-accent underline">gevelreiniging</Link> maken we een
            offerte na een inspectie op locatie.
          </p>
        </div>
      </section>

      <FaqSection heading="Vragen over tarieven" faqs={faqs} />
      <QuoteCalculator />
    </main>
    <Footer />
    <StickyContact />
    </>
  );
}
