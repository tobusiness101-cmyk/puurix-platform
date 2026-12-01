import Link from "next/link";
import { ArrowRight, CheckCircle2, CalendarClock, AppWindow, Layers } from "lucide-react";
import { Footer } from "@/components/Footer";
import { StickyContact } from "@/components/StickyContact";
import { QuoteCalculator } from "@/components/QuoteCalculator";
import { constructMetadata } from "@/lib/seo";
import { company } from "@/lib/company";

export const metadata = constructMetadata({
  title: "Glazenwassen en glasbewassing voor bedrijven",
  description:
    "Glazenwassen voor kantoren, winkels en bedrijfspanden in Barneveld, Amersfoort, Ede en omgeving. Vaste glazenwasser, vaste frequentie en offerte op maat.",
  path: "/glazenwassen",
});


const faqs = [
  {
    question: "Wat kost een glazenwasser voor een bedrijfspand?",
    answer:
      "Dat hangt af van het aantal ramen en de oppervlakte glas, de hoogte en bereikbaarheid, of we binnen én buiten wassen en hoe vaak. Na een kennismaking op locatie ontvangt u een offerte met de prijs per beurt.",
  },
  {
    question: "Hoe vaak moeten de ramen van een bedrijfspand gewassen worden?",
    answer:
      "Veel kantoren kiezen voor eens per maand of eens per kwartaal. Winkels en entrees met veel bezoekers vaak vaker. We adviseren een frequentie die past bij de ligging en het gebruik van uw pand.",
  },
  {
    question: "Tot welke hoogte wassen jullie ramen?",
    answer:
      "We wassen vooral ramen van laagbouw: winkels, kantoren en bedrijfspanden tot ongeveer twee verdiepingen. Is uw pand hoger of slecht bereikbaar? Dan bekijken we bij de kennismaking wat mogelijk is.",
  },
  {
    question: "Wassen jullie ook de binnenkant van de ramen?",
    answer:
      "Ja. We wassen ramen aan de buitenkant en, als u dat wilt, ook aan de binnenkant, net als glazen deuren en tussenwanden.",
  },
  {
    question: "Kan glazenwassen samen met de kantoorschoonmaak?",
    answer:
      "Ja. Dan plannen we beide in één schema en heeft u één aanspreekpunt voor de schoonmaak van uw pand.",
  },
];

