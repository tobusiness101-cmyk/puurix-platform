import type { MetadataRoute } from "next";
import { getServiceRegioSlugs, regioData } from "@/lib/regios";
import { projecten as projectData } from "@/lib/projecten";
import { HORECA_REGIOS } from "@/lib/createRegioPage";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://puurix.nl";
  // Geen datum van de build meer: die vertelde Google bij elke deploy dat álle
  // pagina's gewijzigd waren. Zonder lastModified beslist Google zelf.
  const lastModified = undefined;

  // Alle actieve steden/regio's uit lib/regios.ts (Amersfoort/Barneveld e.o. en Noord-Brabant)
  const regios = Object.keys(regioData);

  // Diensten landingspagina's
  const dienstPaginas = [
    "kantoorschoonmaak",
    "opleveringsschoonmaak",
    "short-stay",
    "medische-schoonmaak",
  ];

  // Vaste landingspagina's met gerichte prioriteit
  const vasteUrls: MetadataRoute.Sitemap = [
    { url: `${baseUrl}/werkgebied`, lastModified, priority: 0.9 },
    { url: `${baseUrl}/glazenwassen`, lastModified, priority: 0.9 },
    { url: `${baseUrl}/projecten`, lastModified, priority: 0.7 },
    { url: `${baseUrl}/gevelreiniging`, lastModified, priority: 0.9 },
    { url: `${baseUrl}/zakelijke-tarieven`, lastModified, priority: 0.8 },
    { url: `${baseUrl}/kennisbank/horeca-en-scholen-schoonmaak`, lastModified, priority: 0.7 },
    ...HORECA_REGIOS.map((slug) => ({ url: `${baseUrl}/horeca-schoonmaak/${slug}`, lastModified, priority: 0.8 })),
    { url: `${baseUrl}/particuliere-schoonmaak`, lastModified, priority: 0.8 },
    { url: `${baseUrl}/algemene-voorwaarden`, lastModified, priority: 0.3 },
    { url: `${baseUrl}/privacybeleid`, lastModified, priority: 0.3 },
  ];

  // Projecten / referenties (lib/projecten.ts)
  const projecten = projectData.map((p) => p.slug);

  // 1. Hoofdpagina's per dienst (/[dienst])
  const dienstUrls: MetadataRoute.Sitemap = dienstPaginas.map((slug) => ({
    url: `${baseUrl}/${slug}`,
    lastModified,
    priority: 0.9,
  }));

  // 2. Regio overzichtspagina's (/schoonmaakbedrijf/[regio])
  const regioUrls: MetadataRoute.Sitemap = regios.map((regio) => ({
    url: `${baseUrl}/schoonmaakbedrijf/${regio}`,
    lastModified,
    priority: 0.85,
  }));

  // 3. Verrijkte B2B Dienst + Regio combinaties (/[dienst]/[regio])
  // Alleen plaatsen met een eigen pagina voor die dienst (SERVICE_PAGES in lib/regios.ts).
  const dienstRegioUrls: MetadataRoute.Sitemap = dienstPaginas.flatMap((dienst) =>
    getServiceRegioSlugs(dienst).map((regio) => ({
      url: `${baseUrl}/${dienst}/${regio}`,
      lastModified,
      priority: 0.8,
    }))
  );

  // 4. Project pagina's (/projecten/[slug])
  const projectUrls: MetadataRoute.Sitemap = projecten.map((slug) => ({
    url: `${baseUrl}/projecten/${slug}`,
    lastModified,
    priority: 0.6,
  }));

  return [
    {
      url: baseUrl,
      lastModified,
      priority: 1.0,
    },
    ...dienstUrls,
    ...vasteUrls,
    ...regioUrls,
    ...dienstRegioUrls,
    ...projectUrls,
  ];
}