"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { trackConversion } from "@/lib/analytics";
import { Minus, Plus, Home, Sparkles, Phone, ArrowRight } from "lucide-react";
import { trackMetaEvent } from "@/lib/meta-pixel";

// Prijsopbouw en teksten
const ITEMS = [
  { 
    key: "kamer", 
    label: "Kamer (Basis)", 
    desc: "Stofzuigen en dweilen van woon- of slaapkamer.",
    price: 27, 
    vatRate: 0.09, 
    unit: "per kamer" 
  },
  { 
    key: "badkamer", 
    label: "Badkamer (Diep)", 
    desc: "Toilet, douche, wastafel, spiegel, kalk, tegels & dweilen.",
    price: 63, 
    vatRate: 0.09, 
    unit: "vast bedrag" 
  },
  { 
    key: "keuken", 
    label: "Keuken (Basis)", 
    desc: "Aanrecht, kookplaat, wasbak en buitenkant kastjes ontvetten.",
    price: 35, 
    vatRate: 0.09, 
    unit: "vast bedrag" 
  },
  { 
    key: "oven", 
    label: "Oven (Extra)", 
    desc: "Grondige dieptereiniging en ontvetting binnenzijde oven.",
    price: 25, 
    vatRate: 0.09, 
    unit: "per stuk" 
  },
  { 
    key: "koelkast", 
    label: "Koelkast (Extra)", 
    desc: "Dieptereiniging en ontsmetting binnenzijde koelkast.",
    price: 25, 
    vatRate: 0.09, 
    unit: "per stuk" 
  },
  { 
    key: "ramenBinnen", 
    label: "Ramen (Binnen)", 
    desc: "Streeploos wassen van de binnenzijde.",
    price: 3, 
    vatRate: 0.09, 
    unit: "per raam" 
  },
  { 
    key: "ramenBuiten", 
    label: "Ramen (Buiten)", 
    desc: "Buitenzijde wassen (let op: 21% btw tarief).",
    price: 4, 
    vatRate: 0.21, 
    unit: "per raam" 
  },
] as const;

type ItemKey = (typeof ITEMS)[number]["key"];
type Quantities = Record<ItemKey, number>;

const initialQuantities: Quantities = {
  kamer: 2,
  badkamer: 1,
  keuken: 1,
  oven: 0,
  koelkast: 0,
  ramenBinnen: 0,
  ramenBuiten: 0,
};

