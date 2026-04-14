/** Fuente: documento interno «Credenciales ESG Nfq» (extracción texto ene. 2026). Lentes normalizados (sin marcadores anónimos). */
export type CredentialEntry = {
  lens: string;
  title: string;
  /** Título completo tal como en la ficha (lente + mandato). */
  full: string;
  /** Sobrescribe solo la vista en listado/ficha; no modificar title/full si hay enlaces o matching PDF. */
  listTitle?: string;
  listFull?: string;
  listSummary?: string;
};

export const CREDENTIALS_META = {
  documentTitle: "Credenciales ESG Nfq",
  updatedLabel: "Enero 2026",
  /** Fichas únicas identificadas en el extracto (título tipo «Lente - Mandato»). */
  cataloguedReferences: 105,
} as const;

/** Conteo por etiqueta de lente (post-normalización). */
export const CREDENTIALS_BY_LENS: Record<string, number> = {
  "Climate Risk Integration": 2,
  "Climate Risk Management": 6,
  DNSH: 1,
  "ESG Data": 8,
  Frameworks: 19,
  Marcaje: 19,
  "Mecanismos de financiación": 1,
  "Net Zero": 14,
  "Portfolio Alignment": 1,
  Reporting: 35,
};

export const CREDENTIAL_CATALOG: CredentialEntry[] = [
  {
    lens: "Marcaje",
    title: "Salesforce ESG KPI",
    full: "Marcaje - Salesforce ESG KPI",
    listTitle: "CLAN - Repositorio de KPI",
  },
  { lens: "Marcaje", title: "Sistema de marcaje ESG", full: "Marcaje - Sistema de marcaje ESG" },
  { lens: "Frameworks", title: "Estándar de Financiación Sostenible", full: "Frameworks - Estándar de Financiación Sostenible" },
  { lens: "Frameworks", title: "Bolsa de Horas (FEI y Marco Interno de Fin. Sost.)", full: "Frameworks - Bolsa de Horas (FEI y Marco Interno de Fin. Sost.)" },
  { lens: "Marcaje", title: "Marcaje de Operaciones CIB", full: "Marcaje - Marcaje de Operaciones CIB" },
  { lens: "DNSH", title: "CRR3 CIB", full: "DNSH - CRR3 CIB" },
  { lens: "Frameworks", title: "Transition Finance Frameworks", full: "Frameworks - Transition Finance Frameworks" },
  { lens: "Marcaje", title: "Panel validación ESG", full: "Marcaje - Panel validación ESG" },
  { lens: "Reporting", title: "Stress Climático: Modelos y Plantillas EBA", full: "Reporting - Stress Climático: Modelos y Plantillas EBA" },
  { lens: "Reporting", title: "Stress Climático: REA, Validaciones & FLAGs", full: "Reporting - Stress Climático: REA, Validaciones & FLAGs" },
  {
    lens: "Marcaje",
    title: "Buffer de elegibilidad: depósitos ofrecidos y disponibles",
    full: "Marcaje - Buffer de elegibilidad: depósitos ofrecidos y disponibles",
  },
  { lens: "Marcaje", title: "Marcaje y estrategia de selección (AGRO)", full: "Marcaje - Marcaje y estrategia de selección (AGRO)" },
  {
    lens: "Reporting",
    title: "ESG Reporting (GRT)",
    full: "Reporting - ESG Reporting (GRT)",
    listTitle: "ESG Reporting (Granular Reporting Tool)",
  },
  {
    lens: "Reporting",
    title: "MiFID & SFDR",
    full: "Reporting - MiFID & SFDR",
    listTitle: "Integración datos ESG cumpliendo con MiFID & SFDR",
  },
  {
    lens: "Frameworks",
    title: "Políticas de Exclusión y producto sostenible",
    full: "Frameworks - Políticas de Exclusión y producto sostenible",
    listTitle: "Políticas de Exclusión y diseño de producto sostenible",
  },
  {
    lens: "Frameworks",
    title: "Inversión Guía Sostenible",
    full: "Frameworks - Inversión Guía Sostenible",
    listTitle: "Análisis de datos y cumplimiento de Inversión Sostenible",
  },
  {
    lens: "Marcaje",
    title: "Integración sostenibilidad MV",
    full: "Marcaje - Integración sostenibilidad MV",
    listTitle: "Integración Sostenibilidad de productos de seguros",
  },
  { lens: "Marcaje", title: "Análisis de proveedores e integración de PIAs en Renta Variable", full: "Marcaje - Análisis de proveedores e integración de PIAs en Renta Variable" },
  {
    lens: "Marcaje",
    title: "Integración de datos ESG NMIP",
    full: "Marcaje - Integración de datos ESG NMIP",
    listTitle: "Integración datos ESG en sistemas",
  },
  { lens: "Reporting", title: "Alineamiento con la EAA Fase I", full: "Reporting - Alineamiento con la EAA Fase I" },
  { lens: "Reporting", title: "Alineamiento con la EAA Fase II", full: "Reporting - Alineamiento con la EAA Fase II" },
  { lens: "Marcaje", title: "Exclusión en cartera financiación", full: "Marcaje - Exclusión en cartera financiación" },
  { lens: "Marcaje", title: "Preparación de las EETs", full: "Marcaje - Preparación de las EETs" },
  {
    lens: "Marcaje",
    title: "Integración Informacional + Objetivos inversión sostenible",
    full: "Marcaje - Integración Informacional + Objetivos inversión sostenible",
    listTitle:
      "Integración datos ESG en Informacional y definición de objetivos de inversión sostenible",
  },
  { lens: "Marcaje", title: "SFCSaaS", full: "Marcaje - SFCSaaS" },
  { lens: "Frameworks", title: "Taxonomía interna para EEFF", full: "Frameworks - Taxonomía interna para EEFF" },
  { lens: "Marcaje", title: "Proyecto sectorial de ratings ESG", full: "Marcaje - Proyecto sectorial de ratings ESG" },
  { lens: "Reporting", title: "Implementación MiFID ESG", full: "Reporting - Implementación MiFID ESG" },
  { lens: "Frameworks", title: "Asistencia técnica finanzas sostenibles", full: "Frameworks - Asistencia técnica finanzas sostenibles" },
  { lens: "Frameworks", title: "One-off Ibéricos de Arauzo", full: "Frameworks - One-off Ibéricos de Arauzo" },
  { lens: "Marcaje", title: "Reporting CIB", full: "Marcaje - Reporting CIB" },
  { lens: "Reporting", title: "ESG Program - SCIB US", full: "Reporting - ESG Program - SCIB US" },
  { lens: "Reporting", title: "Adaptación a la normativa de sostenible (Luxemburgo y Portugal)", full: "Reporting - Adaptación a la normativa de sostenible (Luxemburgo y Portugal)" },
  { lens: "Reporting", title: "Apoyo SIX (CIB BBVA)", full: "Reporting - Apoyo SIX (CIB BBVA)" },
  {
    lens: "Net Zero",
    title: "Motor de emisiones",
    full: "Net Zero - Motor de emisiones",
    listTitle: "Motor de cálculo de emisiones financiadas",
  },
  { lens: "Net Zero", title: "Proyecto sectorial de descarbonización", full: "Net Zero - Proyecto sectorial de descarbonización" },
  { lens: "Net Zero", title: "Proyecto sectorial de Huella", full: "Net Zero - Proyecto sectorial de Huella" },
  { lens: "Marcaje", title: "Sustainability Business Development CIB", full: "Marcaje - Sustainability Business Development CIB" },
  { lens: "Frameworks", title: "Carbon Markets", full: "Frameworks - Carbon Markets" },
  { lens: "Net Zero", title: "Bolsa de Horas", full: "Net Zero - Bolsa de Horas" },
  { lens: "Net Zero", title: "Acompañamiento One off fit for 55 (EBA)", full: "Net Zero - Acompañamiento One off fit for 55 (EBA)" },
  { lens: "Net Zero", title: "Revisión Ejercicio Descarbonización", full: "Net Zero - Revisión Ejercicio Descarbonización" },
  { lens: "Net Zero", title: "Cálculo de HdC y objetivos de descarbonización", full: "Net Zero - Cálculo de HdC y objetivos de descarbonización" },
  { lens: "Net Zero", title: "Descarbonización y Data", full: "Net Zero - Descarbonización y Data" },
  { lens: "Net Zero", title: "Riesgo ambiental y descarbonización", full: "Net Zero - Riesgo ambiental y descarbonización" },
  { lens: "Net Zero", title: "Huella operacional", full: "Net Zero - Huella operacional" },
  { lens: "Net Zero", title: "Objetivos de descarbonización", full: "Net Zero - Objetivos de descarbonización" },
  { lens: "Net Zero", title: "Sendas de Descarbonización", full: "Net Zero - Sendas de Descarbonización" },
  { lens: "Net Zero", title: "ALQUID Net Zero", full: "Net Zero - ALQUID Net Zero" },
  { lens: "Reporting", title: "Cross Border", full: "Reporting - Cross Border" },
  { lens: "Reporting", title: "Alineamiento con la EAA", full: "Reporting - Alineamiento con la EAA" },
  { lens: "Frameworks", title: "Taxonomía", full: "Frameworks - Taxonomía" },
  { lens: "Mecanismos de financiación", title: "Smart Cities", full: "Mecanismos de financiación - Smart Cities" },
  { lens: "Frameworks", title: "Second Party Opinion (SPO)", full: "Frameworks - Second Party Opinion (SPO)" },
  { lens: "Frameworks", title: "Dashboard ESG", full: "Frameworks - Dashboard ESG" },
  { lens: "Reporting", title: "ESG Reporting", full: "Reporting - ESG Reporting" },
  { lens: "Reporting", title: "EINF 2021 y Estrategia", full: "Reporting - EINF 2021 y Estrategia" },
  { lens: "Reporting", title: "EINF 2022 y CSRD", full: "Reporting - EINF 2022 y CSRD" },
  { lens: "Reporting", title: "EINF 2023 orientado a CSRD", full: "Reporting - EINF 2023 orientado a CSRD" },
  { lens: "Reporting", title: "Taxonomía", full: "Reporting - Taxonomía" },
  { lens: "Reporting", title: "Elaboración Ley 7 /2021 y TCFD", full: "Reporting - Elaboración Ley 7 /2021 y TCFD" },
  { lens: "Reporting", title: "EINF 2022/2023", full: "Reporting - EINF 2022/2023" },
  { lens: "Reporting", title: "Informe de sostenibilidad CSRD", full: "Reporting - Informe de sostenibilidad CSRD" },
  { lens: "Reporting", title: "Análisis de Materialidad y Acompañamiento ESG", full: "Reporting - Análisis de Materialidad y Acompañamiento ESG" },
  { lens: "Reporting", title: "Huella de Carbono y Ciclo de Vida", full: "Reporting - Huella de Carbono y Ciclo de Vida" },
  { lens: "Reporting", title: "Análisis de Doble Materialidad", full: "Reporting - Análisis de Doble Materialidad" },
  { lens: "Reporting", title: "Alineamiento con la Taxonomía", full: "Reporting - Alineamiento con la Taxonomía" },
  { lens: "Reporting", title: "Reporting Índices ESG", full: "Reporting - Reporting Índices ESG" },
  { lens: "Reporting", title: "Cuantificación de impacto socioeconómico", full: "Reporting - Cuantificación de impacto socioeconómico" },
  { lens: "Reporting", title: "Acompañamiento Reporte CSRD", full: "Reporting - Acompañamiento Reporte CSRD" },
  { lens: "Reporting", title: "Assessment & Benchmarking", full: "Reporting - Assessment & Benchmarking" },
  { lens: "Reporting", title: "Riesgo climático: stress test", full: "Reporting - Riesgo climático: stress test" },
  { lens: "Reporting", title: "Integración ESG en Supply Chain", full: "Reporting - Integración ESG en Supply Chain" },
  {
    lens: "ESG Data",
    title: "Climate Risk Programme — WS5 Data and MI",
    full: "ESG Data - Climate Risk Programme — WS5 Data and MI",
    listTitle: "Gestión de datos para el control de riesgos climáticos (WS5 Data and MI)",
  },
  {
    lens: "Climate Risk Management",
    title: "Climate Risk Programme — WS4 Compliance & Legal",
    full: "Climate Risk Management - Climate Risk Programme — WS4 Compliance & Legal",
    listTitle: "Integración de riesgos climáticos en el SLB Compliance Framework",
  },
  { lens: "Frameworks", title: "Marisa (CIB BBVA)", full: "Frameworks - Marisa (CIB BBVA)" },
  {
    lens: "Climate Risk Management",
    title: "PACTA",
    full: "Climate Risk Management - PACTA",
    listTitle: "Motor de seguimiento climático - PACTA",
  },
  {
    lens: "ESG Data",
    title: "Inteligencia Artificial Generativa",
    full: "ESG Data - Inteligencia Artificial Generativa",
    listTitle: "Inteligencia Artificial Generativa para la Gestión de Riesgos",
  },
  {
    lens: "Climate Risk Management",
    title: "Sistema Integrado Riesgos Climáticos (CRIS)",
    full: "Climate Risk Management - Sistema Integrado Riesgos Climáticos (CRIS)",
  },
  {
    lens: "Portfolio Alignment",
    title: "What-if Scenario Analysis (PA WIF)",
    full: "Portfolio Alignment - What-if Scenario Analysis (PA WIF)",
    listTitle: "Simulador de Impacto Climático para la Aprobación de Activos (PAWIF)",
  },
  {
    lens: "Climate Risk Integration",
    title: "TRi HTR & Generic",
    full: "Climate Risk Integration - TRi HTR & Generic",
    listTitle:
      "Estrategia de Transición: Clasificación de Riesgo Crítico, Adaptación y Clientes Genéricos",
  },
  {
    lens: "Climate Risk Integration",
    title: "Analytics | C&E Risks",
    full: "Climate Risk Integration - Analytics | C&E Risks",
    listTitle: "Gestión integral de riesgos climáticos (Analytics I C&E Risks)",
  },
  {
    lens: "ESG Data",
    title: "Repositorio ESG Cliente (Toolkit)",
    full: "ESG Data - Repositorio ESG Cliente (Toolkit)",
    listTitle: "Repositorio datos ESG Cliente (Toolkit)",
  },
  { lens: "ESG Data", title: "GDO - ESG Assessment", full: "ESG Data - GDO - ESG Assessment" },
  { lens: "ESG Data", title: "GDO - Asset Repository", full: "ESG Data - GDO - Asset Repository" },
  {
    lens: "Marcaje",
    title: "Helena VDC: sostenibilidad dentro de la plataforma",
    full: "Marcaje - Helena VDC: sostenibilidad dentro de la plataforma",
  },
  { lens: "Marcaje", title: "Clasificador de operaciones", full: "Marcaje - Clasificador de operaciones" },
  { lens: "Reporting", title: "Impacto socioeconómico y ambiental", full: "Reporting - Impacto socioeconómico y ambiental" },
  { lens: "Frameworks", title: "Formación ESG", full: "Frameworks - Formación ESG" },
  { lens: "Reporting", title: "Evaluación de la cadena de suministro", full: "Reporting - Evaluación de la cadena de suministro" },
  { lens: "Frameworks", title: "Formación ESG a la Comisión", full: "Frameworks - Formación ESG a la Comisión" },
  { lens: "Reporting", title: "Preparedness review para la certificación ISO 14001", full: "Reporting - Preparedness review para la certificación ISO 14001" },
  { lens: "Climate Risk Management", title: "Solución de parametría — WATER", full: "Climate Risk Management - Solución de parametría — WATER" },
  { lens: "Climate Risk Management", title: "Solución de parametría — Energy", full: "Climate Risk Management - Solución de parametría — Energy" },
  { lens: "Net Zero", title: "Estudio de la huella de carbono", full: "Net Zero - Estudio de la huella de carbono" },
  { lens: "ESG Data", title: "Captura de métricas ESG", full: "ESG Data - Captura de métricas ESG" },
  { lens: "Marcaje", title: "Marcaje y estrategia de selección", full: "Marcaje - Marcaje y estrategia de selección" },
  { lens: "Frameworks", title: "Implementación de framework de sostenibilidad", full: "Frameworks - Implementación de framework de sostenibilidad" },
  { lens: "ESG Data", title: "Transformación digital", full: "ESG Data - Transformación digital" },
  { lens: "Frameworks", title: "Agile y gestión del cambio", full: "Frameworks - Agile y gestión del cambio" },
  { lens: "Frameworks", title: "Consultoría de procesos", full: "Frameworks - Consultoría de procesos" },
  { lens: "Frameworks", title: "PMO y oficina digital", full: "Frameworks - PMO y oficina digital" },
  { lens: "Reporting", title: "Gestión de residuos", full: "Reporting - Gestión de residuos" },
  {
    lens: "Reporting",
    title: "Alineamiento con TCFD",
    full: "Reporting - Alineamiento con TCFD",
    listTitle: "Alineamiento Ambiental de infraestructuras con TCFD",
  },
  { lens: "Climate Risk Management", title: "Riesgos ambientales", full: "Climate Risk Management - Riesgos ambientales" },
];

