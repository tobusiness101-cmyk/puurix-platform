import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { constructMetadata } from "@/lib/seo";
import { Footer } from "@/components/Footer";
import { StickyContact } from "@/components/StickyContact";
import { projecten } from "@/lib/projecten";
import { getProjectFotos } from "@/lib/projectFotos";

export const metadata = constructMetadata({
  title: "Projecten en referenties",
  description:
    "Projecten van Puurix in Barneveld, Lunteren en omgeving: groepsaccommodaties, woningen, kantoren en opleveringen, met ervaringen van opdrachtgevers.",
  path: "/projecten",
});

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://puurix.nl/" },
    { "@type": "ListItem", position: 2, name: "Projecten", item: "https://puurix.nl/projecten" },
  ],
};

export default function ProjectenPage() {
  // Kerngebied rond Barneveld eerst.
  const lijst = [...projecten].sort((a, b) => Number(b.kerngebied) - Number(a.kerngebied));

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
              <li aria-current="page" className="text-white/85">Projecten</li>
            </ol>
          </nav>
          <h1 className="max-w-3xl font-display text-4xl font-medium leading-tight sm:text-6xl">Projecten en referenties</h1>
          <p className="mt-5 max-w-2xl text-lg leading-7 text-white/75">
            Een greep uit het werk van Puurix, van groepsaccommodaties in Lunteren tot woningen en kantoren.
          </p>
        </div>
      </section>

      <section className="container mx-auto max-w-[1100px] px-6 py-16 sm:px-8 sm:py-20">
        <ul className="grid gap-6 sm:grid-cols-2">
          {lijst.map((project) => {
            const foto = getProjectFotos(project.slug, project.titel)[0];
            return (
              <li key={project.slug}>
                <Link
                  href={`/projecten/${project.slug}`}
                  data-track={`project_${project.slug}`}
                  className="group flex h-full flex-col border border-[#DDD9CC] bg-white transition-colors hover:border-accent"
                >
                  {foto && (
                    <div className="relative aspect-[16/10] overflow-hidden bg-[#F5F3EE]">
                      <Image src={foto.src} alt={foto.alt} fill sizes="(min-width: 640px) 50vw, 100vw" className="object-cover" />
                    </div>
                  )}
                  <div className="flex flex-1 flex-col p-6">
                    <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-accent">
                      <MapPin className="h-4 w-4" /> {project.plaats} • {project.dienst}
                    </span>
                    <h2 className="mt-3 text-xl font-semibold text-ink">{project.titel}</h2>
                    <p className="mt-2 text-sm leading-6 text-stone-600">{project.samenvatting}</p>
                    <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-accent">
                      Bekijk het project <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>
      <Footer />
      <StickyContact />
    </main>
  );
}
