// Alle meet-ID's op één plek.
// Google Ads: Doelen → Conversies → <conversie> → "Google-tag" → event snippet.
// De waarde van 'send_to' is "<ADS_ID>/<label>".

export const GA4_ID = "G-L4GV9859J5";
export const ADS_ID = "AW-18359048213";

export const ADS_CONVERSION_LABELS = {
  /** "Offerteaanvraag website" — telt op /bedankt na een verzonden offerteformulier. */
  lead: "W3HuCPbL1MIdEJWwo7JE",
  /** Nog niet aangemaakt in Google Ads. Vul het label in zodra de conversie "Klik telefoon" bestaat. */
  phone: "",
  /** Nog niet aangemaakt in Google Ads. Vul het label in zodra de conversie "Klik WhatsApp" bestaat. */
  whatsapp: "",
} as const;

export const CLARITY_ID = "yicfm7kwkq";
export const CONSENT_KEY = "puurix_consent";
