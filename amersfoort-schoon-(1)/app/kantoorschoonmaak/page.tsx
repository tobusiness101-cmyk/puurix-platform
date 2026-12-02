import { Footer } from "@/components/Footer";
import { StickyContact } from "@/components/StickyContact";
import { Testimonials } from "@/components/Testimonials";
import { Clock, ClipboardList, Users, CheckCircle2, ArrowRight, Briefcase } from "lucide-react";
import Link from "next/link";
import { constructMetadata } from "@/lib/seo";
import { formatCityName, getClusterCities, hasServicePage } from "@/lib/regios";
import { QuoteCalculator } from "@/components/QuoteCalculator";
import { FaqSection, type FaqItem } from "@/components/FaqSection";
import { company } from "@/lib/company";

export const metadata = constructMetadata({
  title: "Kantoorschoonmaak door een vast team",
  description:
    "Kantoorschoonmaak voor werkplekken, sanitair, pantry en vergaderruimtes. Vast team, afspraken vooraf, schoonmaak buiten werktijd en offerte op maat.",
  path: "/kantoorschoonmaak",
});

const faqs: FaqItem[] = [
  {
    question: "Hoe vaak moet een kantoor schoongemaakt worden?",
    answer:
      "Dat hangt af van het aantal medewerkers, het gebruik van sanitair en pantry en de uitstraling die u wilt. Kleine kantoren kiezen vaak voor één of twee keer per week, drukke kantoren voor dagelijks. We bepalen de frequentie samen met u.",
  },
  {
    question: "Wat gebeurt er als de vaste schoonmaker ziek is?",
    answer: "Dan vangen we dat op binnen ons team, met zoveel mogelijk bekende gezichten. Uw kantoor wordt gewoon schoongemaakt.",
  },
  {
    question: "Kan de kantoorschoonmaak buiten werktijd?",
    answer: "Ja. We plannen de schoonmaak vóór of na kantoortijd, afgestemd op uw openingstijden en toegang tot het pand.",
  },
  {
    question: "Wat kost kantoorschoonmaak?",
    answer:
      "Dat hangt af van de oppervlakte, het aantal werkplekken, de frequentie en de werkzaamheden. De rekentool geeft een eerste indicatie; na een kennismaking op locatie ontvangt u een offerte op maat.",
  },
  {
    question: "Kunnen jullie ook de ramen wassen of een dieptereiniging doen?",
    answer:
      "Ja. Glazenwassen en periodieke dieptereiniging kunnen naast de vaste kantoorschoonmaak worden ingepland, in hetzelfde schema.",
  },
  {
    question: "In welke regio maken jullie kantoren schoon?",
    answer:
      "Vanuit Barneveld in onder meer Amersfoort, Ede, Veenendaal, Nijkerk, Putten, Ermelo en de plaatsen tot ongeveer 25 km daaromheen.",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      name: "Kantoorschoonmaak",
      serviceType: "Kantoorschoonmaak",
      url: "https://puurix.nl/kantoorschoonmaak",
      description:
        "Kantoorschoonmaak door een vast team: werkplekken, sanitair, pantry, vergaderruimtes en entree, op tijden die bij uw werkdag passen.",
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
        { "@type": "ListItem", position: 2, name: "Kantoorschoonmaak", item: "https://puurix.nl/kantoorschoonmaak" },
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

export default function KantoorSchoonmaakPage() {
  // Kerngebied rond Barneveld; de volledige lijst staat op /werkgebied.
  const regioSlugs = getClusterCities("Amersfoort, Barneveld & Gelderse Vallei").filter((s) => hasServicePage("kantoorschoonmaak", s));
  const brabantSlugs = getClusterCities("Breda, Oosterhout & Noord-Brabant").filter((s) => hasServicePage("kantoorschoonmaak", s));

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
                <li aria-current="page" className="text-white/85">Kantoorschoonmaak</li>
              </ol>
            </nav>
            <span className="inline-flex items-center gap-2 py-1.5 px-4 bg-white/10 text-[#E6D3AC] text-xs font-bold tracking-wider uppercase mb-6 border border-white/20">
              <Briefcase className="h-3.5 w-3.5" /> Zakelijke Kantoorschoonmaak
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-medium tracking-tight mb-6 leading-tight">
              Kantoorschoonmaak door een <span className="text-[#E6D3AC]">vast team.</span>
            </h1>
            <p className="text-lg md:text-xl text-white/85 mb-10 leading-relaxed max-w-2xl">
              Een kantoor waar het aan het eind van de werkdag weer netjes is, zonder dat u het zelf hoeft te regelen. Puurix maakt werkplekken, sanitair, pantry, vergaderruimtes en entree schoon, op tijden die bij uw werkdag passen.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/zakelijke-tarieven"
                data-track="kantoor_hero_rekentool"
                className="bg-[#F5F3EE] text-accent font-bold py-4 px-8 hover:bg-[#E6D3AC] transition-colors flex items-center justify-center gap-2"
              >
                Bereken een indicatie <ArrowRight size={20} />
              </Link>
              <Link
                href="#contact"
                data-track="kantoor_hero_offerte"
                className="border border-white/50 text-white font-semibold py-4 px-8 hover:bg-white/10 transition-colors flex items-center justify-center"
              >
                Offerte op maat aanvragen
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Praktische voordelen van structureel kantooronderhoud */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl font-medium text-primary sm:text-4xl mb-6">
              Kantoor schoonmaken zonder omkijken
            </h2>
            <p className="text-lg text-stone-600 leading-relaxed">
              Puurix is een schoonmaakbedrijf voor kantoren en bedrijfspanden. Of u nu één kantoorverdieping huurt of een heel kantoorpand heeft: we maken vooraf afspraken over taken, planning en een vast aanspreekpunt.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Users,
                title: "Een vast team in uw pand",
                body: "Dezelfde schoonmakers kennen uw kantoor, uw sleutelafspraken en uw wensen. U heeft één aanspreekpunt voor vragen en wijzigingen.",
              },
              {
                icon: ClipboardList,
                title: "Afspraken vooraf op papier",
                body: "Taken per ruimte, frequentie en prijs staan in de offerte. Zo weet u precies wat er wanneer gebeurt.",
              },
              {
                icon: Clock,
                title: "Buiten uw werktijd",
                body: "We plannen de schoonmaak vóór of na kantoortijd, zodat medewerkers en bezoekers er geen last van hebben.",
              },
            ].map(({ icon: Icon, title, body }) => (
              <div key={title} className="bg-[#F5F3EE] p-8 border border-[#DDD9CC]">
                <div className="bg-white w-14 h-14 border border-[#DDD9CC] flex items-center justify-center mb-6">
                  <Icon className="text-accent h-7 w-7" />
                </div>
                <h3 className="text-xl font-semibold text-primary mb-4">{title}</h3>
                <p className="text-stone-600 leading-relaxed text-sm">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FREQUENTIE EN PRIJS */}
      <section className="py-20 bg-white border-t border-[#DDD9CC]">
        <div className="container mx-auto px-6 max-w-4xl">
          <h2 className="text-3xl font-medium text-primary sm:text-4xl mb-6">Zo bepalen we frequentie en prijs</h2>
          <p className="text-lg text-stone-600 leading-relaxed">
            De prijs hangt af van de oppervlakte, het aantal werkplekken, hoe intensief vergaderruimtes worden gebruikt en uw wensen rond sanitair en pantry. Met de{" "}
            <Link href="/zakelijke-tarieven" className="font-semibold text-accent underline">rekentool</Link>{" "}
            ziet u direct een indicatie. Na een kennismaking op locatie ontvangt u een offerte; die is leidend.
          </p>
        </div>
      </section>

      {/* WAT WIJ DOEN SECTION */}
      <section className="py-24 bg-[#F5F3EE] border-t border-[#DDD9CC]">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="flex flex-col lg:flex-row gap-16 items-center">
            <div className="lg:w-1/2">
              <h2 className="text-3xl font-medium text-primary sm:text-4xl mb-6">
                Wat we schoonmaken in uw kantoor
              </h2>
              <p className="text-lg text-stone-600 mb-8 leading-relaxed">
                We beginnen met uw wensen, de indeling van het kantoor en de momenten waarop schoonmaak het beste uitkomt. Daarna leggen we de taken en frequentie vast, zodat u weet wat ons vaste team wanneer oppakt.
              </p>

              <ul className="space-y-4">
                {[
                  "Grondige reiniging van werkplekken, bureaus, vergadertafels en contactpunten",
                  "Sanitairreiniging en pantry-onderhoud met focus op frisheid en hygiëne",
                  "Stofvrij houden van vergaderruimtes, entrees en ontvangsthallen",
                  "Vloeronderhoud (stofzuigen, wissen, dweilen en vlekverwijdering)",
                  "Legen van prullenbakken en gescheiden afvalverwerking",
                  "Vaste, herkenbare schoonmakers en heldere afspraken vooraf",
                ].map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <CheckCircle2 className="text-accent shrink-0 mt-1" size={20} />
                    <span className="text-stone-700 font-medium">{item}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-8 text-stone-600">
                Ook de ramen laten wassen? Dat kan in hetzelfde schema:{" "}
                <Link href="/glazenwassen" className="font-semibold text-accent underline">glazenwassen voor bedrijven</Link>.
              </p>
            </div>

            <div className="lg:w-1/2 bg-white p-8 md:p-12 border border-[#DDD9CC]">
              <h3 className="text-2xl font-semibold text-primary mb-4">Wat kost kantoorschoonmaak?</h3>
              <p className="text-stone-600 mb-8 leading-relaxed">
                Gebruik de online rekentool voor een richtprijs op basis van uw kantooroppervlakte en gewenste schoonmaakfrequentie. De offerte na de kennismaking is leidend.
              </p>
              <Link
                href="/zakelijke-tarieven"
                data-track="kantoor_rekentool"
                className="w-full block text-center bg-accent text-white font-bold py-4 hover:bg-accent-hover transition-colors"
              >
                Start de Rekentool
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* LOKALE REGIO-LINKS VOOR KANTOORSCHOONMAAK */}
      <section className="py-20 bg-white border-t border-[#DDD9CC]">
        <div className="container mx-auto px-6 max-w-7xl">
          <h2 className="text-3xl font-medium text-primary mb-3">
            Kantoorschoonmaak in en rond Barneveld
          </h2>
          <p className="text-stone-600 mb-8 max-w-2xl">
            Kies uw vestigingsplaats voor informatie over kantoorschoonmaak op lokale bedrijventerreinen. Alle plaatsen staan op de <Link href="/werkgebied" className="font-semibold text-accent underline">werkgebiedpagina</Link>.
          </p>
          <div className="flex flex-wrap gap-2.5">
            {regioSlugs.map((slug) => (
              <Link
                key={slug}
                href={`/kantoorschoonmaak/${slug}`}
                className="border border-[#DDD9CC] bg-[#F5F3EE] px-4 py-2 text-xs sm:text-sm font-semibold text-ink hover:border-accent hover:text-accent transition-colors"
              >
                Kantoorschoonmaak {formatCityName(slug)}
              </Link>
            ))}
          </div>

          {brabantSlugs.length > 0 && (
            <>
              <h3 className="mt-12 text-2xl font-medium text-primary mb-3">Kantoorschoonmaak in regio Breda en Oosterhout</h3>
              <div className="flex flex-wrap gap-2.5">
                {brabantSlugs.map((slug) => (
                  <Link
                    key={slug}
                    href={`/kantoorschoonmaak/${slug}`}
                    className="border border-[#DDD9CC] bg-[#F5F3EE] px-4 py-2 text-xs sm:text-sm font-semibold text-ink hover:border-accent hover:text-accent transition-colors"
                  >
                    Kantoorschoonmaak {formatCityName(slug)}
                  </Link>
                ))}
              </div>
            </>
          )}
        </div>
      </section>

      <FaqSection heading="Veelgestelde vragen over kantoorschoonmaak" faqs={faqs} />
      <Testimonials />
      <QuoteCalculator defaultType="Kantoor" />
      <Footer />
      <StickyContact />
    </div>
  );
}