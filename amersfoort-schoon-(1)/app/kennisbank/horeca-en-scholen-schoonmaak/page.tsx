import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, MapPin } from "lucide-react";
import { Footer } from "@/components/Footer";
import { QuoteCalculator } from "@/components/QuoteCalculator";
import { StickyContact } from "@/components/StickyContact";
import { constructMetadata } from "@/lib/seo";
import { company } from "@/lib/company";
import { FaqSection, type FaqItem } from "@/components/FaqSection";
import { HORECA_REGIOS } from "@/lib/createRegioPage";
import { formatCityName } from "@/lib/regios";

export const metadata: Metadata = constructMetadata({
  title: "Schoonmaak voor horeca, scholen en kinderopvang",
  description:
    "Waarom horecakeukens, scholen en kinderopvang om een andere schoonmaakaanpak vragen dan een kantoor. Met voorbeelden uit regio Barneveld en Amersfoort.",
  path: "/kennisbank/horeca-en-scholen-schoonmaak",
});

const faqs: FaqItem[] = [
  {
    question: "Vervangt Puurix ons HACCP-plan?",
    answer:
      "Nee. Het HACCP-plan blijft van u. Wij stemmen onze werkwijze in keuken en zaal af op de afspraken in uw plan.",
  },
  {
    question: "Wanneer maken jullie schoon op scholen en in de kinderopvang?",
    answer:
      "Voor of na schooltijd, op tijden dat er geen kinderen zijn. Periodieke dieptereiniging plannen we in de schoolvakanties.",
  },
  {
    question: "Werken jullie ook voor kinderdagverblijven en BSO's?",
    answer: "Ja. Ook voor kinderdagverblijven en buitenschoolse opvang, met een vast schema per groepsruimte.",
  },
  {
    question: "Wat kost schoonmaak voor horeca of scholen?",
    answer:
      "Dat hangt af van de oppervlakte, het soort ruimtes, de frequentie en de werkzaamheden. Na een kennismaking op locatie ontvangt u een offerte op maat.",
  },
];

