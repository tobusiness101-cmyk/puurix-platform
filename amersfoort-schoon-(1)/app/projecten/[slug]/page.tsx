import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, MapPin, Quote } from "lucide-react";
import { constructMetadata, fitTitle } from "@/lib/seo";
import { Footer } from "@/components/Footer";
import { StickyContact } from "@/components/StickyContact";
import { QuoteCalculator } from "@/components/QuoteCalculator";
import { getProject, projecten } from "@/lib/projecten";
import { getProjectFotos } from "@/lib/projectFotos";
import { company } from "@/lib/company";

// Alleen de projecten uit lib/projecten.ts; andere adressen geven een 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return projecten.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const project = getProject(params.slug);
  if (!project) return {};
  const fotos = getProjectFotos(project.slug, project.titel);
  return constructMetadata({
    title: fitTitle(project.titel, `${project.dienst} in ${project.plaats}`),
    description: project.samenvatting,
    path: `/projecten/${project.slug}`,
    ...(fotos[0] ? { image: fotos[0].src } : {}),
  });
}

export default function ProjectPage({ params }: { params: { slug: string } }) {
  const project = getProject(params.slug);
  if (!project) notFound();
  const fotos = getProjectFotos(project.slug, project.titel);
  const url = `https://puurix.nl/projecten/${project.slug}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: project.titel,
        description: project.samenvatting,
        mainEntityOfPage: url,
        inLanguage: "nl-NL",
        ...(fotos.length > 0 ? { image: fotos.map((f) => `https://puurix.nl${f.src}`) } : {}),
        author: { "@type": "Organization", name: company.name, url: company.url },
        publisher: {
          "@type": "Organization",
          name: company.name,
          logo: { "@type": "ImageObject", url: "https://puurix.nl/logo.jpg" },
        },
        about: { "@type": "Service", name: project.dienst, url: `https://puurix.nl${project.dienstHref}` },
        contentLocation: { "@type": "Place", name: project.plaats },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://puurix.nl/" },
          { "@type": "ListItem", position: 2, name: "Projecten", item: "https://puurix.nl/projecten" },
          { "@type": "ListItem", position: 3, name: project.titel, item: url },
        ],
      },
    ],
  };

  return (
    <main className="min-h-screen bg-[#F5F3EE] text-ink">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />

      {/* HERO */}
      <section className="bg-[#0B2E27] pb-16 pt-36 text-white sm:pb-20 sm:pt-44">
        <div className="container mx-auto max-w-[1100px] px-6 sm:px-8">
          <nav aria-label="Kruimelpad" className="mb-6 text-xs text-white/60">
            <ol className="flex flex-wrap items-center gap-1.5">
              <li>
                <Link href="/" className="transition-colors hover:text-white">Home</Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link href="/projecten" className="transition-colors hover:text-white">Projecten</Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-white/85">{project.plaats}</li>
            </ol>
          </nav>
          <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#E6D3AC]">
            <MapPin className="h-4 w-4" /> {project.dienst} • {project.plaats}
          </p>
          <h1 className="mt-4 max-w-4xl font-display text-4xl font-medium leading-tight sm:text-5xl">{project.titel}</h1>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-white/80">{project.intro}</p>
        </div>
      </section>

      {/* FOTO'S (alleen als ze in public/projecten/<slug>/ staan) */}
      {fotos.length > 0 && (
        <section className="border-b border-[#DDD9CC] bg-white py-14 sm:py-16">
          <div className="container mx-auto max-w-[1100px] px-6 sm:px-8">
            <h2 className="sr-only">Foto&apos;s van het project</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              {fotos.map((foto, i) => (
                <figure key={foto.src} className={i === 0 && fotos.length % 2 === 1 ? "sm:col-span-2" : ""}>
                  <div className="relative aspect-[4/3] overflow-hidden border border-[#DDD9CC] bg-[#F5F3EE]">
                    <Image
                      src={foto.src}
                      alt={foto.alt}
                      fill
                      sizes="(min-width: 1100px) 540px, (min-width: 640px) 50vw, 100vw"
                      className="object-cover"
                      priority={i === 0}
                    />
                  </div>
                  <figcaption className="mt-2 text-sm text-stone-600">{foto.alt}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* WAT WE DEDEN */}
      <section className="py-16 sm:py-20">
        <div className="container mx-auto grid max-w-[1100px] gap-12 px-6 sm:px-8 lg:grid-cols-2">
          <div>
            <h2 className="text-3xl font-medium sm:text-4xl">Wat we hebben gedaan</h2>
            <ul className="mt-6 space-y-3">
              {project.werkzaamheden.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-1 shrink-0 text-accent" size={20} />
                  <span className="font-medium text-stone-700">{item}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3 text-sm">
              <Link href={project.dienstHref} className="inline-flex items-center gap-2 font-semibold text-accent hover:underline">
                Meer over {project.dienst.toLowerCase()} <ArrowRight className="h-4 w-4" />
              </Link>
              {project.plaatsHref && (
                <Link href={project.plaatsHref} className="inline-flex items-center gap-2 font-semibold text-accent hover:underline">
                  Schoonmaak in {project.plaats} <ArrowRight className="h-4 w-4" />
                </Link>
              )}
            </div>
          </div>

          {project.review && (
            <figure className="h-fit border border-[#DDD9CC] bg-white p-8">
              <Quote aria-hidden="true" className="h-8 w-8 text-accent" />
              <blockquote className="mt-4 text-lg leading-8 text-ink">&ldquo;{project.review.tekst}&rdquo;</blockquote>
              <figcaption className="mt-5 text-sm text-stone-600">
                <span className="font-semibold text-ink">{project.review.naam}</span>, {project.review.rol}
              </figcaption>
            </figure>
          )}
        </div>
      </section>

      {/* ZAKELIJK: dezelfde dienst voor bedrijven, met plaats- en dienstlinks */}
      {project.zakelijk && (
        <section className="border-t border-[#DDD9CC] bg-white py-16 sm:py-20">
          <div className="container mx-auto max-w-[1100px] px-6 sm:px-8">
            <h2 className="max-w-3xl text-3xl font-medium sm:text-4xl">{project.zakelijk.kop}</h2>
            {project.zakelijk.tekst.map((alinea) => (
              <p key={alinea.slice(0, 40)} className="mt-5 max-w-3xl text-base leading-7 text-stone-600">
                {alinea}
              </p>
            ))}
            <div className="mt-8 flex flex-wrap gap-2.5">
              {project.zakelijk.links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="border border-[#DDD9CC] bg-[#F5F3EE] px-4 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-accent hover:text-accent"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <QuoteCalculator defaultType={project.formulierType} />
      <Footer />
      <StickyContact />
    </main>
  );
}
