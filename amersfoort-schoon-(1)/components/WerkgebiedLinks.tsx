import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";

// Plaatsen binnen ongeveer 25 km van Barneveld, op volgorde van zoekvolume.
// Bron: OpenSEO/DataForSEO, december 2026 ("schoonmaakbedrijf" + "schoonmaak" + plaatsnaam).
const plaatsen = [
  { naam: "Barneveld", slug: "barneveld", note: "o.a. De Harselaar" },
  { naam: "Amersfoort", slug: "amersfoort" },
  { naam: "Veenendaal", slug: "veenendaal" },
  { naam: "Ede", slug: "ede" },
  { naam: "Lunteren", slug: "lunteren" },
  { naam: "Harderwijk", slug: "harderwijk" },
  { naam: "Zeist", slug: "zeist" },
  { naam: "Nijkerk", slug: "nijkerk", note: "en Hoevelaken" },
  { naam: "Wageningen", slug: "wageningen" },
  { naam: "Ermelo", slug: "ermelo" },
  { naam: "Putten", slug: "putten" },
  { naam: "Soest", slug: "soest" },
  { naam: "Leusden", slug: "leusden" },
  { naam: "Scherpenzeel", slug: "scherpenzeel" },
  { naam: "Woudenberg", slug: "woudenberg" },
];

const kantoorLinks = [
  { naam: "Barneveld", slug: "barneveld" },
  { naam: "Amersfoort", slug: "amersfoort" },
  { naam: "Ede", slug: "ede" },
  { naam: "Veenendaal", slug: "veenendaal" },
];

export const WerkgebiedLinks = () => (
  <section id="werkgebied" className="scroll-mt-28 border-t border-[#DDD9CC] bg-[#F5F3EE] py-20">
    <div className="container mx-auto max-w-[1150px] px-6 sm:px-8">
      <div className="max-w-3xl">
        <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-accent">
          <MapPin className="h-4 w-4" /> Werkgebied
        </span>
        <h2 className="mt-3 text-3xl font-medium text-ink sm:text-4xl">
          Schoonmaakbedrijf in Barneveld en 25 km rondom
        </h2>
        <p className="mt-4 text-base leading-7 text-stone-600">
          Puurix is gevestigd in Barneveld. We werken voor bedrijven in de gemeente Barneveld, van De Harselaar tot
          Voorthuizen, Kootwijkerbroek en Garderen, en in de plaatsen eromheen: van Amersfoort en Ede tot de Veluwe-rand.
        </p>
      </div>

      <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {plaatsen.map(({ naam, slug, note }) => (
          <li key={slug}>
            <Link
              href={`/schoonmaakbedrijf/${slug}`}
              className="group flex items-center justify-between border border-[#DDD9CC] bg-white px-5 py-4 text-sm font-semibold text-ink transition-colors hover:border-accent hover:text-accent"
            >
              <span>
                Schoonmaakbedrijf {naam}
                {note && <span className="ml-1.5 font-normal text-stone-500">({note})</span>}
              </span>
              <ArrowRight className="h-4 w-4 shrink-0 text-accent transition-transform group-hover:translate-x-1" />
            </Link>
          </li>
        ))}
      </ul>

      <div className="mt-8 flex flex-col gap-4 border-t border-[#DDD9CC] pt-6 text-sm sm:flex-row sm:items-center sm:justify-between">
        <p className="text-stone-600">
          Kantoorschoonmaak in{" "}
          {kantoorLinks.map(({ naam, slug }, i) => (
            <span key={slug}>
              <Link href={`/kantoorschoonmaak/${slug}`} className="font-semibold text-accent hover:underline">
                {naam}
              </Link>
              {i < kantoorLinks.length - 2 ? ", " : i === kantoorLinks.length - 2 ? " en " : ""}
            </span>
          ))}
        </p>
        <Link href="/werkgebied" className="inline-flex items-center gap-2 font-semibold text-accent hover:underline">
          Bekijk alle plaatsen <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  </section>
);
