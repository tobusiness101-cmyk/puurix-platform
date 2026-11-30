"use client";

import { ADS_CONVERSION_LABELS, ADS_ID, CONSENT_KEY } from "@/lib/tracking-config";

declare global {
  interface Window {
    gtag?: (...args: any[]) => void;
    dataLayer?: unknown[];
  }
}

interface AnalyticsPayload {
  action: string;
  category?: string;
  label?: string;
  value?: number;
  customData?: Record<string, unknown>;
}

function hasConsent(): boolean {
  try {
    return window.localStorage.getItem(CONSENT_KEY) === "accepted";
  } catch {
    return false;
  }
}

/** Wacht kort tot gtag geladen is (de tags laden pas na toestemming). */
function whenGtagReady(run: (gtag: NonNullable<Window["gtag"]>) => void, timeoutMs = 5000) {
  const started = Date.now();
  const tick = () => {
    if (window.gtag) return run(window.gtag);
    if (Date.now() - started < timeoutMs) window.setTimeout(tick, 150);
  };
  tick();
}

/** GA4-gebeurtenis (alleen met toestemming). */
export function trackConversion(eventName: string, payload: AnalyticsPayload) {
  if (typeof window === "undefined" || !hasConsent()) return;
  whenGtagReady((gtag) =>
    gtag("event", eventName, {
      value: payload.value ?? 0,
      event_category: payload.category ?? "Conversion",
      event_label: payload.label ?? eventName,
      ...(payload.customData ?? {}),
    }),
  );
}

/** Google Ads-conversie (alleen met toestemming en als het label is ingevuld). */
export function reportAdsConversion(kind: keyof typeof ADS_CONVERSION_LABELS) {
  if (typeof window === "undefined" || !hasConsent()) return;
  const label = ADS_CONVERSION_LABELS[kind];
  if (!label) return;
  whenGtagReady((gtag) => gtag("event", "conversion", { send_to: `${ADS_ID}/${label}` }));
}