export default function GlazenwassenPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: "Glazenwassen voor bedrijven",
        serviceType: "Glazenwassen",
        url: "https://puurix.nl/glazenwassen",
        description:
          "Glazenwassen en glasbewassing voor kantoren, winkels en bedrijfspanden, binnen en buiten, op een vaste frequentie.",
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
              <AppWindow className="h-3.5 w-3.5" /> Glasbewassing
            </span>
            <h1 className="mb-6 text-4xl font-medium leading-tight tracking-tight md:text-5xl lg:text-6xl">
              Glazenwassen <span className="text-[#E6D3AC]">voor bedrijven.</span>
            </h1>
            <p className="mb-10 max-w-2xl text-lg leading-relaxed text-white/85 md:text-xl">
              Schone ramen zijn het eerste wat klanten en bezoekers van uw pand zien. Puurix verzorgt de glasbewassing
              van kantoren, winkels en bedrijfspanden, buiten en desgewenst binnen, op een vaste frequentie.
            </p>
            <div className="flex flex-col gap-4 sm:flex-row">
              <Link
                href="#contact"
                className="flex items-center justify-center gap-2 bg-[#F5F3EE] px-8 py-4 font-bold text-accent transition-colors hover:bg-[#E6D3AC]"
              >
                Offerte voor glazenwassen <ArrowRight size={20} />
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

      {/* WAT WE WASSEN */}
      <section className="bg-white py-24">
        <div className="container mx-auto max-w-7xl px-6">
          <div className="flex flex-col items-start gap-16 lg:flex-row">
            <div className="lg:w-1/2">
              <h2 className="mb-6 text-3xl font-medium text-primary sm:text-4xl">Wat uw glazenwasser schoonmaakt</h2>
              <p className="mb-8 text-lg leading-relaxed text-stone-600">
                We spreken vooraf af welk glas we wassen en hoe vaak. Zo weet u precies wat u krijgt, elke keer weer.
              </p>
              <ul className="space-y-4">
                {[
                  "Ramen aan de buitenkant en, als u dat wilt, aan de binnenkant",
                  "Glazen entrees, puien en schuifdeuren",
                  "Etalageruiten van winkels en showrooms",
                  "Glazen deuren en tussenwanden binnen",
                  "Kozijnen en vensterbanken op verzoek",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckCircle2 className="mt-1 shrink-0 text-accent" size={20} />
                    <span className="font-medium text-stone-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="grid gap-6 lg:w-1/2">
              {[
                {
                  icon: CalendarClock,
                  title: "Vaste frequentie",
                  body: "Maandelijks, per kwartaal of in een ander ritme dat bij uw pand past. Zonder dat u er zelf aan hoeft te denken.",
                },
                {
                  icon: Layers,
                  title: "Samen met de schoonmaak",
                  body: "Combineer glazenwassen met kantoorschoonmaak of gevelreiniging: één planning en één aanspreekpunt.",
                },
              ].map(({ icon: Icon, title, body }) => (
                <div key={title} className="border border-[#DDD9CC] bg-[#F5F3EE] p-8">
                  <div className="mb-5 flex h-12 w-12 items-center justify-center border border-[#DDD9CC] bg-white">
                    <Icon className="h-6 w-6 text-accent" />
                  </div>
                  <h3 className="mb-3 text-xl font-semibold text-primary">{title}</h3>
                  <p className="text-sm leading-relaxed text-stone-600">{body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* KOSTEN */}
      <section className="border-t border-[#DDD9CC] py-20">
        <div className="container mx-auto max-w-4xl px-6">
          <h2 className="mb-6 text-3xl font-medium text-primary sm:text-4xl">Wat kost glazenwassen?</h2>
          <p className="text-lg leading-relaxed text-stone-600">
            De prijs hangt af van het aantal ramen en de oppervlakte glas, de hoogte en bereikbaarheid, of we alleen
            buiten of ook binnen wassen, en hoe vaak. Na een kennismaking op locatie ontvangt u een offerte met de prijs
            per beurt. Laat u ook de kantoren schoonmaken, dan nemen we het glazenwassen mee in hetzelfde schema.
          </p>
        </div>
      </section>

      {/* REGIO */}
      <section className="border-t border-[#DDD9CC] bg-white py-20">
        <div className="container mx-auto max-w-4xl px-6">
          <h2 className="mb-6 text-3xl font-medium text-primary sm:text-4xl">Glazenwasser in Barneveld en omgeving</h2>
          <p className="text-lg leading-relaxed text-stone-600">
            Puurix is gevestigd in Barneveld. We wassen ramen voor bedrijven in onder meer Amersfoort, Ede, Veenendaal,
            Nijkerk, Putten, Ermelo, Soest, Leusden, Wageningen en Lunteren. Twijfelt u of uw pand in ons werkgebied
            ligt? Bekijk het <Link href="/werkgebied" className="font-semibold text-accent underline">werkgebied</Link> of
            bel ons even.
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="border-t border-[#DDD9CC] py-16 sm:py-20">
        <div className="container mx-auto max-w-4xl px-6">
          <h2 className="text-3xl font-medium text-ink sm:text-4xl">Veelgestelde vragen over glazenwassen</h2>
          <div className="mt-8 space-y-4">
            {faqs.map((faq) => (
              <div key={faq.question} className="border border-[#DDD9CC] bg-white p-6">
                <h3 className="text-lg font-semibold text-ink">{faq.question}</h3>
                <p className="mt-2 text-sm leading-6 text-stone-600">{faq.answer}</p>
              </div>
            ))}
          </div>
          <p className="mt-8 text-sm text-stone-600">
            Ook interessant:{" "}
            <Link href="/gevelreiniging" className="font-semibold text-accent underline">gevelreiniging</Link> en{" "}
            <Link href="/kantoorschoonmaak" className="font-semibold text-accent underline">kantoorschoonmaak</Link>.
          </p>
        </div>
      </section>

      <QuoteCalculator defaultType="Glazenwassen" />
      <Footer />
      <StickyContact />
    </div>
  );
}
