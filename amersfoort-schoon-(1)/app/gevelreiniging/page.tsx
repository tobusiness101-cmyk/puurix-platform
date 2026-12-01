import Link from "next/link";
import { ArrowRight, CheckCircle2, Search, ClipboardList, Building } from "lucide-react";
import { Footer } from "@/components/Footer";
import { StickyContact } from "@/components/StickyContact";
import { QuoteCalculator } from "@/components/QuoteCalculator";
import { constructMetadata } from "@/lib/seo";
import { company } from "@/lib/company";

export const metadata = constructMetadata({
  title: "Gevelreiniging voor bedrijfspanden",
  description:
    "Gevelreiniging voor bedrijfspanden in Barneveld, Amersfoort, Ede en omgeving. Inspectie op locatie, een aanpak die past bij uw gevel en offerte op maat.",
  path: "/gevelreiniging",
});

const faqs = [
  {
    question: "Wat kost gevelreiniging?",
    answer:
      "Dat hangt af van de oppervlakte, het materiaal, hoe vuil de gevel is en hoe goed hij bereikbaar is. Een prijs per m² zonder inspectie zegt daarom weinig. Na een inspectie op locatie ontvangt u een offerte op maat.",
  },
  {
    question: "Hoe vaak moet een gevel gereinigd worden?",
    answer:
      "Dat verschilt per pand. Gevels op het noorden of onder bomen worden sneller groen dan gevels in de zon. Bij de inspectie adviseren we wanneer reinigen zinvol is.",
  },
  {
    question: "Tot welke hoogte reinigen jullie gevels?",
    answer:
      "We reinigen vooral gevels van laagbouw: winkels, kantoren en bedrijfspanden tot ongeveer twee verdiepingen. Bij een hoger pand bekijken we tijdens de inspectie wat mogelijk is.",
  },
  {
    question: "Kan gevelreiniging samen met glazenwassen?",
    answer:
      "Ja. We stemmen beide werkzaamheden op elkaar af, zodat de ramen na de gevelreiniging direct weer schoon zijn.",
  },
  {
    question: "In welke regio reinigen jullie gevels?",
    answer:
      "Vanuit Barneveld werken we in onder meer Amersfoort, Ede, Veenendaal, Nijkerk, Putten, Ermelo, Wageningen en de plaatsen daartussen.",
  },
];

