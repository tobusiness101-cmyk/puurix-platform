import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Footer } from "@/components/Footer";
import { StickyContact } from "@/components/StickyContact";
import { formatCityName, getNearbyCities, regioData, type RegioCluster } from "@/lib/regios";
import { constructMetadata } from "@/lib/seo";
import { company } from "@/lib/company";

export const metadata: Metadata = constructMetadata({
  title: "Werkgebied rond Barneveld",
  description:
    "Puurix verzorgt zakelijke schoonmaak vanuit Barneveld, in Amersfoort, Ede, Veenendaal en de plaatsen tot ongeveer 25 km rondom. Bekijk alle plaatsen.",
  path: "/werkgebied",
});

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://puurix.nl/" },
    { "@type": "ListItem", position: 2, name: "Werkgebied", item: "https://puurix.nl/werkgebied" },
  ],
};

// Kerngebied op afstand van Barneveld (Barneveld eerst); de andere regio's in de oorspronkelijke volgorde.
function slugsVoorCluster(cluster: RegioCluster): string[] {
  if (cluster === "Amersfoort, Barneveld & Gelderse Vallei") return ["barneveld", ...getNearbyCities("barneveld")];
  return Object.keys(regioData).filter((slug) => regioData[slug].cluster === cluster);
}

export default function WerkgebiedPage() {
  const groups: Array<{ cluster: RegioCluster; heading: string }> = [
    { cluster: "Amersfoort, Barneveld & Gelderse Vallei", heading: "Barneveld en omgeving (ongeveer 25 km)" },
    { cluster: "Dordrecht, Drechtsteden & Zuid-Holland Zuid", heading: "Drechtsteden en Zuid-Holland Zuid" },
    { cluster: "Breda, Oosterhout & Noord-Brabant", heading: "Breda, Oosterhout en Noord-Brabant" },
  ];

  return (
    <main className="min-h-screen bg-[#F5F3EE] text-ink">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <section className="bg-[#0B2E27] pb-16 pt-36 text-white sm:pb-20 sm:pt-44">
        <div className="container mx-auto max-w-[1100px] px-6 sm:px-8">
          <nav aria-label="Kruimelpad" className="mb-6 text-xs text-white/60">
            <ol className="flex flex-wrap items-center gap-1.5">
              <li>
                <Link href="/" className="transition-colors hover:text-white">Home</Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-white/85">Werkgebied</li>
            </ol>
          </nav>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#E6D3AC]">Waar we werken</p>
          <h1 className="mt-4 max-w-3xl font-display text-4xl font-medium leading-tight sm:text-6xl">Schoonmaak in Barneveld en omgeving</h1>
          <p className="mt-5 max-w-2xl text-lg leading-7 text-white/75">
            Puurix is gevestigd in Barneveld en werkt vooral in de Gelderse Vallei, Amersfoort en de Veluwe-rand, tot ongeveer 25 km rondom. Kies uw plaats voor informatie over onze lokale dienstverlening.
          </p>
        </div>
      </section>
      {groups.map(({ cluster, heading }) => (
      <section key={cluster} className="container mx-auto max-w-[1100px] px-6 py-12 sm:px-8 sm:py-16">
        <h2 className="font-display text-3xl font-medium sm:text-4xl">{heading}</h2>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {slugsVoorCluster(cluster).map((slug) => [slug, regioData[slug]] as const).map(([slug, info]) => (
            <li key={slug}>
              <Link href={`/schoonmaakbedrijf/${slug}`} data-track={`werkgebied_${slug}`} className="group flex h-full min-h-36 flex-col justify-between border border-[#DDD9CC] bg-white p-6 transition-colors hover:border-accent">
                <span>
                  <span className="block text-xl font-semibold text-ink">Schoonmaak in {formatCityName(slug)}</span>
                  <span className="mt-2 block text-sm leading-6 text-stone-600">{info.omgeving.length > 0 ? `Ook in ${info.omgeving.slice(0, 3).join(", ")}` : "Vraag naar de mogelijkheden in de omgeving."}</span>
                </span>
                <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-accent">Bekijk de regio <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
      ))}
      <section className="border-t border-[#DDD9CC] bg-white">
        <div className="container mx-auto max-w-[1100px] px-6 py-14 sm:px-8">
          <h2 className="font-display text-3xl font-medium sm:text-4xl">Staat uw plaats er niet bij?</h2>
          <p className="mt-4 max-w-2xl text-base leading-7 text-stone-600">
            Vanuit Barneveld werken we ook in kleinere kernen, zoals Voorthuizen, Kootwijkerbroek, Garderen, Stroe en
            Terschuur. Bel ons of vraag een offerte aan, dan laten we weten of uw pand binnen ons werkgebied valt.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <a href={`tel:${company.telephone}`} className="inline-flex min-h-12 items-center justify-center bg-accent px-6 text-sm font-semibold text-white transition-colors hover:bg-accent-hover">
              Bel 06 24 47 31 02
            </a>
            <Link href="/#contact" data-track="werkgebied_offerte" className="inline-flex min-h-12 items-center justify-center border border-[#DDD9CC] px-6 text-sm font-semibold text-ink transition-colors hover:border-accent hover:text-accent">
              Offerte aanvragen
            </Link>
          </div>
        </div>
      </section>
      <Footer />
      <StickyContact />
    </main>
  );
}
