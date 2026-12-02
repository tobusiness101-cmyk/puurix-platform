import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, ArrowRight, MapPin, Building2 } from "lucide-react";
import { formatCityName, getNearbyCities, getRegioInfo, hasServicePage, regioData } from "@/lib/regios";
import { getService } from "@/lib/seo-services";
import { constructMetadata, fitDescription, fitTitle } from "@/lib/seo";
import { company } from "@/lib/company";
import { Footer } from "@/components/Footer";
import { Rekentool } from "@/components/Rekentool";
import { QuoteCalculator } from "@/components/QuoteCalculator";
import { StickyContact } from "@/components/StickyContact";
import { RegioCardSections, RegioTrustPoints } from "@/components/RegioCardSections";
import { getRegioOverride, type RegioPageOverride } from "@/lib/regio-overrides";

interface RegioPageConfig {
  serviceName: string;
  basePath: string;
  /** Link voor het kruimelpad als /{basePath} zelf geen pagina is. */
  hubHref?: string;
  /** Alleen deze plaatsen krijgen een pagina (standaard: alle plaatsen met dienstpagina's). */
  regios?: readonly string[];
  /** Hotels en horeca: geen tekst over bedrijventerreinen, wel over de plaatsen eromheen. */
  hospitality?: boolean;
  description?: (city: string) => string;
  cardSections?: (city: string) => NonNullable<RegioPageOverride["cardSections"]>;
  extraFaqs?: (city: string) => { question: string; answer: string }[];
}

/** Plaatsen met een eigen pagina /horeca-schoonmaak/{plaats}. */
export const HORECA_REGIOS = ["barneveld", "ede", "amersfoort"] as const;
export const hasHorecaPage = (slug: string) => (HORECA_REGIOS as readonly string[]).includes(slug);

const SERVICE_SLUG_MAP: Record<string, string> = {
  "kantoorschoonmaak": "kantoor-schoonmaken",
  "medische-schoonmaak": "medische-schoonmaak",
  "opleveringsschoonmaak": "opleveringsschoonmaak",
  "short-stay": "hotelschoonmaak",
  "horeca-schoonmaak": "horeca-schoonmaak",
};

const ALL_SERVICES = [
  { label: "Kantoorschoonmaak", path: "kantoorschoonmaak" },
  { label: "Medische & Praktijkschoonmaak", path: "medische-schoonmaak" },
  { label: "Opleveringsschoonmaak (Bouw)", path: "opleveringsschoonmaak" },
  { label: "Hotelschoonmaak", path: "short-stay" },
  { label: "Horeca schoonmaak", path: "horeca-schoonmaak" },
];

