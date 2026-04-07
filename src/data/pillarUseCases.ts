/**
 * Narrativa ejecutiva y casos de uso por pilar.
 * Sintetiza capacidades del sitio, credenciales catalogadas y documentos de referencia internos (RAW / cartera completa).
 */

export const pillarsSectionLead =
  "Integramos regulación, riesgo, datos y negocio en mandatos ejecutables para banca, gestoras, grandes corporaciones y —cuando el proyecto lo requiere— organismos del sector público: desde el marco de política hasta la herramienta, el reporting y la trazabilidad ante supervisor y mercado.";

export const pillarExecutiveSubtitle: Record<"finance" | "netzero" | "corporates", string> = {
  finance:
    "Estructuramos y operativizamos financiación sostenible y de transición con criterios de mercado (ICMA, LMA), taxonomías y controles internos homogéneos por geografía y línea de negocio.",
  netzero:
    "Convertimos objetivos climáticos en métricas de cartera, escenarios y decisiones de riesgo: emisiones financiadas, alineación, transición y —cuando procede— capa analítica de riesgo físico de mercado.",
  corporates:
    "Aterrizamos CSRD, materialidad, reporting corporativo y marcos de inversión/asesoramiento (MiFID, SFDR) en procesos, datos y narrativas que soportan auditoría, ratings e expectativas de inversores.",
};

export const pillarUseCaseBullets: Record<"finance" | "netzero" | "corporates", string[]> = {
  finance: [
    "Marcos de financiación sostenible y de transición: criterios técnicos, elegibles, DNSH/MSS y convergencia con taxonomía de la UE y referencias en otras jurisdicciones.",
    "Marcaje y ciclo de vida del crédito: desde la originación CIB y banca transaccional hasta el cumplimiento de KPIs bajo LMA/ICMA y la coherencia con taxonomías internas y use of proceeds.",
    "Programas con intermediarios y fondos (p. ej. FEI): interpretación de elegibilidad, evidencias, reporting y alineamiento del marco interno de finanzas sostenibles.",
    "Productos y operaciones vinculadas a sostenibilidad: paneles de validación, dashboards de consistencia ESG y repositorios para operaciones KPI-linked y seguimiento de compromisos.",
    "Integración regulatoria en el filtro crediticio (p. ej. criterios tipo DNSH en contextos CRR3/ISF) y refuerzo de due diligence ambiental y social en operaciones sensibles.",
  ],
  netzero: [
    "Contabilidad y proyección de emisiones financiadas con factores y perimetros auditables; conexión con ALM, presupuestos de carbono y escenarios climáticos de referencia (p. ej. NGFS).",
    "Portfolio alignment y analítica «what-if»: medición del impacto marginal de nuevas operaciones en métricas de alineación por sector, actividad y geografía.",
    "Descarbonización sectorial y herramientas de mercado (p. ej. enfoques tipo PACTA): diagnóstico de cartera, sendas de referencia y priorización de acciones con negocio y riesgos.",
    "Riesgo climático en la práctica de gestión: modelos de transición y físico, capa de explotación, casos de uso para la función de riesgos y coordinación con reporting y capital.",
    "Riesgo físico con soluciones de mercado cuando el cliente prioriza datos y pérdidas esperadas por activo o cartera, integradas con vuestro marco de materialidad y gobierno del dato.",
  ],
  corporates: [
    "Doble materialidad e IROs bajo CSRD/ESRS: priorización de temas, gobierno de datos y preparación de información que aguante verificación y supervisión.",
    "Reporting no financiero (EINF, TCFD) y narrativas ESG avanzadas; taxonomía de la UE en la divulgación (contribución sustancial, DNSH) y coherencia con la estrategia corporativa.",
    "MiFID II / SFDR en gestión y banca de inversión: preferencias de sostenibilidad, EETs, gobierno del dato de producto e integración en sistemas (maestro de instrumentos, pantallas y reporting a cliente).",
    "Stress test y ejercicios climáticos: modelos, plantillas regulatorias, validaciones y trazabilidad hacia planes de acción y comunicación a consejo y supervisor.",
    "Riesgos e impactos monetizados (cadena de valor, capital natural, accesibilidad): cuantificación para decisiones de alta dirección, financiación sostenible y expectativas de inversores.",
  ],
};
