/**
 * Dimensiones de servicio (pilar + vista global): misma partición en Nuestros servicios (`PillarOffer`) y
 * Casos de éxito / catálogo (`PillarDomainTabs` + filtros).
 *
 * Convención anti-solape:
 * - Todos: solo mapa / cómo leer las pestañas (no repetir textos de los pilares).
 * - Modelo y producto: gobierno, definición de producto, criterios, procesos y plataforma comercial.
 * - Datos y regulación: calidad de datos, reporting, fichas, evidencias y sistemas de cumplimiento.
 * - Cartera y clima: métricas de cartera, clima, escenarios, PIA/PAI y stewardship (no redefinir producto ni reporting).
 */
import type { LucideIcon } from "lucide-react";
import { LayoutGrid, Layers, FileStack, LineChart } from "lucide-react";

/** Claves de ámbito (incl. Todos) para filtros y copy. */
export const CASOS_DOMAIN_KEYS = [
  "Todos",
  "Modelo y producto",
  "Datos y regulación",
  "Cartera y clima",
] as const;

export type CasosDomainKey = (typeof CASOS_DOMAIN_KEYS)[number];

export type CasosPillarTabMeta = {
  domain: CasosDomainKey;
  shortLabel: string;
  Icon: LucideIcon;
};

export const CASOS_PILLAR_TABS: CasosPillarTabMeta[] = [
  { domain: "Todos", shortLabel: "Visión global", Icon: LayoutGrid },
  { domain: "Modelo y producto", shortLabel: "Modelo y producto", Icon: Layers },
  { domain: "Datos y regulación", shortLabel: "Datos y regulación", Icon: FileStack },
  { domain: "Cartera y clima", shortLabel: "Cartera y clima", Icon: LineChart },
];

/** Infografía opcional en acordeón (Nuestros servicios). */
export type CasosPillarCapabilityVisual = "distributionPlatformConnect";

export type CasosPillarCapability = {
  title: string;
  body: string;
  visual?: CasosPillarCapabilityVisual;
};

export type CasosPillarCopy = {
  headline: string;
  lead: string;
  useCases: string[];
  capabilities: CasosPillarCapability[];
};

