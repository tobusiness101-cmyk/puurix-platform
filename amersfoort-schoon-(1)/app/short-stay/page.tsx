import { Footer } from "@/components/Footer";
import { StickyContact } from "@/components/StickyContact";
import { Testimonials } from "@/components/Testimonials";
import { Star, Clock, Sparkles, CheckCircle2, ArrowRight } from "lucide-react";
import Link from "next/link";
import { constructMetadata } from "@/lib/seo";
import { formatCityName, getClusterCities, hasServicePages } from "@/lib/regios";
import { QuoteCalculator } from "@/components/QuoteCalculator";
import { FaqSection, type FaqItem } from "@/components/FaqSection";
import { company } from "@/lib/company";

export const metadata = constructMetadata({
  title: "Hotelschoonmaak & wisselschoonmaak vakantieparken",
  description:
    "Schoonmaak en wisselschoonmaak voor hotels, B&B's en vakantieparken. Vaste teams, afgestemd op uw wisseldagen. Vraag een offerte aan.",
  path: "/short-stay",
});

const faqs: FaqItem[] = [
  {
    question: "Kunnen jullie de schoonmaak rond onze wisseldagen plannen?",
    answer:
      "Ja. We plannen op basis van uw aankomst- en vertreklijst, bijvoorbeeld op maandag en vrijdag bij vakantieparken of tussen check-out en check-in bij hotels.",
  },
  {
    question: "Wat kost hotelschoonmaak of wisselschoonmaak?",
    answer:
      "Dat hangt af van het aantal kamers of verblijven, het type (hotelkamer, bungalow of groepsaccommodatie), de werkzaamheden per wissel en de frequentie. Na een kennismaking ontvangt u een offerte op maat.",
  },
  {
    question: "Werken jullie ook voor groepsaccommodaties?",
    answer:
      "Ja. We verzorgen onder meer de schoonmaak van groepsaccommodaties, zoals Allegoeds groepshotel Het Bosgoed in Lunteren.",
  },
  {
    question: "In welke regio werken jullie voor hotels en vakantieparken?",
    answer:
      "Vanuit Barneveld op de Veluwe-rand en in de Gelderse Vallei: onder meer in Voorthuizen, Garderen, Lunteren, Putten, Ermelo, Ede en Amersfoort.",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      name: "Hotelschoonmaak en wisselschoonmaak",
      serviceType: "Hotelschoonmaak",
      url: "https://puurix.nl/short-stay",
      description:
        "Schoonmaak en wisselschoonmaak voor hotels, B&B's, vakantieparken en groepsaccommodaties, gepland rond aankomst en vertrek.",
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
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://puurix.nl/" },
        { "@type": "ListItem", position: 2, name: "Hotels en vakantieparken", item: "https://puurix.nl/short-stay" },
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

export default function ShortStaySchoonmaakPage() {
  // Alleen het kerngebied rond Barneveld; alle plaatsen staan op /werkgebied.
  const regioSlugs = getClusterCities("Amersfoort, Barneveld & Gelderse Vallei").filter(hasServicePages);

  return (
    <div className="min-h-screen bg-[#F5F3EE]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      {/* HERO SECTION */}
      <section className="relative pt-36 pb-20 lg:pt-44 lg:pb-28 overflow-hidden bg-[#0B2E27] text-white">
        <div className="container mx-auto px-6 max-w-7xl relative z-10">
          <div className="max-w-3xl">
            <nav aria-label="Kruimelpad" className="mb-6 text-xs text-white/60">
              <ol className="flex flex-wrap items-center gap-1.5">
                <li>
                  <Link href="/" className="transition-colors hover:text-white">Home</Link>
                </li>
                <li aria-hidden="true">/</li>
                <li aria-current="page" className="text-white/85">Hotels en vakantieparken</li>
              </ol>
            </nav>
            <span className="inline-flex items-center gap-2 py-1.5 px-4 bg-white/10 text-[#E6D3AC] text-xs font-bold tracking-wider uppercase mb-6 border border-white/20">
              <Star className="h-3.5 w-3.5" /> Hotels, Vakantieparken &amp; Short-stay
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-medium tracking-tight mb-6 leading-tight">
              Hotelschoonmaak en wisselschoonmaak <span className="text-[#E6D3AC]">voor hotels en vakantieparken.</span>
            </h1>
            <p className="text-lg md:text-xl text-white/85 mb-10 leading-relaxed max-w-2xl">
              Besteed de schoonmaak van uw hotel, B&amp;B, vakantiepark of groepsaccommodatie uit aan een vast team. Puurix verzorgt housekeeping, wisselschoonmaak en het onderhoud van algemene ruimtes en lobby&apos;s.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/zakelijke-tarieven"
                data-track="shortstay_hero_rekentool"
                className="bg-[#F5F3EE] text-accent font-bold py-4 px-8 hover:bg-[#E6D3AC] transition-colors flex items-center justify-center gap-2"
              >
                Bereken een indicatie <ArrowRight size={20} />
              </Link>
              <Link
                href="#contact"
                data-track="shortstay_hero_offerte"
                className="border border-white/50 text-white font-semibold py-4 px-8 hover:bg-white/10 transition-colors flex items-center justify-center"
              >
                Samenwerking bespreken
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* WAAROM PUURIX VOOR HOTELS & RECREATIE */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl font-medium text-primary sm:text-4xl mb-6">
              Hotelschoonmaak en wisselschoonmaak uitbesteden
            </h2>
            <p className="text-lg text-stone-600 leading-relaxed">
              Of u nu een hotel runt, een vakantiepark of groepsaccommodatie beheert, of zakelijke short-stay appartementen verhuurt: elke nieuwe gast verwacht een frisse, tot in de puntjes verzorgde ruimte.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-[#F5F3EE] p-8 border border-[#DDD9CC]">
              <div className="bg-white w-14 h-14 border border-[#DDD9CC] flex items-center justify-center mb-6">
                <Star className="text-accent h-7 w-7" />
              </div>
              <h3 className="text-xl font-semibold text-primary mb-4">Vaste checklist per kamer of bungalow</h3>
              <p className="text-stone-600 leading-relaxed text-sm">
                Gasten letten bij hun beoordeling vaak op netheid. Daarom werken onze teams met een vaste checklist per kamer of bungalow, zodat elke eenheid op dezelfde manier wordt opgeleverd.
              </p>
            </div>

            <div id="vakantieparken" className="scroll-mt-28 bg-[#F5F3EE] p-8 border border-[#DDD9CC]">
              <div className="bg-white w-14 h-14 border border-[#DDD9CC] flex items-center justify-center mb-6">
                <Clock className="text-accent h-7 w-7" />
              </div>
              <h3 className="text-xl font-semibold text-primary mb-4">Vakantieparken: planning rond wisseldagen</h3>
              <p className="text-stone-600 leading-relaxed text-sm">
                Op wisseldagen (zoals maandag en vrijdag op vakantieparken of dagelijkse hotelwissels tussen 11:00 en 15:00 uur) schalen wij gericht op zodat elke eenheid stipt op tijd gereed is.
              </p>
            </div>

            <div id="hotels" className="scroll-mt-28 bg-[#F5F3EE] p-8 border border-[#DDD9CC]">
              <div className="bg-white w-14 h-14 border border-[#DDD9CC] flex items-center justify-center mb-6">
                <Sparkles className="text-accent h-7 w-7" />
              </div>
              <h3 className="text-xl font-semibold text-primary mb-4">Hotels en B&amp;B&apos;s: kamers en algemene ruimtes</h3>
              <p className="text-stone-600 leading-relaxed text-sm">
                Naast gastenkamers en vakantiewoningen verzorgen wij ook de dagelijkse reiniging van recepties, ontbijtzalen, vergaderruimtes en centrale sanitaire voorzieningen.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* WAT WIJ DOEN SECTION */}
      <section className="py-24 bg-[#F5F3EE] border-t border-[#DDD9CC]">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="flex flex-col lg:flex-row gap-16 items-center">
            <div className="lg:w-1/2">
              <h2 className="text-3xl font-medium text-primary sm:text-4xl mb-6">
                Housekeeping en wisselschoonmaak voor beheerders
              </h2>
              <p className="text-lg text-stone-600 mb-8 leading-relaxed">
                Wij werken voor hotels, boutique B&amp;B&apos;s, recreatieparken, groepsaccommodaties en zakelijke short-stay portefeuilles. We plannen de werkzaamheden op basis van uw aankomst- en vertreklijst en stemmen af met uw receptie.
              </p>

              <ul className="space-y-4">
                {[
                  "Grondige reiniging en desinfectie van badkamers, sanitair, keukens en leefruimtes",
                  "Linnenwissel en het strak opmaken van bedden volgens uw huisstandaard",
                  "Onderhoud van algemene hotelruimtes: lobby, gangen, trappenhuizen en ontbijtruimte",
                  "Aanvullen van gastenartikelen (zeep, koffie/thee, papierwaren) volgens afspraak",
                  "Directe terugkoppeling bij geconstateerde schade of technische mankementen",
                  "Flexibele capaciteit tijdens piekperiodes, weekenden en vakantieseizoenen",
                ].map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <CheckCircle2 className="text-accent shrink-0 mt-1" size={20} />
                    <span className="text-stone-700 font-medium">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:w-1/2 bg-white p-8 md:p-12 border border-[#DDD9CC]">
              <h3 className="text-2xl font-semibold text-primary mb-4">Bereken uw zakelijke tarief</h3>
              <p className="text-stone-600 mb-8 leading-relaxed">
                Benieuwd naar de mogelijkheden voor structurele housekeeping, periodieke dieptereiniging van hotelkamers of wisselschoonmaak? Bereken direct een indicatie of plan een kennismaking op locatie.
              </p>
              <Link
                href="/zakelijke-tarieven"
                data-track="shortstay_rekentool"
                className="w-full block text-center bg-accent text-white font-bold py-4 hover:bg-accent-hover transition-colors"
              >
                Start de Rekentool
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* REGIO: VELUWE-RAND EN GELDERSE VALLEI */}
      <section className="py-20 bg-white border-t border-[#DDD9CC]">
        <div className="container mx-auto px-6 max-w-7xl">
          <h2 className="text-3xl font-medium text-primary mb-3">
            Hotels en vakantieparken op de Veluwe-rand en in de Gelderse Vallei
          </h2>
          <p className="text-stone-600 mb-8 max-w-3xl">
            Puurix is gevestigd in Barneveld, midden tussen de vakantieparken en groepsaccommodaties rond Voorthuizen,
            Garderen, Lunteren, Putten en Ermelo. Kies uw plaats voor meer informatie, of bekijk het hele{" "}
            <Link href="/werkgebied" className="font-semibold text-accent underline">werkgebied</Link>.
          </p>
          <div className="flex flex-wrap gap-2.5">
            {regioSlugs.map((slug) => (
              <Link
                key={slug}
                href={`/short-stay/${slug}`}
                className="border border-[#DDD9CC] bg-[#F5F3EE] px-4 py-2 text-xs sm:text-sm font-semibold text-ink hover:border-accent hover:text-accent transition-colors"
              >
                {formatCityName(slug)}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <FaqSection heading="Veelgestelde vragen over hotel- en wisselschoonmaak" faqs={faqs} />
      <Testimonials />
      <QuoteCalculator />
      <Footer />
      <StickyContact />
    </div>
  );
}