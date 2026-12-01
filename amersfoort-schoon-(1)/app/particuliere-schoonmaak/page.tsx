import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Footer } from "@/components/Footer";
import { ParticulierCalculator } from "@/components/ParticulierCalculator";
import { constructMetadata } from "@/lib/seo";

export const metadata = constructMetadata({
  title: "Particuliere schoonmaak: bereken uw prijs",
  description:
    "Bereken direct de prijs voor particuliere schoonmaak in Barneveld en omgeving. Vaste prijzen per onderdeel in plaats van een uurtarief.",
  path: "/particuliere-schoonmaak",
});

const included = [
  "Grondige reiniging op maat",
  "Vaste, betrouwbare schoonmaker",
  "Flexibel in te plannen",
  "Professionele schoonmaakmiddelen",
];

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://puurix.nl/" },
    { "@type": "ListItem", position: 2, name: "Particuliere schoonmaak", item: "https://puurix.nl/particuliere-schoonmaak" },
  ],
};

export default function ParticuliereSchoonmaakPage() {
  return (
    <div className="min-h-screen bg-stone-50">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      {/* HERO */}
      <section className="relative pt-32 pb-16 lg:pt-40 lg:pb-20 bg-primary text-white">
        <div className="container mx-auto px-6 max-w-4xl text-center">
          <nav aria-label="Kruimelpad" className="mb-6 text-xs text-white/60">
            <ol className="flex flex-wrap items-center justify-center gap-1.5">
              <li>
                <Link href="/" className="transition-colors hover:text-white">Home</Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-white/85">Particuliere schoonmaak</li>
            </ol>
          </nav>
          <span className="inline-block py-1 px-3 rounded-full bg-accent/20 text-accent text-sm font-bold tracking-wider uppercase mb-6 border border-accent/30">
            Particuliere Schoonmaak
          </span>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-6 leading-tight">
            Particuliere schoonmaak met <span className="text-accent">een vaste prijs</span>
          </h1>
          <p className="text-lg text-white/80 leading-relaxed max-w-2xl mx-auto">
            Geen uurtarief waarbij u nooit weet wat de rekening wordt. Stel hieronder samen wat uw woning in
            Barneveld of omgeving nodig heeft en zie meteen de vaste prijs.
          </p>
        </div>
      </section>

      {/* CALCULATOR */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-6 max-w-2xl">
          <ParticulierCalculator />

          <div className="bg-white rounded-2xl shadow-premium p-6 md:p-10 mt-8">
            <h2 className="font-bold text-ink mb-4">Altijd inbegrepen</h2>
            <ul className="space-y-3">
              {included.map((item) => (
                <li key={item} className="flex items-center gap-3 text-stone-600">
                  <CheckCircle2 className="text-accent shrink-0" size={20} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8">
              <Link
                href="/#contact"
                data-track="particulier_contact"
                className="w-full bg-accent hover:bg-accent-hover text-white font-bold py-4 px-8 rounded-full transition-colors flex items-center justify-center gap-2"
              >
                Contact opnemen <ArrowRight size={20} />
              </Link>
              <p className="text-center text-sm text-stone-500 mt-4">
                Wekelijkse of tweewekelijkse schoonmaak? Vraag naar onze vaste maandprijs.
              </p>
              <p className="text-center text-sm text-stone-500 mt-2">
                Voorbeeld:{" "}
                <Link href="/projecten/dieptereiniging-woning-barneveld" className="font-semibold text-accent underline">
                  dieptereiniging van een woning in Barneveld
                </Link>
                .
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}