export type ShowcasePreviewKind =
  | "alquid"
  | "transition"
  | "sfdr"
  | "helena"
  | "piaPortfolio"
  | "climateRisk"
  | "mifid";

export type CaseStudy = {
  id: string;
  client: string;
  title: string;
  summary: string;
  status: "Cerrado" | "En curso";
  challenge: string;
  approach: string[];
  results: string[];
  capabilities: string[];
  sector: "Entidades financieras" | "Entidades no financieras";
  domain: string;
  showcasePreview: ShowcasePreviewKind;
  relatedCredentialSlug?: string;
  heroFlagship?: boolean;
};

export const FEATURED_HERO_CASE_STUDIES: CaseStudy[] = [
  {
    id: "helena-bbva-amgw",
    client: "BBVA Asset Management & Global Wealth",
    title: "Helena VDC: sostenibilidad dentro de la plataforma",
    summary:
      "Participación en la evolución de Helena VDC para incorporar métricas ESG, PIAs calculadas con Riesgos, modelo de despliegue global (España y LATAM) y soporte a compromisos de inversión responsable en BBVA AM&GW —maestro de datos, simulador de fondos, lookthrough, producto global y fondo de terceros, alineados con PRI y objetivos de emisión zero en vehículos.",
    status: "En curso",
    challenge:
      "La plataforma de inversión necesitaba integrar sostenibilidad en el mismo hilo operativo que posición, producto y reporting, sin duplicar fuentes ni romper el modelo de datos entre geografías y mandatos.",
    approach: [
      "Extensión de capacidades ESG en Helena: PIAs con lógica de Riesgos, vistas por ISIN/cartera y trazabilidad hasta maestro.",
      "Modelo de despliegue y holding para métricas coherentes en España y LATAM; exportación de patrones a otras geografías.",
      "Evolución de módulos (lookthrough, producto global, fondo de terceros) y soporte a compromisos globales ligados a PRI y a objetivos de emisión zero en vehículos.",
      "Alineación con capacidades de negocio: simulador de fondos, análisis de competencia y gobierno del dato en la cadena AM.",
    ],
    results: [
      "Funcionalidad ESG embebida en el mismo ciclo que gestión de cartera y producto.",
      "Base común para supervisión, comité y conversación con depositaría y distribución.",
      "Recorrido reutilizable para nuevos mandatos y mercados.",
    ],
    capabilities: ["Asset Management", "Plataforma de inversión", "Datos ESG"],
    sector: "Entidades financieras",
    domain: "Modelo y producto",
    showcasePreview: "helena",
    relatedCredentialSlug: "marcaje-integracion-de-datos-esg-nmip",
    heroFlagship: true,
  },
  {
    id: "am-regulatory-reporting",
    client: "Plataforma de inversión · referencia representativa",
    title: "SFDR, MiFID y EET con aterrizaje operativo",
    summary:
      "Integración de factores ESG en sistemas de producto: encaje entre atributos del vehículo y preferencias de sostenibilidad, captura y evaluación de EETs, y despliegue de requisitos normativos en funcionalidad que usa negocio y tecnología —incluida evaluación de proveedores ESG.",
    status: "En curso",
    challenge:
      "MiFID II/IDD y SFDR deben implementarse en sistemas y controles, no solo en documentación: la misma cifra ha de reproducirse en folleto, EET, herramienta de asesoramiento y auditoría interna.",
    approach: [
      "Mapeo de requisitos a datos, responsables y controles por producto y segmento.",
      "Flujos EET y paquetes precontractuales ligados a la arquitectura de datos y a proveedores.",
      "PAIs e indicadores en herramientas de cartera; pruebas cruzadas folleto–registro–sistemas.",
    ],
    results: [
      "Brechas priorizadas por producto y mercado.",
      "Procesos repetibles para actualizar datos y regenerar entregables.",
      "Base defendible ante distribuidor y supervisor.",
    ],
    capabilities: ["Sostenibilidad", "Finance & Risk", "Producto"],
    sector: "Entidades financieras",
    domain: "Datos y regulación",
    showcasePreview: "sfdr",
    relatedCredentialSlug: "marcaje-preparacion-de-las-eets",
  },
  {
    id: "am-product-governance",
    client: "Gestora internacional · referencia representativa",
    title: "Producto sostenible, llevado a sistema",
    summary:
      "Políticas de exclusión, metodología ESG y marcos de inversión sostenible traducidos en guías de producto, criterios por tipología de vehículo y clasificación coherente con el SFDR vigente (arts. 8/9) y evidencias para comité y canal.",
    status: "Cerrado",
    challenge:
      "Folleto, registro y datos operativos no coincidían en la clasificación de fondos y mandatos; hacía falta un marco gobernado y trazable.",
    approach: [
      "Umbrales y listas conectados a datos disponibles en gestión y riesgo.",
      "Guías de producto y criterios bajo SFDR y gobierno interno.",
      "Puente a maestros y órdenes para que la clase no viva solo en PDF.",
    ],
    results: [
      "Marco operativo para comité de producto y cumplimiento.",
      "Menos fricción entre marketing, registro y cartera.",
      "Evidencias listas para integrar en sistemas.",
    ],
    capabilities: ["Sostenibilidad", "Finance & Risk"],
    sector: "Entidades financieras",
    domain: "Modelo y producto",
    showcasePreview: "transition",
    relatedCredentialSlug: "frameworks-politicas-de-exclusion-y-producto-sostenible",
  },
  {
    id: "am-pias-pais-reporting",
    client: "Gestora / plataforma · referencia representativa",
    title: "PIAs y métricas de cartera con trazabilidad",
    summary:
      "Análisis de cobertura de proveedores, KPIs PIA/PAI, IICs y reporting explotable para priorizar indicadores y mantener linaje de dato desde fuente hasta vista de cartera y GDC.",
    status: "En curso",
    challenge:
      "Los indicadores regulatorios y de negocio se fragmentaban entre hojas, herramientas de cartera y reporting; faltaba priorización y trazabilidad útil para gestión y auditoría.",
    approach: [
      "Diagnóstico de cobertura y calidad por proveedor e instrumento.",
      "Diseño de capas de KPIs PIA/PAI alineadas con cartera y mandatos.",
      "Salidas de reporting reutilizables en comité, riesgos y conversación con depositaría.",
    ],
    results: [
      "Indicadores acotados a lo que la cartera y el mandato pueden sostener.",
      "Menos reconciliaciones manuales entre riesgos y reporting.",
      "Base para ampliar a nuevas exigencias (incl. evolución SFDR) sin rediseñar todo.",
    ],
    capabilities: ["Sostenibilidad", "Datos", "Reporting"],
    sector: "Entidades financieras",
    domain: "Datos y regulación",
    showcasePreview: "piaPortfolio",
    relatedCredentialSlug: "marcaje-analisis-de-proveedores-e-integracion-de-pias-en-renta-variable",
  },
  {
    id: "nz-alquid",
    client: "ALQUID · solución Nfq",
    title: "ALQUID Net Zero",
    summary:
      "Métricas climáticas a nivel posición y cartera con linaje de datos y escenarios: misma cifra para riesgo, reporting y dirección de gestora.",
    status: "En curso",
    challenge:
      "Las gestoras necesitan una fuente única de intensidades y emisiones por ISIN y cartera, sin cierres manuales en paralelo entre equipos.",
    approach: [
      "Cálculo y linaje desde fuentes hasta vista de cartera y benchmark.",
      "Proyección bajo escenarios de referencia (p. ej. NGFS) y reporting interno.",
      "Capas para riesgo y producto: KPIs y seguimiento de objetivos.",
      "Despliegue con datos/TI y controles reutilizables en auditoría.",
    ],
    results: [
      "Definiciones y perimetraje alineados entre unidades.",
      "Base única para reporting climático y análisis de cartera.",
      "What-if sobre composición y supuestos.",
    ],
    capabilities: ["Finance & Risk", "Tecnología", "Sostenibilidad"],
    sector: "Entidades financieras",
    domain: "Cartera y clima",
    showcasePreview: "alquid",
  },
  {
    id: "support-cris-climate-risk",
    client: "Entidad financiera · referencia representativa",
    title: "Riesgo climático integrado en cartera (CRIS)",
    summary:
      "Sistema integrado de riesgos climáticos: escenarios de transición, parametría y capa de explotación sobre carteras de inversión y de crédito, con metodología y herramientas de referencia (p. ej. BlackRock / Aladdin Foresight) donde aplica el encargo.",
    status: "En curso",
    challenge:
      "El riesgo climático debe ser comparable entre riesgo, cartera y reporting, sin múltiples versiones del mismo escenario o del mismo saldo.",
    approach: [
      "Definición de supuestos y escenarios alineados con el marco del cliente y el supervisor.",
      "Integración de modelos y datos en una cadena trazable hasta vista de cartera.",
      "Capa de explotación para comité, gestión de activos y conversación con depositaría.",
    ],
    results: [
      "Un solo marco de escenarios para análisis y seguimiento.",
      "Menos fricción entre riesgos, gestión y reporting.",
      "Base para ampliar cobertura geográfica o de activos sin rediseñar el núcleo.",
    ],
    capabilities: ["Climate risk", "Cartera", "Datos"],
    sector: "Entidades financieras",
    domain: "Cartera y clima",
    showcasePreview: "climateRisk",
    relatedCredentialSlug: "climate-risk-management-sistema-integrado-riesgos-climaticos-cris",
  },
];

