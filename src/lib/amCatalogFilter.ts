import { CREDENTIAL_CATALOG, type CredentialEntry } from "../data/credentials";

/**
 * Referencias del extracto global que no encajan en la propuesta W&AM / gestión de activos
 * (CIB puro, CSRD/EINF corporativo, supply chain, etc.).
 * Las fichas excluidas del listado siguen pudiendo abrirse por URL si existen en el catálogo completo.
 */
const EXCLUDED_CREDENTIAL_FULL = new Set<string>([
  "Marcaje - Marcaje de Operaciones CIB",
  "DNSH - CRR3 CIB",
  "Frameworks - Transition Finance Frameworks",
  "Frameworks - Estándar de Financiación Sostenible",
  "Frameworks - Bolsa de Horas (FEI y Marco Interno de Fin. Sost.)",
  "Marcaje - Buffer de elegibilidad: depósitos ofrecidos y disponibles",
  "Marcaje - Marcaje y estrategia de selección (AGRO)",
  "Marcaje - Exclusión en cartera financiación",
  "Frameworks - Taxonomía interna para EEFF",
  "Marcaje - Reporting CIB",
  "Reporting - ESG Program - SCIB US",
  "Reporting - Apoyo SIX (CIB BBVA)",
  "Marcaje - Sustainability Business Development CIB",
  "Frameworks - Carbon Markets",
  "Mecanismos de financiación - Smart Cities",
  "Frameworks - Second Party Opinion (SPO)",
  "Frameworks - One-off Ibéricos de Arauzo",
  "Frameworks - Asistencia técnica finanzas sostenibles",
  "Reporting - EINF 2021 y Estrategia",
  "Reporting - EINF 2022 y CSRD",
  "Reporting - EINF 2023 orientado a CSRD",
  "Reporting - EINF 2022/2023",
  "Reporting - Informe de sostenibilidad CSRD",
  "Reporting - Análisis de Materialidad y Acompañamiento ESG",
  "Reporting - Huella de Carbono y Ciclo de Vida",
  "Reporting - Análisis de Doble Materialidad",
  "Reporting - Acompañamiento Reporte CSRD",
  "Reporting - Integración ESG en Supply Chain",
  "Reporting - Evaluación de la cadena de suministro",
  "Reporting - Preparedness review para la certificación ISO 14001",
  "Reporting - Gestión de residuos",
  "Reporting - Impacto socioeconómico y ambiental",
  "Frameworks - Marisa (CIB BBVA)",
  "Frameworks - Formación ESG",
  "Frameworks - Formación ESG a la Comisión",
  "Frameworks - Implementación de framework de sostenibilidad",
  "Frameworks - Agile y gestión del cambio",
  "Frameworks - Consultoría de procesos",
  "Frameworks - PMO y oficina digital",
  "Reporting - Cross Border",
  "Net Zero - Huella operacional",
  "Reporting - Elaboración Ley 7 /2021 y TCFD",
  "Reporting - Cuantificación de impacto socioeconómico",
  "Net Zero - Bolsa de Horas",
  "ESG Data - Transformación digital",
  "Net Zero - Estudio de la huella de carbono",
]);

const EXCLUDED_BY_PATTERN: RegExp[] = [/^Reporting - EINF\b/];

export function isCredentialRelevantForAmWmCatalog(c: CredentialEntry): boolean {
  if (EXCLUDED_CREDENTIAL_FULL.has(c.full)) return false;
  if (EXCLUDED_BY_PATTERN.some((re) => re.test(c.full))) return false;
  return true;
}

export function filterCredentialCatalogForAmWm(catalog: CredentialEntry[]): CredentialEntry[] {
  return catalog.filter(isCredentialRelevantForAmWmCatalog);
}

/** Recuento de referencias en la vista AM / WM (tras criba). */
export const AM_WM_CATALOG_REFERENCE_COUNT = filterCredentialCatalogForAmWm(CREDENTIAL_CATALOG).length;