export default function KennisbankArtikelPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: "Schoonmaak voor horeca, scholen en kinderopvang",
        mainEntityOfPage: "https://puurix.nl/kennisbank/horeca-en-scholen-schoonmaak",
        dateModified: "2026-12-01",
        inLanguage: "nl-NL",
        author: { "@type": "Organization", name: company.name, url: company.url },
        publisher: {
          "@type": "Organization",
          name: company.name,
          logo: { "@type": "ImageObject", url: "https://puurix.nl/logo.jpg" },
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://puurix.nl/" },
          {
            "@type": "ListItem",
            position: 2,
            name: "Schoonmaak voor horeca, scholen en kinderopvang",
            item: "https://puurix.nl/kennisbank/horeca-en-scholen-schoonmaak",
          },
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

  return (
    <main className="min-h-screen bg-[#F5F3EE] text-ink">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />

      {/* HERO SECTION */}
      <section className="bg-[#0B2E27] pt-36 pb-20 text-white">
        <div className="container mx-auto px-6 max-w-[1000px] sm:px-8">
          <nav aria-label="Kruimelpad" className="mb-6 text-xs text-white/60">
            <ol className="flex flex-wrap items-center gap-1.5">
              <li>
                <Link href="/" className="transition-colors hover:text-white">Home</Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-white/85">Kennisbank: horeca, scholen en kinderopvang</li>
            </ol>
          </nav>
          <div className="mb-4 flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#E6D3AC]">
            <MapPin className="h-4 w-4" />
            <span>Kennisbank • Zakelijke schoonmaak</span>
          </div>

          <h1 className="max-w-4xl font-display text-4xl font-medium leading-tight sm:text-5xl lg:text-6xl">
            Schoonmaak voor horeca, scholen en kinderopvang: <span className="text-[#E6D3AC]">waarom zichtbaar schoon niet genoeg is.</span>
          </h1>

          <p className="mt-6 max-w-3xl text-lg leading-8 text-white/85">
            Wat horecakeukens, scholen en kinderopvang van hun schoonmaak vragen, en hoe we dat aanpakken in de Gelderse Vallei en regio Amersfoort.
          </p>
        </div>
      </section>

      {/* ARTIKEL CONTENT */}
      <article className="container mx-auto px-6 py-16 sm:px-8 sm:py-24 max-w-[1000px]">
        <div className="prose prose-lg max-w-none text-stone-600 prose-headings:font-display prose-headings:font-medium prose-headings:text-ink prose-a:text-accent prose-a:font-semibold">
          <p className="lead text-xl text-ink font-medium">
            Stel: het is dinsdagochtend 06:15 uur bij een conferentiehotel in de bossen rond Lunteren. Terwijl de eerste forenzen de A30 en A1 opdraaien richting Barneveld en Amersfoort, brandt het licht al in de grootkeuken. De avond ervoor heeft hier een groot gezelschap gedineerd.
          </p>

          <p>
            Als de chef-kok om 07:00 uur binnenstapt om de voorbereidingen voor het ontbijt en de lunch te treffen, mag er geen spoortje vet meer te voelen zijn op de RVS-werkbanken. Geen aangekoekte randen bij de afzuiginstallatie. Geen muffe geur bij de afvoerputjes.
          </p>
          <p>
            Op hetzelfde moment, in een kinderdagverblijf of basisschool in Barneveld, speelt zich iets vergelijkbaars af. Om 08:00 uur kruipen peuters over de PVC-vloer en raken honderden kinderhandjes dezelfde deurklinken, kranen en tafels aan.
          </p>

          <h2 className="text-3xl mt-12 mb-6">De aanpak: Van zichtbaar vuil naar microbiologische veiligheid</h2>
          <p>
            Wie twintig jaar geleden een schoonmaakbedrijf inhuurde voor een schoolgebouw in Leusden of een brasserie in Voorthuizen, beoordeelde het resultaat met het blote oog. Rook het lokaal naar citroen? Dan was het pand "schoon". Vandaag de dag weten we vanuit de microbiologie dat een ruimte die lekker ruikt nog steeds een bron van kruisbesmetting kan zijn.
          </p>

          <div className="bg-white border border-[#DDD9CC] p-8 my-10">
            <h3 className="text-xl font-semibold text-ink mb-4 mt-0">De 3 pijlers van Puurix voor B2B-schoonmaak:</h3>
            <ul className="space-y-3 m-0 p-0 list-none">
              <li className="flex items-start gap-3">
                <CheckCircle2 className="h-6 w-6 text-accent shrink-0" />
                <span><strong>Afgestemd op uw protocollen:</strong> een werkwijze die aansluit op het HACCP-plan van uw keuken en op de hygiënerichtlijnen (LCHV) voor scholen en kinderopvang.</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="h-6 w-6 text-accent shrink-0" />
                <span><strong>Operationele onzichtbaarheid:</strong> Schoonmaken in de vroege ochtenduren, na sluitingstijd of tijdens schoolvakanties.</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="h-6 w-6 text-accent shrink-0" />
                <span><strong>Menselijke continuïteit:</strong> Werken met een vast, herkenbaar en ingewerkt team uit de eigen regio.</span>
              </li>
            </ul>
          </div>

          <h2 className="text-3xl mt-12 mb-6">Professionele Horeca Schoonmaak (HACCP)</h2>
          <p>
            De horeca in de Gelderse Vallei en regio Amersfoort draait op volle toeren. In de horeca wordt uw zaak op twee plekken tegelijk beoordeeld: voor de schermen door uw gasten, en achter de schermen door de Nederlandse Voedsel- en Warenautoriteit (NVWA).
          </p>
          <p>
            In een grootkeuken hecht zwevend bakvet zich als een onzichtbare film aan tegels en vloeren. Zonder grondig ontvetten kan er een <em>biofilm</em> ontstaan: een laagje waarin bacteriën zich makkelijker kunnen vermenigvuldigen. Onze teams voor horeca schoonmaak in Amersfoort, Barneveld, Lunteren en Ede werken buiten uw openingstijden om dit proces professioneel te doorbreken.
          </p>

          <h2 className="text-3xl mt-12 mb-6">Schoonmaak voor Scholen &amp; Kinderopvang (GGD)</h2>
          <p>
            Een gemiddeld klaslokaal op een basisschool heeft een veel hogere bezettingsgraad dan een kantoor. Tel daar op een kinderdagverblijf (KDV) of buitenschoolse opvang (BSO) bij op dat jonge kinderen een immuunsysteem hebben dat nog in ontwikkeling is.
          </p>
          <p>
            De GGD toetst kinderopvanglocaties streng op gezondheid en veiligheid (hygiënerichtlijnen LCHV). Wij zorgen voor de dagelijkse klamvochtige reiniging en de strikte scheiding van schoonmaakmaterialen (kleurcodering per zone). Tijdens de schoolvakanties schakelen wij op voor de periodieke dieptereiniging en het machinaal conserveren van de vloeren.
          </p>

          <h2 className="text-3xl mt-16 mb-8">Waarin verschilt Puurix van traditionele schoonmaak?</h2>
          
          <div className="overflow-x-auto my-8">
            <table className="w-full text-left border-collapse min-w-[600px]">
              <thead>
                <tr className="bg-[#0B2E27] text-white">
                  <th className="p-4 border border-[#DDD9CC] font-semibold">Kenmerk</th>
                  <th className="p-4 border border-[#DDD9CC] font-semibold">Traditioneel / Eigen beheer</th>
                  <th className="p-4 border border-[#DDD9CC] font-semibold bg-accent">Puurix B2B Schoonmaak</th>
                </tr>
              </thead>
              <tbody>
                <tr className="bg-white">
                  <td className="p-4 border border-[#DDD9CC] font-medium text-ink">Protocollen</td>
                  <td className="p-4 border border-[#DDD9CC]">Weinig focus op HACCP of GGD.</td>
                  <td className="p-4 border border-[#DDD9CC] font-semibold text-accent">Werkwijze afgestemd op uw HACCP-plan en de hygiënerichtlijnen voor scholen.</td>
                </tr>
                <tr className="bg-[#F5F3EE]">
                  <td className="p-4 border border-[#DDD9CC] font-medium text-ink">Personeel</td>
                  <td className="p-4 border border-[#DDD9CC]">Hoog verloop of kwetsbaar bij ziekte.</td>
                  <td className="p-4 border border-[#DDD9CC] font-semibold text-accent">Vast, ingewerkt team met achtervang bij ziekte.</td>
                </tr>
                <tr className="bg-white">
                  <td className="p-4 border border-[#DDD9CC] font-medium text-ink">Werktijden</td>
                  <td className="p-4 border border-[#DDD9CC]">Tijdens kantooruren (storend).</td>
                  <td className="p-4 border border-[#DDD9CC] font-semibold text-accent">Vroege ochtend, avond &amp; schoolvakanties.</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h2 className="text-3xl mt-12 mb-6">Klaar voor een locatie waar u geen omkijken naar heeft?</h2>
          <p>
            Bij Puurix beginnen we nooit met een standaardformulier op afstand, maar met een eerlijke kennismaking op uw locatie. We lopen samen door uw keuken, restaurant, leslokalen of opvanggroepen en brengen de kritische punten in kaart.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href="/zakelijke-tarieven"
              data-track="kennisbank_rekentool"
              className="inline-flex items-center justify-center gap-2 bg-accent px-7 py-4 text-sm font-bold text-white transition-colors hover:bg-accent-hover no-underline"
            >
              Bereken uw zakelijke tarief <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="#contact"
              data-track="kennisbank_kennismaking"
              className="inline-flex items-center justify-center border border-[#DDD9CC] bg-white px-7 py-4 text-sm font-bold text-ink transition-colors hover:border-accent no-underline"
            >
              Kennismaking inplannen
            </Link>
          </div>
        </div>
      </article>

      {/* INTERNE LOKALE LINKS */}
      <section className="bg-white border-y border-[#DDD9CC] py-16">
        <div className="container mx-auto px-6 max-w-[1000px] sm:px-8 text-center">
          <h3 className="text-2xl font-medium text-ink mb-6">Actief in de Gelderse Vallei &amp; Amersfoort</h3>
          <p className="text-sm text-stone-600 mb-8 max-w-2xl mx-auto">
            Als regionale schoonmaakpartner werken wij met vaste teams in uw directe omgeving:
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link href="/schoonmaakbedrijf/barneveld" className="border border-[#DDD9CC] bg-[#F5F3EE] px-4 py-2 text-sm font-semibold text-ink hover:text-accent hover:border-accent transition-colors">
              Schoonmaakbedrijf Barneveld
            </Link>
            <Link href="/schoonmaakbedrijf/amersfoort" className="border border-[#DDD9CC] bg-[#F5F3EE] px-4 py-2 text-sm font-semibold text-ink hover:text-accent hover:border-accent transition-colors">
              Schoonmaakbedrijf Amersfoort
            </Link>
            <Link href="/schoonmaakbedrijf/ede" className="border border-[#DDD9CC] bg-[#F5F3EE] px-4 py-2 text-sm font-semibold text-ink hover:text-accent hover:border-accent transition-colors">
              Schoonmaakbedrijf Ede
            </Link>
          </div>
          <div className="mt-4 flex flex-wrap justify-center gap-3">
            {HORECA_REGIOS.map((slug) => (
              <Link
                key={slug}
                href={`/horeca-schoonmaak/${slug}`}
                className="border border-[#DDD9CC] bg-[#F5F3EE] px-4 py-2 text-sm font-semibold text-ink hover:text-accent hover:border-accent transition-colors"
              >
                Horeca schoonmaak {formatCityName(slug)}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <FaqSection heading="Veelgestelde vragen over horeca- en schoolschoonmaak" faqs={faqs} />
      <QuoteCalculator />
      <Footer />
      <StickyContact />
    </main>
  );
}