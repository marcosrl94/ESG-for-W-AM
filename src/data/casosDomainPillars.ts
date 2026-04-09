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
      "Cada pestaña responde a una pregunta de negocio distinta: qué producto se ofrece y cómo se gobierna (Modelo y producto), qué se declara y con qué dato (Datos y regulación), y qué hay invertido frente a clima y métricas (Cartera y clima). El paquete normativo detallado —SFDR 2.0, plantillas, EET— se desarrolla en Datos y regulación; criterios, comités y clasificación de vehículo, en Modelo y producto; emisiones, escenarios y PIA/PAI sobre posiciones, en Cartera y clima.",
    useCases: [
      "Modelo y producto: políticas, comités, RACI, criterios operativos y alineación folleto–cartera–distribución.",
      "Datos y regulación: reporting, fichas, linaje, evidencias y preparación frente a reformas (p. ej. SFDR 2.0).",
      "Cartera y clima: emisiones, escenarios, PIA/PAI, riesgo climático y stewardship a nivel de posición.",
    ],
    capabilities: [
      {
        title: "Modelo y producto",
        body:
          "Decisiones de producto, clasificación, exclusiones, gobierno entre equipos y mensaje hacia distribución. No sustituye al detalle de reporting ni al cómputo de métricas de cartera.",
      },
      {
        title: "Datos y regulación",
        body:
          "Calidad de datos, periodic disclosure, EET y MiFID, controles y documentación ante supervisor. Concentra el trabajo sobre plantillas SFDR 2.0 y revelaciones.",
      },
      {
        title: "Cartera y clima",
        body:
          "Composición, trayectorias, clima y stewardship con vista de inversión. Complementa al producto sin sustituir la ficha legal del fondo.",
      },
    ],
  },
  "Modelo y producto": {
    headline: "Modelo y producto — operativo y sostenible",
    lead:
      "Diseñamos gobierno, procesos y plataforma para que políticas y criterios se traduzcan en vehículos y mandatos con trazabilidad, y la promesa al cliente sea coherente con la cartera. El detalle de información periódica, SFDR/EET y paquetes contractuales se aborda en Datos y regulación; aquí el foco es modelo operativo, criterios y cadena comercial.",
    useCases: [
      "Clasificación SFDR (arts. 8/9), universos y umbrales; preparación ante cambios de marco sin duplicar el calendario de reporting.",
      "Maestro y linaje con foco producto (etiquetas, vehículo, mandato); un criterio único desde front office a operaciones.",
      "Distribución y asesoramiento: coherencia MiFID/EET en la red; arquetipos de plataforma (conectividad, catálogo, propuesta asistida).",
    ],
    capabilities: [
      {
        title: "Modelo y producto — gobierno y criterios",
        body:
          "Criterios ESG operativos, exclusiones y umbrales con trazabilidad hasta posición; líneas de transición o alineación explícitas cuando la política lo requiera.",
      },
      {
        title: "Modelo y producto — maestros y datos",
        body:
          "Maestros y etiquetado alineados con IICs y mandatos; una sola definición de dato entre producto y cartera. El detalle de periodic disclosure se trabaja en Datos y regulación.",
      },
      {
        title: "Modelo y producto — clasificación y ciclo de vida",
        body:
          "Fichas, cambios de categoría y vínculo con el dato que alimentará reporting; traspaso claro al equipo que publica y audita cifras.",
      },
      {
        title: "Modelo y producto — transición y plataforma",
        body:
          "Alineación entre gestión, comercial y asesoramiento; narrativa, perfil de inversor y evidencia en sistemas. En redes de distribución global, la integración suele apoyarse en capas de conectividad: catálogo unificado, datos de fondos y reglas ESG compartidas. Un patrón frecuente es habilitar construcción de carteras sostenibles o de transición en plataforma, con criterios y trazabilidad hacia el mismo linaje que soporta cumplimiento (referencia de patrón, sin identificación de cliente).",
        visual: "distributionPlatformConnect",
      },
    ],
  },
  "Datos y regulación": {
    headline: "Datos y regulación — reporting y cumplimiento",
    lead:
      "Aseguramos calidad de dato, linaje hasta la cifra publicada y coherencia entre lo declarado y lo operativo: precontractual, contractual, periodic disclosure y respuesta ante supervisor y auditoría. Centralizamos el hilo SFDR y SFDR 2.0 (plantillas, revelaciones, RTS) y MiFID/EET como obligación de información. El diseño de comité y criterio de producto corresponde a Modelo y producto; el análisis de escenarios sobre cartera, a Cartera y clima.",
    useCases: [
      "Alineación entre declaraciones, fuentes, posición y etiquetas de reporting; transición a nuevas plantillas cuando el marco evolucione.",
      "Preferencias MiFID, idoneidad y trazabilidad; integración OMS/CRM con el mensaje al inversor.",
      "Evidencias, revisiones y respuesta a auditoría o inspección; gestión del cambio cuando se alteran clasificación o fuentes.",
    ],
    capabilities: [
      {
        title: "Datos y regulación — SFDR, MiFID y EET",
        body:
          "Periodic disclosure, fichas y documentación precontractual y contractual; mapeo de campos y procesos a plantillas y revelaciones aplicables.",
      },
      {
        title: "Datos y regulación — calidad y linaje",
        body:
          "Validación, reconciliación y trazabilidad hasta el indicador publicado; bases auditables para taxonomía, PAI y métricas de informe, incluida la que interpreta Cartera y clima.",
      },
      {
        title: "Datos y regulación — controles y evidencias",
        body:
          "Registro de evidencias y flujos de aprobación ante cambios de clasificación de producto o de fuente de datos.",
      },
      {
        title: "Datos y regulación — sistemas y CRM",
        body:
          "Consistencia entre preferencias del inversor, recomendación y declaraciones de producto y cartera en los sistemas operativos.",
      },
    ],
  },
  "Cartera y clima": {
    headline: "Cartera y clima — métricas y stewardship",
    lead:
      "Medimos composición, impacto y riesgo desde la cartera: emisiones, exposición climática, trayectorias y PIA/PAI asociados a las posiciones. No es redacción de precontrato ni workflow de clasificación del fondo (Modelo y producto), ni montaje del paquete regulatorio (Datos y regulación). La inversión en transición se interpreta aquí como exposición y alineación de cartera con trayectorias; el encaje con arts. 8/9 se gobierna en Modelo y producto.",
    useCases: [
      "Intensidad de emisiones, trayectorias y seguimiento frente a año base; escenarios de referencia (p. ej. NGFS) para comparar mandatos.",
      "Riesgo climático físico y de transición en la cartera; datos de emisor y taxonomía en la medida en que alimenten métricas de posición.",
      "PIA/PAI, stewardship y voto; contraste con lo declarado a nivel de producto cuando condicione la transparencia hacia el cliente.",
    ],
    capabilities: [
      {
        title: "Cartera y clima — métricas y transición",
        body:
          "Emisiones financiadas, intensidad y métricas de alineación; coherencia con posición y proveedores; capa de interpretación sobre el dato consolidado.",
      },
      {
        title: "Cartera y clima — escenarios y stress",
        body:
          "Escenarios (p. ej. NGFS), stress y comparación entre carteras o mandatos con perfiles de riesgo climático distintos.",
      },
      {
        title: "Cartera y clima — PIA/PAI y reporting",
        body:
          "Priorización de indicadores y cobertura; trazabilidad hasta GDC y cuadros de gestión, enlazando con lo publicado sin duplicar el paquete legal (Datos y regulación).",
      },
      {
        title: "Cartera y clima — benchmarks e institucionales",
        body:
          "Comparación con índices y requisitos institucionales; visibilidad de exposición a actividades y a riesgos de transición en la cartera.",
      },
    ],
  },
};