export function createRegioPage({
  serviceName,
  basePath,
  hubHref,
  regios,
  hospitality = false,
  description,
  cardSections,
  extraFaqs,
}: RegioPageConfig) {
  const hub = hubHref ?? `/${basePath}`;
  const isPage = (slug: string) =>
    regios ? Boolean(regioData[slug]) && regios.includes(slug) : hasServicePage(basePath, slug);
  const serviceExists = (path: string, slug: string) =>
    path === "horeca-schoonmaak" ? hasHorecaPage(slug) : hasServicePage(path, slug);

  function generateStaticParams() {
    return Object.keys(regioData)
      .filter(isPage)
      .map((regio) => ({ regio }));
  }

  function generateMetadata({ params }: { params: { regio: string } }): Metadata {
    const safeRegio = decodeURIComponent(params.regio).trim().toLowerCase();
    if (!isPage(safeRegio)) return {};

    const city = formatCityName(safeRegio);
    const info = getRegioInfo(safeRegio);
    const override = getRegioOverride(basePath, safeRegio);

    return constructMetadata({
      title: override?.title ?? fitTitle(`${serviceName} ${city} | Vast team`, `${serviceName} ${city}`),
      description:
        override?.description ??
        description?.(city) ??
        fitDescription(
          `${serviceName} in ${city} en omgeving, onder meer op ${info.bedrijventerreinen}. Vast team, schoonmaak buiten werktijd en offerte op maat.`,
          `${serviceName} in ${city} en omgeving. Vast team, afspraken vooraf, schoonmaak buiten werktijd en een offerte op maat.`,
          `${serviceName} in ${city}. Vast team en offerte op maat.`
        ),
      path: `/${basePath}/${safeRegio}`,
      robots: { index: true, follow: true },
    });
  }

  function RegioPage({ params }: { params: { regio: string } }) {
    const safeRegio = decodeURIComponent(params.regio).trim().toLowerCase();
    if (!isPage(safeRegio)) notFound();

    const city = formatCityName(safeRegio);
    const info = getRegioInfo(safeRegio);
    const serviceData = getService(SERVICE_SLUG_MAP[basePath] ?? basePath);
    const nearbyClusterSlugs = getNearbyCities(safeRegio, { serviceOnly: true }).filter(isPage).slice(0, 6);
    const override = getRegioOverride(basePath, safeRegio);
    const b2bFocus = override?.b2bFocus ?? (hospitality && serviceData ? serviceData.audience.charAt(0).toLowerCase() + serviceData.audience.slice(1) : undefined) ?? info.b2bFocus;
    const omgeving = info.omgeving.length > 0 ? info.omgeving.join(", ") : "";

    const localizedFaqs = [
      ...(serviceData?.faq ?? []),
      ...(extraFaqs?.(city) ?? []),
      ...(override?.extraFaqs ?? []),
      hospitality
        ? {
            question: `In welke plaatsen rond ${city} verzorgen jullie ${serviceName.toLowerCase()}?`,
            answer: `In heel ${city}${omgeving ? ` en in omliggende plaatsen zoals ${omgeving}` : ""}. Wij koppelen een vast, regionaal team aan uw locatie.`,
          }
        : {
            question: `Op welke bedrijventerreinen en locaties in ${city} voeren jullie ${serviceName.toLowerCase()} uit?`,
            answer: `Wij zijn in heel ${city} actief, waaronder op ${info.bedrijventerreinen}${
              omgeving ? ` en in omliggende plaatsen zoals ${omgeving}` : ""
            }. Wij koppelen een vast, regionaal team aan uw pand.`,
          },
    ];
    const sections = [...(cardSections?.(city) ?? []), ...(override?.cardSections ?? [])];

    const jsonLd = {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Service",
          name: `${serviceName} ${city}`,
          serviceType: serviceName,
          provider: {
            "@type": "ProfessionalService",
            "@id": "https://puurix.nl/#business",
            name: company.name,
            telephone: company.telephone,
            email: company.email,
            url: company.url,
          },
          areaServed: [
            { "@type": "City", name: city },
            ...info.omgeving.map((place) => ({ "@type": "Place", name: place })),
          ],
          url: `https://puurix.nl/${basePath}/${safeRegio}`,
          description: `Professionele ${serviceName.toLowerCase()} in ${city} voor ${b2bFocus}.`,
        },
        {
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: "https://puurix.nl/" },
            { "@type": "ListItem", position: 2, name: serviceName, item: `https://puurix.nl${hub}` },
            { "@type": "ListItem", position: 3, name: `${serviceName} ${city}`, item: `https://puurix.nl/${basePath}/${safeRegio}` },
          ],
        },
        {
          "@type": "FAQPage",
          mainEntity: localizedFaqs.map((item) => ({
            "@type": "Question",
            name: item.question,
            acceptedAnswer: {
              "@type": "Answer",
              text: item.answer,
            },
          })),
        },
      ],
    };

    return (
      <main className="min-h-screen bg-[#F5F3EE] text-ink">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />

        {/* HERO */}
        <section className="bg-[#0B2E27] pt-36 pb-20 text-white">
          <div className="container mx-auto max-w-[1150px] px-6 sm:px-8">
            <nav aria-label="Kruimelpad" className="mb-6 text-xs text-white/60">
              <ol className="flex flex-wrap items-center gap-1.5">
                <li>
                  <Link href="/" className="transition-colors hover:text-white">Home</Link>
                </li>
                <li aria-hidden="true">/</li>
                <li>
                  <Link href={hub} className="transition-colors hover:text-white">{serviceName}</Link>
                </li>
                <li aria-hidden="true">/</li>
                <li aria-current="page" className="text-white/85">{city}</li>
              </ol>
            </nav>
            <div className="mb-4 flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#E6D3AC]">
              <MapPin className="h-4 w-4" />
              <span>Zakelijke schoonmaak • {city} &amp; omgeving</span>
            </div>

            <h1 className="max-w-4xl font-display text-4xl font-medium leading-tight sm:text-6xl">
              {override?.h1Prefix ?? `${serviceName} in`} <span className="text-[#E6D3AC]">{city}</span>
            </h1>

            <p className="mt-6 max-w-3xl text-lg leading-8 text-white/85">
              {override?.intro ??
                (hospitality
                  ? `Op zoek naar betrouwbare ${serviceName.toLowerCase()} in ${city}? Puurix werkt voor ${b2bFocus} in ${city}${
                      omgeving ? ` en omgeving` : ""
                    }, met een vast team en een planning rond uw drukste momenten.`
                  : `Op zoek naar een betrouwbare B2B-partner voor ${serviceName.toLowerCase()} in ${city}? ${info.highlight}`)}
            </p>
            {override?.trustPoints && <RegioTrustPoints points={override.trustPoints} />}

            <div className="mt-6 inline-flex flex-wrap items-center gap-2 border border-white/20 bg-white/5 px-4 py-2.5 text-sm text-[#E6D3AC]">
              <Building2 className="h-4 w-4 shrink-0" />
              {hospitality ? (
                <span>
                  <strong>Werkgebied:</strong> {city}
                  {omgeving && `, ${omgeving}`}
                </span>
              ) : (
                <span>
                  <strong>Werkgebied {city}:</strong> {info.bedrijventerreinen}
                  {omgeving && ` (+ ${omgeving})`}
                </span>
              )}
            </div>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:gap-4">
              <Link
                href="#rekentool"
                data-track="hero_rekentool"
                className="inline-flex min-h-14 items-center justify-center gap-3 bg-[#F5F3EE] px-7 text-sm font-bold text-accent transition-colors hover:bg-[#E6D3AC]"
              >
                Bereken direct uw tarief in {city}
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="#contact"
                data-track="hero_offerte"
                className="inline-flex min-h-14 items-center justify-center border border-[#F5F3EE]/70 px-7 text-sm font-bold text-[#F5F3EE] transition-colors hover:bg-[#F5F3EE] hover:text-accent"
              >
                Vrijblijvende offerte aanvragen
              </Link>
            </div>
          </div>
        </section>

        {/* VAKINHOUDELIJKE B2B CONTENT + BEDRIJVENTERREINEN */}
        <section className="border-b border-[#DDD9CC] bg-white py-20">
          <div className="container mx-auto max-w-[1150px] px-6 sm:px-8">
            <div className="grid gap-12 lg:grid-cols-[1.2fr_0.8fr]">
              <div>
                <span className="text-xs font-bold uppercase tracking-[0.18em] text-accent">
                  Maatwerk voor {city}
                </span>
                <h2 className="mt-3 text-3xl font-medium text-ink sm:text-4xl">
                  {serviceData?.title ?? `${serviceName} afgestemd op uw locatie in ${city}`}
                </h2>
                <p className="mt-4 text-base leading-7 text-stone-600">
                  {serviceData?.intro}{" "}
                  {hospitality ? (
                    <>
                      In {city}
                      {omgeving && ` en omgeving (${omgeving})`} werken wij voor {b2bFocus}. Wij stemmen de
                      werkzaamheden en tijden af op uw openingstijden en drukke momenten.
                    </>
                  ) : (
                    <>
                      In {city} richten wij ons specifiek op {b2bFocus}. Of uw pand nu gevestigd is op{" "}
                      <strong>{info.bedrijventerreinen}</strong> of in het centrum van {city}: wij stemmen de
                      schoonmaakfrequentie en werktijden volledig af op uw bedrijfsvoering.
                    </>
                  )}
                </p>

                {serviceData && (
                  <div className="mt-8 grid gap-5 sm:grid-cols-2">
                    {serviceData.sections.map((sec) => (
                      <article
                        key={sec.heading}
                        className="border border-[#DDD9CC] bg-[#F5F3EE] p-6"
                      >
                        <h3 className="text-xl font-semibold text-ink">{sec.heading}</h3>
                        <p className="mt-2 text-sm leading-6 text-stone-600">{sec.body}</p>
                      </article>
                    ))}
                  </div>
                )}
              </div>

              {/* CHECKLIST & LOKALE BELOFTE */}
              <aside className="flex flex-col justify-between border border-[#DDD9CC] bg-[#F5F3EE] p-7 sm:p-8 h-fit">
                <div>
                  <h3 className="text-2xl font-semibold text-ink">
                    Wat wij verzorgen in {city}
                  </h3>
                  <p className="mt-2 text-sm text-stone-600">
                    {serviceData?.promise ?? "Een vaste schoonmaakploeg en duidelijke afspraken."}
                  </p>

                  {serviceData && (
                    <ul className="mt-6 space-y-3.5">
                      {serviceData.checklist.map((item) => (
                        <li key={item} className="flex items-start gap-3 text-sm font-medium text-ink">
                          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                <div className="mt-8 border-t border-[#DDD9CC] pt-6">
                  <p className="text-xs uppercase tracking-wider font-bold text-accent">
                    Voor wie in {city}?
                  </p>
                  <p className="mt-1 text-sm text-stone-600">
                    {serviceData?.audience ?? b2bFocus}
                  </p>
                  <Link
                    href={`/schoonmaakbedrijf/${safeRegio}`}
                    className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-accent hover:underline"
                  >
                    Bekijk ons volledige aanbod in {city} <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </aside>
            </div>
          </div>
        </section>

        {sections.length > 0 && <RegioCardSections sections={sections} />}

        {/* LOKALE VEELGESTELDE VRAGEN */}
        <section className="border-b border-[#DDD9CC] bg-[#F5F3EE] py-16 sm:py-20">
          <div className="container mx-auto max-w-4xl px-6 sm:px-8">
            <h2 className="text-3xl font-medium text-ink sm:text-4xl">
              Veelgestelde vragen over {serviceName.toLowerCase()} in {city}
            </h2>
            <div className="mt-8 space-y-4">
              {localizedFaqs.map((faq) => (
                <div key={faq.question} className="border border-[#DDD9CC] bg-white p-6">
                  <h3 className="text-lg font-semibold text-ink">{faq.question}</h3>
                  <p className="mt-2 text-sm leading-6 text-stone-600">{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* KRUISLINKS: ANDERE DIENSTEN IN DEZE STAD + OMLIGGENDE STEDEN */}
        <section className="bg-white py-16 border-b border-[#DDD9CC]">
          <div className="container mx-auto max-w-[1150px] px-6 sm:px-8">
            <div className="grid gap-10 md:grid-cols-2">
              <div>
                <h2 className="text-2xl font-medium text-ink">
                  Andere schoonmaakdiensten in {city}
                </h2>
                <p className="mt-2 text-sm text-stone-600">
                  Combineer of bekijk onze overige zakelijke specialisaties in {city}:
                </p>
                <div className="mt-4 flex flex-wrap gap-2.5">
                  {ALL_SERVICES.filter((s) => s.path !== basePath && serviceExists(s.path, safeRegio)).map((s) => (
                    <Link
                      key={s.path}
                      href={`/${s.path}/${safeRegio}`}
                      className="border border-[#DDD9CC] bg-[#F5F3EE] px-4 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-accent hover:text-accent"
                    >
                      {s.label} {city}
                    </Link>
                  ))}
                  <Link
                    href="/glazenwassen"
                    className="border border-[#DDD9CC] bg-[#F5F3EE] px-4 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-accent hover:text-accent"
                  >
                    Glazenwassen
                  </Link>
                  <Link
                    href="/gevelreiniging"
                    className="border border-[#DDD9CC] bg-[#F5F3EE] px-4 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-accent hover:text-accent"
                  >
                    Gevelreiniging
                  </Link>
                  <Link
                    href={`/schoonmaakbedrijf/${safeRegio}`}
                    className="border border-[#DDD9CC] bg-[#F5F3EE] px-4 py-2.5 text-sm font-semibold text-accent transition-colors hover:border-accent"
                  >
                    Schoonmaakbedrijf {city} (Overzicht)
                  </Link>
                </div>
              </div>

              <div>
                <h2 className="text-2xl font-medium text-ink">
                  {serviceName} in de regio rond {city}
                </h2>
                <p className="mt-2 text-sm text-stone-600">
                  Ons team is dagelijks actief in de directe omgeving van {city}:
                </p>
                <div className="mt-4 flex flex-wrap gap-2.5">
                  {nearbyClusterSlugs.map((slug) => (
                    <Link
                      key={slug}
                      href={`/${basePath}/${slug}`}
                      className="border border-[#DDD9CC] bg-[#F5F3EE] px-4 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-accent hover:text-accent"
                    >
                      {serviceName} {formatCityName(slug)}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <Rekentool contactHref="#contact" />
        <QuoteCalculator />
        <Footer />
        <StickyContact />
      </main>
    );
  }

  return { generateStaticParams, generateMetadata, Component: RegioPage };
}