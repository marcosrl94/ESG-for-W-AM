export type ShowcasePreviewKind = "alquid" | "transition" | "csrd";

export type CaseStudy = {
  id: string;
  client: string;
  title: string;
  /** Resumen breve para tarjetas y listados */
  summary: string;
  status: "Cerrado" | "En curso";
  challenge: string;
  approach: string[];
  results: string[];
  capabilities: string[];
  sector: "Entidades financieras" | "Entidades no financieras";
  domain: string;
  /** Vista previa ilustrativa en la sección de casos destacados */
  showcasePreview: ShowcasePreviewKind;
  /** Enlace opcional al catálogo de referencias (misma temática) */
  relatedCredentialSlug?: string;
};

export const FEATURED_CASE_STUDIES: CaseStudy[] = [
  {
    id: "nz-alquid",
    client: "ALQUID · solución Nfq",
    title: "ALQUID Net Zero",
    summary:
      "Plataforma para medir, gobernar y proyectar emisiones financiadas con trazabilidad de datos, escenarios climáticos y reporting ejecutivo para riesgos, ALM y consejo.",
    status: "En curso",
    challenge:
      "Las entidades necesitan una fuente única y auditable de emisiones financiadas, conectada con el balance y con capacidad de simular escenarios y planes de transición sin depender de hojas de cálculo frágiles ni ciclos de reporting lentos.",
    approach: [
      "Automatización del cálculo y del linaje de datos desde sistemas fuente hasta métricas de cartera y contrapartida.",
      "Proyección bajo escenarios de referencia (p. ej. NGFS) e integración con supuestos de negocio y ALM.",
      "Capas de explotación para riesgos, finanzas y dirección: KPIs, presupuestos de carbono y seguimiento de objetivos.",
      "Despliegue junto a equipos de datos y TI con gobierno del dato y controles reutilizables en auditoría y supervisor.",
    ],
    results: [
      "Reducción del tiempo de cierre de métricas de emisiones financiadas y mayor consistencia entre geografías y unidades de negocio.",
      "Base común para reporting climático, stress tests y conversaciones con inversores y regulador.",
      "Habilitación de analítica «what-if» sobre nuevas originaciones y mix de cartera.",
    ],
    capabilities: ["Finance & Risk", "Tecnología", "Sostenibilidad"],
    sector: "Entidades financieras",
    domain: "Net Zero & ESG Risks",
    showcasePreview: "alquid",
  },
  {
    id: "sf-transition",
    client: "Banca internacional · referencia representativa",
    title: "Transition Finance Frameworks",
    summary:
      "Diseño y despliegue de un marco de financiación de transición alineado con mercado y regulación: elegibles, sectores hard-to-abate, tecnologías y criterios de divulgación.",
    status: "Cerrado",
    challenge:
      "Canalizar financiación hacia actividades y clientes en descarbonización, con criterios técnicos defendibles ante mercado, supervisor y estándares voluntarios, integrando taxonomía, DNSH y expectativas de inversores institucionales.",
    approach: [
      "Definición de actividades y tecnologías elegibles con mapeo a taxonomía de la UE y referencias de peers y otras jurisdicciones.",
      "Guías de identificación de finanzas de transición para uso interno y externo, con trazabilidad y controles.",
      "Alineación con compromisos Net Zero de la entidad y con sendas sectoriales; coordinación con riesgos y origen.",
      "Homogeneización de validación y marcaje entre países y unidades de negocio; repositorios de evidencias.",
    ],
    results: [
      "Marco operativo para originación, comité y reporting de operaciones de transición.",
      "Mejor comparabilidad entre geografías y menor fricción en validación de proyectos y clientes elegibles.",
      "Documentación lista para mercado (framework, reportes) y para integración en sistemas de marcaje.",
    ],
    capabilities: ["Sostenibilidad", "Finance & Risk"],
    sector: "Entidades financieras",
    domain: "Sustainable Finance",
    showcasePreview: "transition",
    relatedCredentialSlug: "frameworks-transition-finance-frameworks",
  },
  {
    id: "rc-csrd",
    client: "Gran empresa cotizada · referencia representativa",
    title: "Reporte CSRD (ESRS)",
    summary:
      "Acompañamiento integral hacia el informe de sostenibilidad bajo CSRD: doble materialidad, datos ESRS, gobierno y preparación para aseguramiento.",
    status: "En curso",
    challenge:
      "Cumplir con CSRD y ESRS integrando finanzas, operaciones y sostenibilidad en un único relato verificable, con datos fiables por tema ambiental y social y gobierno que aguante auditoría y expectativas del mercado de capitales.",
    approach: [
      "Diseño del proceso de doble materialidad (IROs) y priorización de temas ESRS acordes al sector y a la cadena de valor.",
      "Arquitectura de datos y responsables por disclosure; calendario de recogida y controles.",
      "Redacción de borradores por capítulos, alineación con EINF y marcos previos (p. ej. TCFD) y transición hacia reporting electrónico.",
      "Coordinación con verificación independiente: gap analysis, evidencias y respuesta a observaciones.",
    ],
    results: [
      "Mapa claro de requisitos ESRS frente al estado actual y plan de cierre de brechas.",
      "Informe estructurado y datos trazables para consejo, auditor y supervisor.",
      "Base reutilizable para años siguientes y para comunicación con inversores y ratings.",
    ],
    capabilities: ["Sostenibilidad", "Finance & Risk"],
    sector: "Entidades no financieras",
    domain: "Reporting & Corporates",
    showcasePreview: "csrd",
    relatedCredentialSlug: "reporting-acompanamiento-reporte-csrd",
  },
];

export function getFeaturedCaseById(id: string): CaseStudy | undefined {
  return FEATURED_CASE_STUDIES.find((c) => c.id === id);
}
