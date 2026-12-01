import { Sparkles } from "lucide-react";

// Concrete punten die Puurix kan waarmaken (bevestigd 1 dec 2026), in plaats van algemene opvultekst.
// Concurrenten noemen vooral certificaten, jaren in bedrijf en reviewscores; dit zijn de punten waarin Puurix
// concreet is.
const punten = [
  "Vast team, ook bij ziekte",
  "Reactie binnen 24 uur",
  "Kennismaking op locatie",
  "Gevestigd in Barneveld",
  "Schoonmaak buiten werktijd",
  "Glazenwassen en gevelreiniging in één hand",
];

function Spoor({ verborgen = false }: { verborgen?: boolean }) {
  return (
    <div
      aria-hidden={verborgen || undefined}
      className="animate-marquee flex min-w-full shrink-0 items-center justify-around gap-12 px-6"
    >
      {punten.map((punt) => (
        <div key={punt} className="flex items-center gap-12">
          <span className="whitespace-nowrap font-serif text-lg font-medium tracking-wide text-white/90 md:text-xl">
            {punt}
          </span>
          <Sparkles aria-hidden="true" className="h-5 w-5 text-accent" />
        </div>
      ))}
    </div>
  );
}

export const TrustMarquee = () => (
  // Twee identieke sporen achter elkaar, zodat de band zonder hapering doorloopt.
  <div className="group relative flex overflow-hidden border-y border-white/10 bg-primary py-4">
    <Spoor />
    <Spoor verborgen />
  </div>
);
