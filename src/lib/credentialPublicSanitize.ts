/**
 * Evita identificar a clientes en textos de fichas mostrados al visitante.
 * Los nombres siguen disponibles en fuentes internas (Excel, extracto), no en la UI pública.
 */

const REPLACEMENTS: [RegExp, string][] = [
  [/\bBBVA\b/gi, "la entidad"],
  [/\bBanca March\b/gi, "la entidad"],
  [/\bMarch AM\b/gi, "la gestora"],
  [/\bMarch Vida\b/gi, "la aseguradora"],
  [/\bBanco Santander\b/gi, "la entidad"],
  [/\bSantander\b(?!\s+Asset)/gi, "la entidad"],
  [/\bBNP\s+Paribas\b/gi, "la entidad"],
  [/\bBNP\s+WM\b/gi, "la entidad"],
  [/\bCajamar\b/gi, "la entidad"],
  [/\bUnicaja\b/gi, "la entidad"],
  [/\bAbanca\b/gi, "la entidad"],
  [/\bBankinter\b/gi, "la entidad"],
  [/\bKutxabank\b/gi, "la entidad"],
  [/\bIbercaja\b/gi, "la entidad"],
  [/\bCEC(?:A)?\b/gi, "el sector financiero"],
  [/\bCIB\s+BBVA\b/gi, "banca de inversión"],
];

export function sanitizeCredentialCopyForPublicDisplay(text: string): string {
  let out = text;
  for (const [re, rep] of REPLACEMENTS) {
    out = out.replace(re, rep);
  }
  return out;
}