export const ParticulierCalculator = () => {
  const [quantities, setQuantities] = useState<Quantities>(initialQuantities);

  // Meting: één "calculator_use" per bezoek, zodra iemand de calculator echt gebruikt.
  const isFirstRender = useRef(true);
  const hasTrackedUse = useRef(false);
  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    if (hasTrackedUse.current) return;
    hasTrackedUse.current = true;
    trackConversion("calculator_use", {
      action: "change",
      category: "Rekentool",
      label: "Particulier",
      customData: { page_path: window.location.pathname, space_type: "Particulier" },
    });
  }, [quantities]);

  const updateQty = (key: ItemKey, delta: number) => {
    setQuantities((prev) => ({
      ...prev,
      [key]: Math.max(0, prev[key] + delta),
    }));
  };

  const breakdown = useMemo(() => {
    let subtotalInclVat = 0;
    let vat9 = 0;
    let vat21 = 0;

    for (const item of ITEMS) {
      const qty = quantities[item.key];
      const lineTotal = qty * item.price; 
      if (item.vatRate === 0.09) {
        vat9 += lineTotal - lineTotal / 1.09;
      } else {
        vat21 += lineTotal - lineTotal / 1.21;
      }
      subtotalInclVat += lineTotal;
    }

    return { total: subtotalInclVat, vat9, vat21 };
  }, [quantities]);

  return (
    <div className="bg-white rounded-3xl shadow-premium p-6 md:p-10 border border-stone-100">
      
      <div className="flex items-center gap-3 mb-4">
        <div className="bg-accent/10 p-2.5 rounded-xl text-accent">
          <Home size={24} />
        </div>
        <h2 className="text-2xl font-black text-ink">Stel uw pakket samen</h2>
      </div>
      <p className="text-stone-500 mb-8 text-sm leading-relaxed">
        Geen uurtarief, geen verrassingen. Vink aan wat uw woning nodig heeft en zie direct de vaste prijs inclusief btw.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
        {ITEMS.map((item) => (
          <div key={item.key} className="bg-stone-50/50 border border-stone-200 rounded-2xl p-5 flex flex-col justify-between hover:border-accent/40 transition-colors">
            
            <div className="mb-5">
              <div className="flex justify-between items-start mb-1">
                <h3 className="font-bold text-ink">{item.label}</h3>
                {quantities[item.key] > 0 && (
                  <Sparkles size={14} className="text-accent" />
                )}
              </div>
              <p className="text-xs text-stone-500 min-h-[32px]">{item.desc}</p>
            </div>
            
            <div className="flex items-center justify-between pt-4 border-t border-stone-200/60">
              <div className="flex flex-col">
                <span className="font-black text-ink">€{item.price.toFixed(2).replace(".", ",")}</span>
                <span className="text-[10px] text-stone-400 uppercase tracking-wider">{item.unit}</span>
              </div>
              
              <div className="flex items-center gap-3 shrink-0 bg-white border border-stone-200 rounded-full p-1 shadow-sm">
                <button
                  type="button"
                  onClick={() => updateQty(item.key, -1)}
                  className="w-8 h-8 rounded-full flex items-center justify-center text-stone-600 hover:bg-stone-100 transition-colors disabled:opacity-30"
                  disabled={quantities[item.key] === 0}
                  aria-label={`${item.label} verminderen`}
                >
                  <Minus size={16} />
                </button>
                <span className="w-4 text-center font-bold text-ink" aria-live="polite">{quantities[item.key]}</span>
                <button
                  type="button"
                  onClick={() => updateQty(item.key, 1)}
                  className="w-8 h-8 rounded-full bg-accent text-white flex items-center justify-center hover:bg-accent-hover transition-colors shadow-sm"
                  aria-label={`${item.label} toevoegen`}
                >
                  <Plus size={16} />
                </button>
              </div>
            </div>

          </div>
        ))}
      </div>

      {/* GECOMBINEERDE TOTAAL & CALL TO ACTION SECTIE (Stijl Rekentool) */}
      <div className="mt-8 bg-primary rounded-3xl p-8 md:p-10 text-white shadow-xl flex flex-col justify-center items-center text-center border border-white/10">
        
        {/* 1. TOTAAL PRIJS */}
        <div className="w-full flex items-baseline justify-between mb-4">
          <span className="text-lg font-bold text-white/90">Totaal (incl. btw)</span>
          <div className="flex flex-col items-end">
             <span className="text-4xl font-black text-amber-400 tracking-tight">
               €{breakdown.total.toFixed(2).replace(".", ",")}
             </span>
          </div>
        </div>
        
        {/* 2. BTW SPECIFICATIE */}
        {(breakdown.vat9 > 0 || breakdown.vat21 > 0) && (
          <div className="w-full border-t border-white/10 pt-3 flex justify-between items-center mb-8">
             <span className="text-xs text-white/50 uppercase tracking-widest">Btw specificatie</span>
             <p className="text-xs text-white/60 text-right font-medium">
               €{breakdown.vat9.toFixed(2).replace(".", ",")} (9%)
               {breakdown.vat21 > 0 && ` + €${breakdown.vat21.toFixed(2).replace(".", ",")} (21%)`}
             </p>
          </div>
        )}

        {/* 3. CTA (Als totaal > 0 is) */}
        {breakdown.total > 0 ? (
          <div className="w-full flex flex-col items-center pt-6 border-t border-white/10">
            <h3 className="text-2xl font-bold font-serif mb-3 leading-tight tracking-tight">
              Indicatie aanvragen
            </h3>
            <p className="text-white/70 text-sm leading-relaxed mb-8 max-w-sm">
              Leg vandaag nog de scherpe prijs van <span className="font-bold text-white">€{breakdown.total.toFixed(2).replace(".", ",")}</span> vast in een vrijblijvende offerte.
            </p>

            <a
              href="tel:+31624473102"
              className="w-full max-w-sm"
              onClick={() => trackMetaEvent("Contact", { customData: { content_name: "Particulier Calculator Bel Direct" } })}
            >
              <button className="w-full flex items-center justify-center gap-3 rounded-xl bg-amber-500 px-6 py-4 text-sm font-bold uppercase tracking-widest text-primary shadow-md transition-all hover:bg-amber-400">
                <Phone className="h-4 w-4" />
                Bel Direct: 06 24 47 31 02
              </button>
            </a>

            <a 
              href="https://wa.me/31624473102" 
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 text-sm font-medium text-white/60 hover:text-white transition-colors flex items-center gap-1.5"
              onClick={() => trackMetaEvent("Contact", { customData: { content_name: "Particulier Calculator WhatsApp" } })}
            >
              Liever contact via WhatsApp? <ArrowRight className="h-3.5 w-3.5" />
            </a>
          </div>
        ) : (
          <div className="w-full pt-6 border-t border-white/10 text-center">
            <p className="text-sm font-medium text-white/50">Selecteer minimaal één dienst om aan te vragen.</p>
          </div>
        )}

      </div>

    </div>
  );
};