/**
 * Entidades financieras con logos vectoriales en `/public/logos/`.
 * Marcas registradas de sus titulares; vectores tomados de Wikimedia Commons (dominio público / licencias indicadas allí).
 */
export type EntidadFinancieraShowcase = { name: string; logoSrc?: string };

/** Texto de apoyo bajo la banda de presencia en clientes (AM / WM / plataformas / depositaría). */
export const CLIENT_PRESENCE_TAGLINE =
  "Trayectoria en entornos de gestoras, distribución, depositaría y plataformas de inversión.";

/**
 * Banda curada: prioriza AM, distribución y servicios al inversor; sin muro de logos.
 */
export const ENTIDADES_FINANCIERAS_SHOWCASE: EntidadFinancieraShowcase[] = [
  { name: "BBVA · Asset Management & Global Wealth", logoSrc: "/logos/fin-bbva.svg" },
  { name: "Allfunds", logoSrc: "/logos/fin-allfunds.svg" },
  { name: "CACEIS Investor Services", logoSrc: "/logos/fin-caceis.svg" },
  { name: "Santander Asset Management", logoSrc: "/logos/fin-santander.svg" },
  { name: "Ibercaja", logoSrc: "/logos/fin-ibercaja.svg" },
  { name: "Banca March", logoSrc: "/logos/fin-banca-march.svg" },
  { name: "March Vida" },
  { name: "March AM", logoSrc: "/logos/fin-march-am.svg" },
  { name: "Cajamar" },
  { name: "BNP Paribas" },
  { name: "Mapfre" },
  { name: "Santalucía" },
];

/** Fuera de banca: solo vectores cercanos a gestión de activos / vehículos. */
export type ClienteCorporativoShowcase = { name: string; logoSrc?: string };

export const CLIENTES_CORPORATIVOS_SHOWCASE: ClienteCorporativoShowcase[] = [
  { name: "Private equity & infra", logoSrc: "/logos/corp-pe-infra.svg" },
  { name: "Fondos y gestoras independientes", logoSrc: "/logos/corp-fondos-gestoras.svg" },
];
