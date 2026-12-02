import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Building2, MapPin, ArrowRight } from "lucide-react";
import { Services } from "@/components/Services";
import { QuoteCalculator } from "@/components/QuoteCalculator";
import { Footer } from "@/components/Footer";
import { StickyContact } from "@/components/StickyContact";
import { TrustMarquee } from "@/components/TrustMarquee";
import { HowItWorks } from "@/components/HowItWorks";
import { formatCityName, getNearbyCities, getRegioInfo, hasServicePages, regioData } from "@/lib/regios";
import { constructMetadata, fitDescription, fitTitle } from "@/lib/seo";
import { company } from "@/lib/company";
import { getRegioOverride } from "@/lib/regio-overrides";
import { hasHorecaPage } from "@/lib/createRegioPage";
import { RegioCardSections, RegioTrustPoints } from "@/components/RegioCardSections";

export function generateStaticParams() {
  return Object.keys(regioData).map((regio) => ({ regio }));
}

export async function generateMetadata({ params }: { params: { regio: string } }): Promise<Metadata> {
  const safeRegio = decodeURIComponent(params.regio).trim().toLowerCase();
  if (!regioData[safeRegio]) return {};

  const city = formatCityName(safeRegio);
  const info = getRegioInfo(safeRegio);
  const override = getRegioOverride("schoonmaakbedrijf", safeRegio);

  return constructMetadata({
    title: override?.title ?? fitTitle(`Schoonmaakbedrijf ${city} voor bedrijven`, `Schoonmaakbedrijf ${city}`),
    description:
      override?.description ??
      fitDescription(
        `Schoonmaakbedrijf in ${city} voor kantoren, praktijken en bedrijfspanden, onder meer op ${info.bedrijventerreinen}. Vast team en offerte op maat.`,
        `Schoonmaakbedrijf in ${city} voor kantoren, praktijken, hotels en bedrijfspanden. Vast team, kennismaking op locatie en offerte op maat.`
      ),
    path: `/schoonmaakbedrijf/${safeRegio}`,
  });
}