export default function GevelreinigingPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: "Gevelreiniging voor bedrijfspanden",
        serviceType: "Gevelreiniging",
        url: "https://puurix.nl/gevelreiniging",
        description:
          "Gevelreiniging voor kantoren, winkels en bedrijfspanden, na een inspectie op locatie en met een aanpak die past bij het materiaal van de gevel.",
        provider: {
          "@type": "ProfessionalService",
          "@id": "https://puurix.nl/#business",
          name: company.name,
          telephone: company.telephone,
          url: company.url,
        },
        areaServed: {
          "@type": "GeoCircle",
          geoMidpoint: { "@type": "GeoCoordinates", latitude: 52.1403, longitude: 5.5847 },
          geoRadius: 25000,
        },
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

  return (
    <div className="min-h-screen bg-[#F5F3EE]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />

      {/* HERO */}
      <section className="relative overflow-hidden bg-[#0B2E27] pb-20 pt-36 text-white lg:pb-28 lg:pt-44">
        <div className="container relative z-10 mx-auto max-w-7xl px-6">
          <div className="max-w-3xl">
            <span className="mb-6 inline-flex items-center gap-2 border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#E6D3AC]">
              <Building className="h-3.5 w-3.5" /> Gevelreiniging
            </span>
            <h1 className="mb-6 text-4xl font-medium leading-tight tracking-tight md:text-5xl lg:text-6xl">
              Gevelreiniging <span className="text-[#E6D3AC]">voor bedrijfspanden.</span>
            </h1>
            <p className="mb-10 max-w-2xl text-lg leading-relaxed text-white/85 md:text-xl">
              Groene aanslag, vuil en uitslag maken een pand snel onverzorgd. Puurix reinigt de gevels van kantoren,
              winkels en bedrijfspanden. We bekijken eerst uw gevel op locatie en stemmen de aanpak af op het materiaal.
            </p>
            <div className="flex flex-col gap-4 sm:flex-row">
              <Link
                href="#contact"
                className="flex items-center justify-center gap-2 bg-[#F5F3EE] px-8 py-4 font-bold text-accent transition-colors hover:bg-[#E6D3AC]"
              >
                Inspectie aanvragen <ArrowRight size={20} />
              </Link>
              <a
                href={`tel:${company.telephone}`}
                className="flex items-center justify-center border border-white/50 px-8 py-4 font-semibold text-white transition-colors hover:bg-white/10"
              >
                Bel 06 24 47 31 02
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* WERKWIJZE */}
      <section className="bg-white py-24">
        <div className="container mx-auto max-w-7xl px-6">
          <div className="mx-auto mb-14 max-w-3xl text-center">
            <h2 className="mb-6 text-3xl font-medium text-primary sm:text-4xl">Zo reinigen we uw gevel</h2>
            <p className="text-lg leading-relaxed text-stone-600">
              Elke gevel is anders. Daarom beginnen we altijd met een inspectie op locatie, en niet met een prijs per m².
            </p>
          </div>
          <div className="grid gap-8 md:grid-cols-3">
            {[
              {
                icon: Search,
                title: "1. Inspectie op locatie",
                body: "We bekijken het materiaal, de vervuiling, de hoogte en de bereikbaarheid van uw gevel.",
              },
              {
                icon: ClipboardList,
                title: "2. Plan en offerte",
                body: "U ontvangt een offerte met de aanpak, de planning en de prijs. Zo weet u vooraf waar u aan toe bent.",
              },
              {
                icon: CheckCircle2,
                title: "3. Uitvoering",
                body: "We werken op het afgesproken moment en houden rekening met uw medewerkers, bezoekers en de omgeving.",
              },
            ].map(({ icon: Icon, title, body }) => (
              <div key={title} className="border border-[#DDD9CC] bg-[#F5F3EE] p-8">
                <div className="mb-6 flex h-14 w-14 items-center justify-center border border-[#DDD9CC] bg-white">
                  <Icon className="h-7 w-7 text-accent" />
                </div>
                <h3 className="mb-4 text-xl font-semibold text-primary">{title}</h3>
                <p className="text-sm leading-relaxed text-stone-600">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* KOSTEN */}
      <section className="border-t border-[#DDD9CC] py-20">
        <div className="container mx-auto max-w-4xl px-6">
          <h2 className="mb-6 text-3xl font-medium text-primary sm:text-4xl">Wat kost gevelreiniging?</h2>
          <p className="mb-6 text-lg leading-relaxed text-stone-600">De prijs van gevelreiniging hangt vooral af van:</p>
          <ul className="space-y-3">
            {[
              "de oppervlakte van de gevel in m²",
              "het materiaal, zoals metselwerk, beton of gevelbeplating",
              "hoe vuil de gevel is: groene aanslag, roet of uitslag",
              "de hoogte en bereikbaarheid van het pand",
            ].map((item) => (
              <li key={item} className="flex items-start gap-3">
                <CheckCircle2 className="mt-1 shrink-0 text-accent" size={20} />
                <span className="font-medium text-stone-700">{item}</span>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-lg leading-relaxed text-stone-600">
            Na de inspectie ontvangt u een offerte op maat. Wilt u ook de ramen laten wassen, dan nemen we dat mee.
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="border-t border-[#DDD9CC] bg-white py-16 sm:py-20">
        <div className="container mx-auto max-w-4xl px-6">
          <h2 className="text-3xl font-medium text-ink sm:text-4xl">Veelgestelde vragen over gevelreiniging</h2>
          <div className="mt-8 space-y-4">
            {faqs.map((faq) => (
              <div key={faq.question} className="border border-[#DDD9CC] bg-[#F5F3EE] p-6">
                <h3 className="text-lg font-semibold text-ink">{faq.question}</h3>
                <p className="mt-2 text-sm leading-6 text-stone-600">{faq.answer}</p>
              </div>
            ))}
          </div>
          <p className="mt-8 text-sm text-stone-600">
            Ook interessant:{" "}
            <Link href="/glazenwassen" className="font-semibold text-accent underline">glazenwassen</Link> en{" "}
            <Link href="/werkgebied" className="font-semibold text-accent underline">ons werkgebied</Link>.
          </p>
        </div>
      </section>

      <QuoteCalculator defaultType="Gevelreiniging" />
      <Footer />
      <StickyContact />
    </div>
  );
}
