/**
 * Cribado AM según Excel «Credenciales - ESG Capabilities AM» (solo filas Incorporar = OK).
 * La vista estándar del catálogo muestra únicamente estas referencias; el resto sigue disponible con filtro «Todas».
 */

export const AM_CAPABILITIES_EXCEL_ALLOWED_FULLS = [
  "Marcaje - Salesforce ESG KPI",
  "Reporting - ESG Reporting (GRT)",
  "Reporting - MiFID & SFDR",
  "Frameworks - Políticas de Exclusión y producto sostenible",
  "Frameworks - Inversión Guía Sostenible",
  "Marcaje - Integración sostenibilidad MV",
  "Marcaje - Análisis de proveedores e integración de PIAs en Renta Variable",
  "Marcaje - Integración de datos ESG NMIP",
  "Marcaje - Preparación de las EETs",
  "Marcaje - Integración Informacional + Objetivos inversión sostenible",
  "Marcaje - Proyecto sectorial de ratings ESG",
  "Reporting - Implementación MiFID ESG",
  "Reporting - Adaptación a la normativa de sostenible (Luxemburgo y Portugal)",
  "Net Zero - Motor de emisiones",
  "Net Zero - Proyecto sectorial de descarbonización",
  "Net Zero - Revisión Ejercicio Descarbonización",
  "Net Zero - Cálculo de HdC y objetivos de descarbonización",
  "Net Zero - Riesgo ambiental y descarbonización",
  "Net Zero - Objetivos de descarbonización",
  "Net Zero - Sendas de Descarbonización",
  "Net Zero - ALQUID Net Zero",
  "Reporting - Alineamiento con la Taxonomía",
  "Reporting - Alineamiento con TCFD",
  "ESG Data - Climate Risk Programme — WS5 Data and MI",
  "Climate Risk Management - Climate Risk Programme — WS4 Compliance & Legal",
  "Climate Risk Management - PACTA",
  "ESG Data - Inteligencia Artificial Generativa",
  "Portfolio Alignment - What-if Scenario Analysis (PA WIF)",
  "Climate Risk Integration - TRi HTR & Generic",
  "Climate Risk Integration - Analytics | C&E Risks",
  "ESG Data - GDO - ESG Assessment",
  "ESG Data - GDO - Asset Repository",
  "ESG Data - Repositorio ESG Cliente (Toolkit)",
  "Climate Risk Management - Sistema Integrado Riesgos Climáticos (CRIS)",
  "Marcaje - Helena VDC: sostenibilidad dentro de la plataforma",
] as const;

const ALLOWED = new Set<string>(AM_CAPABILITIES_EXCEL_ALLOWED_FULLS);

export function isCredentialInAmCapabilitiesExcelAllowlist(full: string): boolean {
  return ALLOWED.has(full);
}
