"use client";

import { useState, useMemo, useEffect, useRef } from "react";
import { trackConversion } from "@/lib/analytics";
import { Calculator, Phone, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { trackMetaEvent } from "@/lib/meta-pixel";

/** contactHref: waar "offerte via het formulier" heen gaat; "#contact" als het formulier op dezelfde pagina staat. */
export const Rekentool = ({ contactHref = "/#contact" }: { contactHref?: string } = {}) => {
  const [spaceType, setSpaceType] = useState<string>("Kantoor");
  const [sqm, setSqm] = useState<number>(250);
  
  // Frequency states
  const [frequency, setFrequency] = useState<string>("Wekelijks");
  const [weeklyDays, setWeeklyDays] = useState<number>(1);

  // Meting: één "calculator_use" per paginabezoek, zodra iemand de rekentool echt gebruikt.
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
      label: spaceType,
      customData: { page_path: window.location.pathname, space_type: spaceType },
    });
  }, [spaceType, sqm, frequency, weeklyDays]);

  // State voor de uitklapbare transparante prijsopbouw
  const [showBreakdown, setShowBreakdown] = useState(false);

  // === HET ECONOMETRISCHE 'TWO-PART TARIFF' ALGORITME ===
  const priceIndication = useMemo(() => {
    // 1. Basis maandtarief per m² (p)
    let ratePerSqmMonth = 0.76; 
    if (spaceType === "Kantoor") ratePerSqmMonth = 0.76;
    else if (spaceType === "Praktijk / Zorginstelling") ratePerSqmMonth = 0.95; 
    else if (spaceType === "Short-stay / Airbnb") ratePerSqmMonth = 1.10;
    else if (spaceType === "Opleveringsschoonmaak") ratePerSqmMonth = 2.00; 
    else ratePerSqmMonth = 0.70;

    // 2. Schaalvoordeel / Volumekorting per m² (V(q))
    let volumeDiscount = 1.0;
    if (sqm >= 500 && sqm < 1000) volumeDiscount = 0.785;  
    else if (sqm >= 1000) volumeDiscount = 0.595;          

    let fixedCost = 0;          // A(f): Vaste setup- en reiskosten
    let effortMultiplier = 1.0; // E(f): Arbeids- en vuilfactor
    let isOneTime = false;

    // 3. Toepassen van de Two-Part Tariff logica per frequentie
    if (frequency === "Eenmalig") {
      isOneTime = true;
      fixedCost = 45; // €45 vaste startkosten voor losse planning, transport en opstart
      // Oplevering = zwaar bouwstaalwerk (1.0). Andere diensten zijn 50% van de maandbasis
      effortMultiplier = spaceType === "Opleveringsschoonmaak" ? 1.0 : 0.50; 
    } 
    else if (frequency === "Maandelijks") {
      fixedCost = 25; // €25 vaste opstartkosten per maand voor onregelmatigheid
      effortMultiplier = 0.40; // 40% van het maandbedrag i.v.m. opgebouwd vuil
    }
    else if (frequency === "Wekelijks") {
      fixedCost = 0; // Routewerk is logistiek geoptimaliseerd
      let frequencyDiscount = 1.0;
      if (weeklyDays === 2) frequencyDiscount = 0.90; 
      else if (weeklyDays === 3) frequencyDiscount = 0.85;
      else if (weeklyDays === 4) frequencyDiscount = 0.80;
      else if (weeklyDays >= 5) frequencyDiscount = 0.75;
      effortMultiplier = weeklyDays * frequencyDiscount;
    } 
    else if (frequency === "Dagelijks") {
      fixedCost = 0;
      effortMultiplier = 5 * 0.75; 
    }

    // 4. Totale normale prijs (Vaste kosten + Variabele kosten)
    let variableCost = sqm * ratePerSqmMonth * volumeDiscount * effortMultiplier;
    let normalPrice = fixedCost + variableCost;
    
    // 5. Handhaaf harde bodemprijzen vóór korting
    if (isOneTime) {
      normalPrice = Math.max(Math.round(normalPrice), 120); 
    } else {
      normalPrice = Math.max(Math.round(normalPrice), 95);  
    }

    return { 
      amount: Math.round(normalPrice),
      period: isOneTime ? "eenmalig" : "per maand",
      hasVolumeDiscount: volumeDiscount < 1.0,
      hasFixedCost: fixedCost > 0
    };
  }, [spaceType, frequency, sqm, weeklyDays]);

  return (
    <section id="rekentool" className="py-24 bg-white relative">
      <div className="container mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/10 bg-primary/5 px-4 py-1.5 text-xs font-bold tracking-wide text-primary uppercase">
            <Calculator className="h-4 w-4" /> Slimme Online Rekentool
          </span>
          <h2 className="text-3xl font-bold tracking-tight text-primary md:text-4xl">
            Direct een <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-slate-500">prijsindicatie.</span>
          </h2>
          <p className="mt-4 text-primary/70 text-lg">
            Bekijk een indicatie op basis van het type ruimte, de oppervlakte en de gewenste frequentie. De offerte na de kennismaking op locatie is leidend.
          </p>
        </div>

        <div className="max-w-5xl mx-auto flex flex-col lg:flex-row gap-8 items-stretch">

          {/* LINKERPANEEL: Inputs */}
          <div className="flex-1 bg-background rounded-3xl p-8 md:p-10 border border-border/50 shadow-sm flex flex-col">

            {/* 1. Type Ruimte */}
            <div className="mb-8">
              <label htmlFor="type-ruimte-rekentool" className="block text-sm font-bold text-primary mb-3 uppercase tracking-wide">
                1. Type ruimte
              </label>
              <select
                id="type-ruimte-rekentool"
                value={spaceType}
                onChange={(e) => setSpaceType(e.target.value)}
                className="w-full bg-white border border-border rounded-xl px-4 py-3.5 text-primary font-medium focus:outline-none focus:ring-2 focus:ring-accent/40 focus:border-accent transition-all appearance-none"
              >
                <option value="Kantoor">Kantoor</option>
                <option value="Praktijk / Zorginstelling">Praktijk / Zorginstelling</option>
                <option value="Short-stay / Airbnb">Short-stay / Airbnb</option>
                <option value="Opleveringsschoonmaak">Opleveringsschoonmaak (Bouw)</option>
                <option value="Anders">Anders</option>
              </select>
            </div>

            {/* 2. Oppervlakte */}
            <div className="mb-8">
              <div className="flex justify-between items-end mb-4">
                <label htmlFor="oppervlakte-rekentool" className="block text-sm font-bold text-primary uppercase tracking-wide">
                  2. Oppervlakte
                </label>
                <span className="text-2xl font-extrabold text-primary">{sqm} m²</span>
              </div>
              <input
                id="oppervlakte-rekentool"
                type="range"
                min="50"
                max="1000"
                step="50"
                value={sqm}
                onChange={(e) => setSqm(Number(e.target.value))}
                className="w-full h-2 bg-border rounded-lg appearance-none cursor-pointer accent-primary"
              />
              <div className="flex justify-between text-xs text-primary/50 mt-2 font-medium">
                <span>50 m²</span>
                <span>1000+ m² (Inclusief volumekorting!)</span>
              </div>
            </div>

            {/* 3. Frequentie */}
            <div className="mb-8">
              <label className="block text-sm font-bold text-primary mb-3 uppercase tracking-wide">
                3. Frequentie
              </label>
              
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {["Eenmalig", "Dagelijks", "Wekelijks", "Maandelijks"].map((freq) => (
                  <div
                    key={freq}
                    onClick={() => setFrequency(freq)}
                    role="button"
                    tabIndex={0}
                    aria-pressed={frequency === freq}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setFrequency(freq);
                      }
                    }}
                    className={`cursor-pointer rounded-xl border px-2 py-3 text-sm text-center font-bold transition-all ${
                      frequency === freq
                        ? "border-accent bg-accent text-white shadow-md"
                        : "border-border bg-white hover:border-primary/30 text-primary"
                    }`}
                  >
                    {freq}
                  </div>
                ))}
              </div>

              <AnimatePresence>
                {frequency === "Wekelijks" && (
                  <motion.div
                    initial={{ opacity: 0, height: 0, marginTop: 0 }}
                    animate={{ opacity: 1, height: "auto", marginTop: 16 }}
                    exit={{ opacity: 0, height: 0, marginTop: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="p-5 bg-primary/5 border border-primary/10 rounded-2xl">
                      <label className="block text-xs font-bold text-primary/70 mb-3 uppercase tracking-wider">
                        Hoeveel dagen per week?
                      </label>
                      <div className="flex flex-wrap gap-2">
                        {[1, 2, 3, 4, 5, 6].map((num) => (
                          <div
                            key={num}
                            onClick={() => setWeeklyDays(num)}
                            role="button"
                            tabIndex={0}
                            aria-pressed={weeklyDays === num}
                            aria-label={`${num} ${num === 1 ? "dag" : "dagen"} per week`}
                            onKeyDown={(e) => {
                              if (e.key === "Enter" || e.key === " ") {
                                e.preventDefault();
                                setWeeklyDays(num);
                              }
                            }}
                            className={`cursor-pointer h-12 w-12 flex items-center justify-center rounded-xl text-sm font-bold transition-all border ${
                              weeklyDays === num
                                ? "bg-accent text-white border-accent shadow-sm"
                                : "bg-white text-primary border-border hover:border-primary/30"
                            }`}
                          >
                            {num}
                          </div>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Live prijsindicatie en prijsopbouw */}
            <div className="mt-auto pt-6 border-t border-border/50">
              <div className="bg-white border border-amber-200 rounded-2xl p-6 shadow-[0_4px_20px_-4px_rgba(251,191,36,0.2)] relative overflow-hidden">
                
                {/* Gele glow op de achtergrond */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-amber-400/10 blur-3xl rounded-full translate-x-1/2 -translate-y-1/2 pointer-events-none"></div>

                <div className="flex flex-wrap items-center justify-between gap-2 mb-2 relative z-10">
                  <span className="text-sm font-bold text-primary/70 uppercase tracking-widest">
                    {priceIndication.period === "eenmalig" ? "Indicatie eenmalig" : "Indicatie per maand"}
                  </span>
                </div>
                
                <div className="flex items-baseline gap-3 relative z-10">
                  <span className="text-5xl font-extrabold tracking-tighter text-primary">
                    €{priceIndication.amount}
                  </span>
                  {priceIndication.period !== "eenmalig" && (
                    <span className="text-xl font-medium text-primary/70">/ mnd</span>
                  )}
                </div>
                <span className="block text-[10px] font-bold text-primary/40 uppercase tracking-wider mt-1 mb-4 relative z-10">excl. BTW</span>

                {/* Uitklapbare Transparante Prijsopbouw */}
                <button
                  onClick={() => setShowBreakdown(!showBreakdown)}
                  className="text-xs font-bold text-accent hover:text-accent/80 transition-colors flex items-center gap-1.5 relative z-10"
                >
                  {showBreakdown ? "Verberg prijsopbouw" : "Bekijk transparante prijsopbouw"}
                  <motion.svg 
                    animate={{ rotate: showBreakdown ? 180 : 0 }} 
                    className="w-3 h-3" 
                    fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                  </motion.svg>
                </button>

                <AnimatePresence>
                  {showBreakdown && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden relative z-10"
                    >
                      <div className="pt-4 mt-4 border-t border-amber-100/50 space-y-2 text-xs">
                        {priceIndication.hasFixedCost && (
                          <div className="flex justify-between text-primary/70">
                            <span>Vaste opstart- en reiskosten</span>
                            <span>Inbegrepen</span>
                          </div>
                        )}
                        <div className="flex justify-between text-primary/70">
                          <span>Indicatie ({sqm} m² - {spaceType})</span>
                          <span>€{priceIndication.amount}</span>
                        </div>
                        
                        {priceIndication.hasVolumeDiscount && (
                          <div className="flex justify-between text-green-600 font-medium">
                            <span>✓ Volumekorting geactiveerd</span>
                            <span>Toegepast</span>
                          </div>
                        )}

                        <div className="flex justify-between text-primary font-black pt-2 border-t border-border">
                          <span>Totaal {priceIndication.period}</span>
                          <span>€{priceIndication.amount}</span>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

              </div>
            </div>

          </div>

          {/* RECHTERPANEEL: Bel-CTA */}
          <div className="lg:w-2/5 bg-primary rounded-3xl p-8 md:p-10 text-white shadow-sm relative flex flex-col justify-center items-center text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white/10 text-amber-400 mb-6">
              <Phone className="h-7 w-7" />
            </div>
            <p className="text-[11px] font-extrabold text-white/50 uppercase tracking-[0.2em] mb-4">
              Direct actie
            </p>
            <h3 className="text-2xl font-bold font-serif mb-3 leading-tight tracking-tight">
              Offerte op basis van deze indicatie
            </h3>
            <p className="text-white/70 text-sm leading-relaxed mb-8">
              Gebruik de indicatie van <span className="font-bold text-white">€{priceIndication.amount} {priceIndication.period === "eenmalig" ? "eenmalig" : "per maand"}</span> als uitgangspunt voor een vrijblijvende offerte.
            </p>

            <a
              href="tel:+31624473102"
              className="group w-full flex items-center justify-center gap-3 rounded-xl bg-amber-500 px-6 py-4 text-sm font-bold uppercase tracking-widest text-primary shadow-md transition-all hover:bg-amber-400"
              onClick={() => trackMetaEvent("Contact", { customData: { content_name: "Rekentool Bel Direct" } })}
            >
              <Phone className="h-4 w-4" />
              Bel Direct: 06 24 47 31 02
            </a>

            <a
              href={contactHref}
              data-track="rekentool_offerte_formulier"
              className="mt-4 text-sm font-medium text-white/60 hover:text-white transition-colors flex items-center gap-1.5"
            >
              Liever een offerte via het formulier? <ArrowRight className="h-3.5 w-3.5" />
            </a>
          </div>

        </div>
      </div>
    </section>
  );
};
