import fs from "node:fs";
import path from "node:path";

export type ProjectFoto = { src: string; alt: string };

const AFBEELDING = /\.(jpe?g|png|webp)$/i;

/** Maakt van "02-kamer-na-schoonmaak.jpg" de tekst "Kamer na schoonmaak". */
function altUitBestandsnaam(bestand: string): string {
  const naam = bestand
    .replace(AFBEELDING, "")
    .replace(/^\d+[-_ ]*/, "")
    .replace(/[-_]+/g, " ")
    .trim();
  return naam ? naam.charAt(0).toUpperCase() + naam.slice(1) : "";
}

/**
 * Leest bij het bouwen de foto's uit public/projecten/<slug>/.
 * Geen map of geen foto's: lege lijst (de pagina toont dan alleen tekst).
 */
export function getProjectFotos(slug: string, fallbackAlt: string): ProjectFoto[] {
  const map = path.join(process.cwd(), "public", "projecten", slug);
  let bestanden: string[] = [];
  try {
    bestanden = fs.readdirSync(map).filter((f) => AFBEELDING.test(f)).sort();
  } catch {
    return [];
  }
  return bestanden.map((bestand, i) => ({
    src: `/projecten/${slug}/${encodeURIComponent(bestand)}`,
    alt: altUitBestandsnaam(bestand) || `${fallbackAlt}, foto ${i + 1}`,
  }));
}
