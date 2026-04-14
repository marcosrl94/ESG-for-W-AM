/**
 * Taxonomía de portabilidad del extracto global de credenciales (complementa el lente y el ámbito de servicio).
 * - amCore: foco gestión de activos / producto / reporting de vehículo.
 * - transversal: reutilizable fuera de AM (p. ej. CSRD, materialidad, supply chain).
 * - anclajeEntidad: en UI «Otras referencias» — mandatos muy ligados a circuitos o marcos propios de una entidad (CIB, etc.).
 */

import { isCredentialInAmCapabilitiesExcelAllowlist } from "./credentialAmCapabilitiesScreening";

export type CredentialReutilizacion = "amCore" | "transversal" | "anclajeEntidad";

/** Filtro del listado: «default» oculta la categoría «Otras referencias» (núcleo AM + transversales). */
export type CatalogReuseFilterId =
  | "default"
  | "all"
  | "clave"
  | "amCore"
  | "transversal"
  | "anclajeEntidad";

export const CATALOG_REUSE_FILTER_OPTIONS: {
  id: CatalogReuseFilterId;
  label: string;
  hint?: string;
}[] = [
  {
    id: "default",
    label: "Vista estándar",
    hint: "Referencias seleccionadas para capacidades AM (cribado Excel); sin «Otras referencias»",
  },
  { id: "all", label: "Todas", hint: "Incluye también «Otras referencias»" },
  { id: "clave", label: "Referencias clave", hint: "Curadas y alineadas con casos destacados" },
  { id: "amCore", label: "Núcleo AM" },
  { id: "transversal", label: "Transversales" },
  {
    id: "anclajeEntidad",
    label: "Otras referencias",
    hint: "Mandatos con fuerte anclaje a entidad (CIB, circuitos o marcos muy propios)",
  },
];

/** Mandatos corporativos / asesoría genérica portables (antes excluidos solo por no ser AM). */
const TRANSVERSAL_FULLS = new Set<string>([
  "Frameworks - Second Party Opinion (SPO)",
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
  "Reporting - Elaboración Ley 7 /2021 y TCFD",
  "Reporting - Cuantificación de impacto socioeconómico",
  "Net Zero - Huella operacional",
  "Net Zero - Estudio de la huella de carbono",
  "Frameworks - Formación ESG",
  "Frameworks - Formación ESG a la Comisión",
  "Frameworks - Implementación de framework de sostenibilidad",
  "Frameworks - Agile y gestión del cambio",
  "Frameworks - Consultoría de procesos",
  "Frameworks - PMO y oficina digital",
]);

/** CIB, marcos con nombre de entidad o circuitos mayor bank-specific. */
const ANCLAJE_FULLS = new Set<string>([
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
  "Frameworks - One-off Ibéricos de Arauzo",
  "Frameworks - Marisa (CIB BBVA)",
  "Reporting - Cross Border",
  "Net Zero - Bolsa de Horas",
  "ESG Data - Transformación digital",
]);

const EINF_LINE = /^Reporting - EINF\b/;

export function getCredentialReutilizacion(full: string): CredentialReutilizacion {
  if (ANCLAJE_FULLS.has(full)) return "anclajeEntidad";
  if (TRANSVERSAL_FULLS.has(full)) return "transversal";
  if (EINF_LINE.test(full)) return "transversal";
  return "amCore";
}

/** Referencias destacadas (alineadas con `relatedCredentialSlug` en casos destacados donde aplica). */
const REFERENCIA_CLAVE_FULLS = new Set<string>([
  "Marcaje - Integración de datos ESG NMIP",
  "Marcaje - Preparación de las EETs",
  "Frameworks - Políticas de Exclusión y producto sostenible",
  "Marcaje - Análisis de proveedores e integración de PIAs en Renta Variable",
  "Climate Risk Management - Sistema Integrado Riesgos Climáticos (CRIS)",
  "Reporting - Implementación MiFID ESG",
]);

export function isReferenciaClaveByFull(full: string): boolean {
  return REFERENCIA_CLAVE_FULLS.has(full);
}

export function isCredentialInDefaultCatalogView(full: string): boolean {
  if (!isCredentialInAmCapabilitiesExcelAllowlist(full)) return false;
  return getCredentialReutilizacion(full) !== "anclajeEntidad";
}

/** Etiqueta corta para badges en listado. */
export function getReutilizacionBadgeLabel(r: CredentialReutilizacion): string {
  switch (r) {
    case "amCore":
      return "Núcleo AM";
    case "transversal":
      return "Transversal";
    case "anclajeEntidad":
      return "Otras referencias";
  }
}
