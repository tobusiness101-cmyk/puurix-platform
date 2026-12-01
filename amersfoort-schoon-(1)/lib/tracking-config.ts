// Alle meet-ID's op één plek.
// Google Ads: Doelen → Conversies → <conversie> → "Google-tag" → event snippet.
// De waarde van 'send_to' is "<ADS_ID>/<label>".

export const GA4_ID = "G-L4GV9859J5";
export const ADS_ID = "AW-18359048213";

export const ADS_CONVERSION_LABELS = {
  /** "Offerteaanvraag website" — telt op /bedankt na een verzonden offerteformulier. */
  lead: "W3HuCPbL1MIdEJWwo7JE",
  /** "Klik telefoon" — telt bij een klik op een tel:-link, waar dan ook op de site. */
  phone: "JQS1CLma1cIdEJWwo7JE",
  /** "Klik WhatsApp" — telt bij een klik op een wa.me-/WhatsApp-link, waar dan ook op de site. */
  whatsapp: "Z6gdCLzo1MIdEJWwo7JE",
} as const;

export const CLARITY_ID = "yicfm7kwkq";
export const CONSENT_KEY = "puurix_consent";