export const CASOS_PILLAR_COPY: Record<CasosDomainKey, CasosPillarCopy> = {
  Todos: {
    headline: "Mapa de capacidades por dimensión",
    lead:
      "Las inversiones pueden aportar sostenibilidad, transición climática e impacto positivo más allá del rendimiento financiero tradicional, integrando criterios ESG en todo el ciclo de decisión. La propuesta se articula en tres ejes que responden a preguntas de negocio concretas:",
    useCases: [],
    capabilities: [
      {
        title: "Modelo y Producto",
        body:
          "Gobernanza y oferta de producto: criterios para la gestión de la sostenibilidad y el diseño de vehículos, con apoyo a comités en el despliegue de la estrategia.",
      },
      {
        title: "Datos y Regulación",
        body:
          "Qué se declara y con qué fuente: paquete normativo (SFDR, Taxonomía, plantillas EET) con un hilo de datos único que asegura transparencia y calidad en el reporting.",
      },
      {
        title: "Cartera y Clima",
        body:
          "Inversión frente a métricas climáticas: emisiones, escenarios de transición e incidencias adversas sobre posiciones. Con un enfoque de extremo a extremo (E2E), la normativa se conecta con la operativa de cartera y distribución, apoyada en Advisory, Tech & Data y Ops.",
      },
    ],
  },
  "Modelo y producto": {
    headline: "Modelo y producto",
    lead:
      "Definición del modelo de gobierno y de los objetivos de inversión sostenible (alcance de la oferta, sectores excluidos, entre otros), alineados con el grupo, el mercado y el marco regulatorio. Incluye el diseño y la estructuración de productos en mercados de capitales: fondos ESG y temáticos (clima, transición energética, impacto social), carteras sostenibles o unit-linked, así como la incorporación de las preferencias de sostenibilidad del inversor en asesoramiento y construcción de cartera.",
    useCases: [
      "Definición de objetivos de inversión sostenible en el marco del plan estratégico de la entidad, alineados con el mercado, la normativa y la estrategia del grupo.",
      "Análisis integral de la entidad para identificar la exposición real de las carteras a sectores críticos definidos en su Política de Exclusiones.",
      "Desarrollo de la política de exclusiones y la metodología de evaluación ESG para el diseño de producto sostenible.",
    ],
    capabilities: [
      {
        title: "Gobierno y estrategia",
        body:
          "Definición de criterios de inversión y marcos de exclusión que establecen las bases para la generación de producto, asegurando un modelo de Gobernanza E2E capaz de soportar el crecimiento del negocio con rigor y transparencia.",
      },
      {
        title: "Clasificación y producto",
        body:
          "Categorización de productos según los Artículos 8 y 9 de SFDR y la estructuración de comités de sostenibilidad, garantizando la coherencia normativa durante todo el ciclo de vida del vehículo de inversión.",
      },
      {
        title: "Asesoramiento y cliente",
        body:
          "Integración de los requerimientos de MiFID II ESG en el modelo de relación, desarrollando tests de idoneidad avanzados que vinculan las preferencias de los clientes con el catálogo de productos de forma automática y consistente.",
      },
      {
        title: "Implicación y engagement",
        body:
          "Diseño e implementación de políticas de implicación y de voto en junta (proxy voting), con el acompañamiento ESG a emisoras participadas para una gestión activa del impacto y de la creación de valor a largo plazo.",
      },
    ],
  },
  "Datos y regulación": {
    headline: "Datos y regulación",
    lead:
      "Por un lado, seguimiento y evaluación del desempeño ESG y del impacto de las inversiones, con referencias a benchmarks y reporting para inversores. Por otro, el conjunto de informes exigidos por la normativa: documentación precontractual, información periódica, interacción con el supervisor y plantillas EET. Prioridad en calidad del dato, linaje hasta la cifra publicada y coherencia entre lo declarado y lo operativo.",
    useCases: [
      "Construcción de un maestro de datos único que consolida métricas de proveedores externos y datos internos, garantizando la trazabilidad y calidad de la información para auditorías.",
      "Desarrollo de herramientas ex-ante para la estructuración de carteras para cliente alineadas con su perfil de riesgo y sus preferencias ESG",
      "Integración en sistemas para explotar la información ESG en reporting regulatorio y en informes de gestión.",
      "Diseño de un cuadro de mandos para el seguimiento de las carteras y demás soluciones de inversión.",
    ],
    capabilities: [
      {
        title: "Arquitectura de datos",
        body:
          "Diseño de arquitecturas que centralizan los atributos ESG del producto en un repositorio unificado, conectando el registro de producto con el maestro de datos para asegurar trazabilidad y calidad.",
      },
      {
        title: "Evaluación de proveedores",
        body:
          "Asesoramiento en la selección de proveedores de datos (p. ej. Clarity AI, Sustainalytics) y revisión de metodologías para alinear la ingesta con los estándares de la gestora, SFDR (incluida la evolución hacia SFDR 2.0) y la Taxonomía.",
      },
      {
        title: "Simulación de carteras",
        body:
          "Desarrollo de herramientas de simulación que permiten validar carteras frente a las preferencias de sostenibilidad del cliente antes y después de la inversión, cruzando perfiles de idoneidad con límites de sostenibilidad de forma dinámica.",
      },
      {
        title: "Reporting regulatorio",
        body:
          "Implementación de SFDR y plantillas EET, automatizando la generación de informes para supervisores y clientes, garantizando que el dato sea coherente entre el folleto y el sistema.",
      },
    ],
  },
  "Cartera y clima": {
    headline: "Cartera y clima",
    lead:
      "Integración de riesgos climáticos (físicos y de transición) en la cartera mediante metodologías contrastadas y escenarios de estrés. Cálculo de huella de carbono y métricas de alineación (p. ej. PCAF) para que el dato alimente la decisión de inversión, no solo el reporting. Trazabilidad entre objetivos de descarbonización y cumplimiento (SFDR, PAIs), con el dato como activo para la gestora.",
    useCases: [
      "Metodología PACTA para medir la convergencia de la cartera con escenarios de descarbonización (p. ej. Net Zero 2050) a nivel sectorial y de cartera.",
      "Modelización de escenarios climáticos para evaluar la vulnerabilidad de los activos en cartera, integrando los resultados en los procesos de gestión de riesgos y admisión.",
      "Evaluación de la resiliencia de las carteras frente a escenarios de transición y riesgos físicos, permitiendo cuantificar el impacto potencial en la valoración de los activos ante diferentes sendas de descarbonización, integrando métricas de riesgo climático en el marco de gestión de riesgos financieros de la entidad.",
    ],
    capabilities: [
      {
        title: "Análisis de Emisiones y Escenarios",
        body:
          "Definición e implementación de modelos avanzados para la medición de la intensidad de carbono y emisiones financiadas, proporcionando una visión proyectiva mediante el análisis de escenarios climáticos que permite evaluar la resiliencia de la inversión ante diferentes trayectorias de transición energética. Nuestro soporte se canaliza a través de la integración de soluciones de terceros o mediante nuestra propia solución, Alquid NetZero, diseñada específicamente para alinear las carteras con los objetivos globales de descarbonización.",
      },
      {
        title: "Medición de impactos y PAIs",
        body:
          "Monitorización continua de impactos de sostenibilidad sobre posiciones reales de cartera, incorporando Principales Incidencias Adversas (PAI) como indicadores de gestión. Identificación de externalidades negativas y palancas de mitigación; coherencia entre marcaje, objetivos y diseño de producto. Trazabilidad y transparencia extremo a extremo: estructuración del vehículo, gobierno del dato y recomendación al inversor institucional o retail.",
      },
      {
        title: "Gestión de Riesgos Climáticos",
        body:
          "Integración de riesgos físicos y de transición en modelos de cartera y herramientas especializadas para cuantificar impactos. Colaboración con Climate X para análisis de riesgo climático integrable en el marco de riesgos financieros y operativos de la gestora.",
      },
    ],
  },
};