export default function RegioPage({ params }: { params: { regio: string } }) {
  const safeRegio = decodeURIComponent(params.regio).trim().toLowerCase();
  if (!regioData[safeRegio]) notFound();

  const city = formatCityName(safeRegio);
  const info = getRegioInfo(safeRegio);
  const nearbyClusterSlugs = getNearbyCities(safeRegio).slice(0, 6);
  const override = getRegioOverride("schoonmaakbedrijf", safeRegio);
  const faqs = override?.extraFaqs ?? [];
  const b2bFocus = override?.b2bFocus ?? info.b2bFocus;
  const withServicePages = hasServicePages(safeRegio);
  const serviceHref = (path: string) => (withServicePages ? `/${path}/${safeRegio}` : `/${path}`);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: `Schoonmaakbedrijf ${city}`,
        serviceType: "Zakelijke schoonmaak",
        url: `https://puurix.nl/schoonmaakbedrijf/${safeRegio}`,
        description: `Zakelijke schoonmaak in ${city} voor ${b2bFocus}.`,
        provider: {
          "@type": "ProfessionalService",
          "@id": "https://puurix.nl/#business",
          name: company.name,
          telephone: company.telephone,
          url: company.url,
        },
        areaServed: [
          { "@type": "City", name: city },
          ...info.omgeving.map((place) => ({ "@type": "Place", name: place })),
        ],
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://puurix.nl/" },
          { "@type": "ListItem", position: 2, name: "Werkgebied", item: "https://puurix.nl/werkgebied" },
          { "@type": "ListItem", position: 3, name: `Schoonmaakbedrijf ${city}`, item: `https://puurix.nl/schoonmaakbedrijf/${safeRegio}` },
        ],
      },
      ...(faqs.length > 0
        ? [
            {
              "@type": "FAQPage",
              mainEntity: faqs.map((item) => ({
                "@type": "Question",
                name: item.question,
                acceptedAnswer: { "@type": "Answer", text: item.answer },
              })),
            },
          ]
        : []),
    ],
  };

  return (
    <main className="relative w-full overflow-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <section className="relative bg-[#0B2E27] pt-40 pb-24 text-center">
        <div className="container relative z-10 mx-auto max-w-4xl px-6">
          <nav aria-label="Kruimelpad" className="mb-6 text-xs text-white/60">
            <ol className="flex flex-wrap items-center justify-center gap-1.5">
              <li>
                <Link href="/" className="transition-colors hover:text-white">Home</Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link href="/werkgebied" className="transition-colors hover:text-white">Werkgebied</Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-white/85">{city}</li>
            </ol>
          </nav>
          <span className="mb-6 inline-flex items-center gap-2 border border-white/25 bg-white/10 px-5 py-2 text-xs font-extrabold uppercase tracking-widest text-[#E6D3AC]">
            <MapPin className="h-3.5 w-3.5" /> Werkzaam in {city} &amp; omgeving
          </span>
          <h1 className="mb-6 text-4xl font-medium text-white md:text-6xl">
            {override?.h1Prefix ?? "Schoonmaakbedrijf"} <span className="text-[#E6D3AC]">{city}</span>
          </h1>
          <p className="mx-auto max-w-2xl text-lg leading-relaxed text-white/85 md:text-xl">
            {override?.intro ??
              `Professionele schoonmaak voor bedrijven, instellingen en vastgoed in ${city}. ${info.highlight}`}
          </p>
          {override?.trustPoints && <RegioTrustPoints points={override.trustPoints} center />}
          {override && (
            <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row sm:gap-4">
              <Link
                href="#contact"
                data-track="hub_hero_offerte"
                className="inline-flex min-h-14 items-center justify-center gap-3 bg-[#F5F3EE] px-7 text-sm font-bold text-accent transition-colors hover:bg-[#E6D3AC]"
              >
                Vrijblijvende offerte aanvragen
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href={serviceHref("kantoorschoonmaak")}
                data-track="hub_hero_kantoorschoonmaak"
                className="inline-flex min-h-14 items-center justify-center border border-[#F5F3EE]/70 px-7 text-sm font-bold text-[#F5F3EE] transition-colors hover:bg-[#F5F3EE] hover:text-accent"
              >
                {withServicePages ? `Kantoorschoonmaak in ${city}` : "Kantoorschoonmaak"}
              </Link>
            </div>
          )}
        </div>
      </section>

      <div className="bg-background py-8">
        <TrustMarquee />
      </div>

      {override?.cardSections && <RegioCardSections sections={override.cardSections} />}

      <section className="bg-white py-20 border-b border-[#DDD9CC]">
        <div className="container mx-auto max-w-5xl px-6">
          <div className="grid gap-10 lg:grid-cols-2 items-center">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-accent">
                Lokale B2B Aanpak
              </span>
              <h2 className="mt-3 mb-5 text-3xl font-medium text-primary sm:text-4xl">
                Waarom bedrijven in {city} kiezen voor Puurix
              </h2>
              <p className="mb-5 text-base leading-7 text-stone-600">
                Een schone werkplek of accommodatie is het visitekaartje van uw organisatie. In {city} richten wij ons op {b2bFocus}. Wij koppelen een vast, ingewerkt schoonmaakteam aan uw pand en werken op tijden die uw bedrijfsvoering niet verstoren.
              </p>
              {info.omgeving.length > 0 && (
                <p className="text-sm font-semibold text-stone-700">
                  Naast {city} ook actief in: {info.omgeving.join(", ")}.
                </p>
              )}
            </div>

            <div className="border border-[#DDD9CC] bg-[#F5F3EE] p-8">
              <div className="flex items-center gap-3 text-accent font-bold text-sm uppercase tracking-wider mb-3">
                <Building2 className="h-5 w-5" />
                Bedrijventerreinen &amp; Locaties in {city}
              </div>
              <p className="text-base font-semibold text-ink mb-3">
                {info.bedrijventerreinen}
              </p>
              <p className="text-sm leading-6 text-stone-600 mb-6">
                Gevestigd op een van deze werklocaties of elders in de gemeente {info.gemeente ?? city}? Wij komen graag vrijblijvend langs voor een schouw op locatie en een helder schoonmaakplan.
              </p>
              <Link
                href="#contact"
                data-track="hub_kennismaking"
                className="inline-flex items-center gap-2 bg-accent px-6 py-3 text-sm font-semibold text-white hover:bg-accent-hover transition-colors"
              >
                Plan een kennismaking in {city} <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Pagina's met eigen inhoud hebben al een werkwijze en sectorkaarten; dan niet dubbel tonen. */}
      {!override && <HowItWorks />}
      {!override && <Services />}

      {/* SPECIFIEKE DIENSTEN IN DEZE STAD + OMLIGGENDE GEMEENTEN */}
      <section className="bg-[#F5F3EE] py-16 border-t border-[#DDD9CC]">
        <div className="container mx-auto max-w-5xl px-6">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-3xl font-medium text-primary">
              Zakelijke schoonmaakdiensten in {city}
            </h2>
            <p className="mt-3 text-stone-600">
              Kies de gewenste expertise in {city} voor specifieke werkwijzen en tariefindicaties:
            </p>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              [withServicePages ? `Kantoorschoonmaak ${city}` : "Kantoorschoonmaak", serviceHref("kantoorschoonmaak")],
              [withServicePages ? `Medische schoonmaak ${city}` : "Medische schoonmaak", serviceHref("medische-schoonmaak")],
              [withServicePages ? `Opleveringsschoonmaak ${city}` : "Opleveringsschoonmaak", serviceHref("opleveringsschoonmaak")],
              [withServicePages ? `Hotelschoonmaak ${city}` : "Hotelschoonmaak", serviceHref("short-stay")],
              ...(hasHorecaPage(safeRegio) ? [[`Horeca schoonmaak ${city}`, `/horeca-schoonmaak/${safeRegio}`]] : []),
              ["Glazenwassen", "/glazenwassen"],
              ["Gevelreiniging", "/gevelreiniging"],
            ].map(([label, href]) => (
              <Link
                key={href}
                href={href}
                className="flex items-center justify-between border border-[#DDD9CC] bg-white p-5 text-sm font-semibold text-ink hover:border-accent hover:text-accent transition-colors"
              >
                <span>{label}</span>
                <ArrowRight className="h-4 w-4 shrink-0 text-accent" />
              </Link>
            ))}
          </div>

          {nearbyClusterSlugs.length > 0 && (
            <div className="mt-12 pt-8 border-t border-[#DDD9CC] text-center">
              <p className="text-xs font-bold uppercase tracking-wider text-stone-600 mb-4">
                Ook actief in omliggende gemeenten rond {city}
              </p>
              <div className="flex flex-wrap justify-center gap-2.5">
                {nearbyClusterSlugs.map((slug) => (
                  <Link
                    key={slug}
                    href={`/schoonmaakbedrijf/${slug}`}
                    className="border border-[#DDD9CC] bg-white px-4 py-2 text-xs font-semibold text-stone-700 hover:border-accent hover:text-accent transition-colors"
                  >
                    Schoonmaakbedrijf {formatCityName(slug)}
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {faqs.length > 0 && (
        <section className="border-t border-[#DDD9CC] bg-white py-16 sm:py-20">
          <div className="container mx-auto max-w-4xl px-6 sm:px-8">
            <h2 className="text-3xl font-medium text-ink sm:text-4xl">
              Veelgestelde vragen over schoonmaak in {city}
            </h2>
            <div className="mt-8 space-y-4">
              {faqs.map((faq) => (
                <div key={faq.question} className="border border-[#DDD9CC] bg-[#F5F3EE] p-6">
                  <h3 className="text-lg font-semibold text-ink">{faq.question}</h3>
                  <p className="mt-2 text-sm leading-6 text-stone-600">{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <QuoteCalculator />
      <Footer />
      <StickyContact />
    </main>
  );
}