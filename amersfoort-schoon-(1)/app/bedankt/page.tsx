"use client";

import { useEffect } from "react";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { reportAdsConversion } from "@/lib/analytics";

export default function BedanktPage() {
  useEffect(() => {
    // Alleen tellen na een echt verzonden formulier, niet bij een los bezoek of herladen.
    const submitted = sessionStorage.getItem("puurix_lead_submitted");
    if (submitted !== "true") return;
    sessionStorage.removeItem("puurix_lead_submitted");
    reportAdsConversion("lead");
  }, []);

  return (
    <section className="min-h-[80vh] py-24 bg-muted flex items-center justify-center">
      <div className="container mx-auto px-6 md:px-12 flex justify-center">
        <div className="flex flex-col items-center text-center p-12 bg-white rounded-3xl shadow-premium max-w-2xl w-full border border-border/50">
          <CheckCircle2 className="h-16 w-16 text-green-500 mb-6" />
          <h1 className="text-3xl font-bold text-primary mb-4">Aanvraag ontvangen</h1>
          <p className="text-primary/70 text-lg mb-10 leading-relaxed">
            Bedankt voor uw interesse in Puurix. Wij hebben uw gegevens in goede orde ontvangen en nemen binnen 24 uur contact met u op.
          </p>
          <p className="text-primary/60 text-sm mb-8">
            Liever meteen even overleggen? Bel ons op{" "}
            <a href="tel:+31624473102" className="font-semibold text-accent underline">06 24 47 31 02</a>.
          </p>
          <Link 
            href="/"
            className="bg-accent text-white font-bold py-3 px-8 rounded-full shadow-md hover:shadow-lg hover:bg-accent/90 transition-all uppercase tracking-widest text-sm"
          >
            Terug naar home
          </Link>
        </div>
      </div>
    </section>
  );
}
