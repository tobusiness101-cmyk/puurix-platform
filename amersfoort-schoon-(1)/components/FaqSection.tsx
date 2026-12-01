import { ChevronDown } from "lucide-react";

export type FaqItem = { question: string; answer: string };

/**
 * Veelgestelde vragen met <details>: werkt zonder JavaScript en de antwoorden
 * staan in de HTML, zodat zoekmachines ze kunnen lezen.
 */
export function FaqSection({ heading, faqs, id = "faq" }: { heading: string; faqs: FaqItem[]; id?: string }) {
  return (
    <section id={id} className="scroll-mt-28 border-t border-[#DDD9CC] bg-white py-20 sm:py-24">
      <div className="container mx-auto max-w-4xl px-6 sm:px-8">
        <span className="text-xs font-bold uppercase tracking-[0.18em] text-accent">Veelgestelde vragen</span>
        <h2 className="mt-3 text-3xl font-medium text-ink sm:text-4xl">{heading}</h2>
        <div className="mt-8 divide-y divide-[#DDD9CC] border-y border-[#DDD9CC]">
          {faqs.map((faq) => (
            <details key={faq.question} className="group py-5">
              <summary className="flex cursor-pointer list-none items-start justify-between gap-6 text-lg font-semibold text-ink [&::-webkit-details-marker]:hidden">
                <h3 className="text-lg font-semibold">{faq.question}</h3>
                <ChevronDown
                  aria-hidden="true"
                  className="mt-1 h-5 w-5 shrink-0 text-accent transition-transform group-open:rotate-180"
                />
              </summary>
              <p className="mt-3 max-w-3xl text-base leading-7 text-stone-600">{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
