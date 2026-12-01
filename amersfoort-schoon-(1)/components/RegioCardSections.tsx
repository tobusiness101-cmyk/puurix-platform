import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import type { RegioPageOverride } from "@/lib/regio-overrides";

export function RegioTrustPoints({ points, center = false }: { points: string[]; center?: boolean }) {
  return (
    <ul
      className={`mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold text-white/90 ${center ? "justify-center" : ""}`}
    >
      {points.map((point) => (
        <li key={point} className="inline-flex items-center gap-2">
          <Check className="h-4 w-4 shrink-0 text-[#E6D3AC]" />
          {point}
        </li>
      ))}
    </ul>
  );
}

export function RegioCardSections({
  sections,
}: {
  sections: NonNullable<RegioPageOverride["cardSections"]>;
}) {
  return (
    <>
      {sections.map((section, i) => (
        <section
          key={section.heading}
          id={section.id}
          className={`scroll-mt-28 border-b border-[#DDD9CC] py-16 sm:py-20 ${i % 2 === 0 ? "bg-white" : "bg-[#F5F3EE]"}`}
        >
          <div className="container mx-auto max-w-[1150px] px-6 sm:px-8">
            <div className="max-w-3xl">
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-accent">
                {section.eyebrow}
              </span>
              <h2 className="mt-3 text-3xl font-medium text-ink sm:text-4xl">{section.heading}</h2>
              {section.intro && (
                <p className="mt-4 text-base leading-7 text-stone-600">{section.intro}</p>
              )}
            </div>

            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {section.cards.map((card) => {
                const content = (
                  <>
                    <h3 className="text-lg font-semibold text-ink">{card.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-stone-600">{card.body}</p>
                    {card.href && (
                      <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-accent">
                        Meer informatie <ArrowRight className="h-4 w-4" />
                      </span>
                    )}
                  </>
                );
                const cardClass = `block border border-[#DDD9CC] p-6 ${i % 2 === 0 ? "bg-[#F5F3EE]" : "bg-white"}`;
                return card.href ? (
                  <Link
                    key={card.title}
                    href={card.href}
                    className={`${cardClass} transition-colors hover:border-accent`}
                  >
                    {content}
                  </Link>
                ) : (
                  <article key={card.title} className={cardClass}>
                    {content}
                  </article>
                );
              })}
            </div>
          </div>
        </section>
      ))}
    </>
  );
}