export const FEATURED_SUPPORTING_CASE_STUDIES: CaseStudy[] = [
  {
    id: "support-mifid-esg-operativo",
    client: "Gestora internacional · referencia representativa",
    title: "MiFID ESG: de requisito a herramienta operativa",
    summary:
      "Implementación de la dimensión ESG de MiFID en procesos, datos y sistemas de asesoramiento y cumplimiento: preferencias de sostenibilidad conectadas a catálogo, idoneidad y evidencias auditables.",
    status: "Cerrado",
    challenge:
      "La norma exige trazabilidad entre perfil del inversor, recomendación y producto; sin integración, el cumplimiento queda en papel y la distribución en tensión con compliance.",
    approach: [
      "Mapeo de reglas a datos y sistemas (CRM, OMS, herramientas de asesoramiento).",
      "Controles y registros por segmento y canal.",
      "Pruebas cruzadas entre política, folleto y herramientas de venta.",
    ],
    results: [
      "Proceso repetible para actualizar preferencias y producto.",
      "Menos riesgo de desalineación entre canal y cumplimiento.",
      "Evidencias listas para auditoría interna o preguntas de supervisor.",
    ],
    capabilities: ["MiFID", "Producto", "Cumplimiento"],
    sector: "Entidades financieras",
    domain: "Datos y regulación",
    showcasePreview: "mifid",
    relatedCredentialSlug: "reporting-implementacion-mifid-esg",
  },
];

export const FEATURED_CASE_STUDIES: CaseStudy[] = [
  ...FEATURED_HERO_CASE_STUDIES,
  ...FEATURED_SUPPORTING_CASE_STUDIES,
];

export function getFeaturedCaseById(id: string): CaseStudy | undefined {
  return FEATURED_CASE_STUDIES.find((c) => c.id === id);
}
