import type { CredentialEntry } from "../data/credentials";
import { AM_CATALOG_BRIEF_BY_FULL } from "./amCatalogBriefs";
import { getCredentialExcelFicha } from "../data/credentialExcelFicha";

/** Corregidos errores del extracto PDF y títulos poco claros; las claves son `full` canónicos del catálogo. */
const FULL_DISPLAY_TITLE: Record<string, string> = {
  "Marcaje - Buffer de elegibilidad: depósitos ofrecidos y disponibles":
    "Buffer de elegibilidad: depósitos ofrecidos frente a disponibles",
  "Reporting - Riesgo climático: stress test":
    "Riesgo climático: stress test (modelos y plantillas regulatorias)",
  "Climate Risk Management - PACTA": "PACTA: alineación sectorial y cartera",
  "Reporting - Preparedness review para la certificación ISO 14001":
    "Preparedness review para certificación ISO 14001",
  "Reporting - Adaptación a la normativa de sostenible (Luxemburgo y Portugal)":
    "Adaptación a la normativa de sostenibilidad (Luxemburgo y Portugal)",
  "Reporting - Elaboración Ley 7 /2021 y TCFD": "Ley 7/2021 y divulgación TCFD",
  "Marcaje - Integración sostenibilidad MV": "Integración de sostenibilidad · March Vida",
  "Frameworks - Inversión Guía Sostenible": "Guía de inversión sostenible",
  "Marcaje - Integración Informacional + Objetivos inversión sostenible":
    "Integración de datos y objetivos de inversión sostenible",
  "Marcaje - SFCSaaS": "Herramienta SFCS (modelo SaaS)",
  "Frameworks - One-off Ibéricos de Arauzo": "Operaciones one-off en mercados ibéricos",
  "Climate Risk Integration - TRi HTR & Generic":
    "Riesgo de transición (TRi) y metodología HTR genérica",
  "ESG Data - Inteligencia Artificial Generativa": "IA generativa para datos y documentación ESG",
  "Marcaje - Clasificador de operaciones": "Clasificador automático de operaciones sostenibles",
  "Portfolio Alignment - What-if Scenario Analysis (PA WIF)":
    "Análisis what-if de cartera (portfolio alignment)",
  "ESG Data - Repositorio ESG Cliente (Toolkit)": "Repositorio ESG de clientes (toolkit)",
  "Climate Risk Integration - Analytics | C&E Risks":
    "Analítica de riesgos climáticos y de carbono (C&E)",
  "Marcaje - Preparación de las EETs": "Preparación de fichas EET (SFDR)",
  "Marcaje - Exclusión en cartera financiación": "Exclusiones en cartera y financiación",
  "DNSH - CRR3 CIB": "DNSH en CRR3 · CIB",
  "Marcaje - Panel validación ESG": "Panel de validación ESG de operaciones",
  "Reporting - Stress Climático: REA, Validaciones & FLAGs":
    "Stress climático: REA, validaciones y FLAG",
  "Reporting - ESG Program - SCIB US": "Programa ESG · SCIB Estados Unidos",
  "ESG Data - Climate Risk Programme — WS5 Data and MI":
    "Climate Risk Programme · flujo de trabajo 5: datos e MI",
  "Climate Risk Management - Climate Risk Programme — WS4 Compliance & Legal":
    "Climate Risk Programme · flujo de trabajo 4: cumplimiento y legal",
  "Frameworks - Marisa (CIB BBVA)": "Asistente «Marisa»: estándar de financiación sostenible (CIB)",
  "Net Zero - Acompañamiento One off fit for 55 (EBA)":
    "Acompañamiento one-off Fit for 55 (EBA)",
  "Reporting - Implementación MiFID ESG": "Implementación MiFID en dimensión ESG",
  "Marcaje - Reporting CIB": "Reporting de sostenibilidad · CIB",
  "Reporting - Apoyo SIX (CIB BBVA)": "Apoyo en reporting SIX · CIB BBVA",
  "Net Zero - Motor de emisiones": "Motor de cálculo de emisiones financiadas",
  "Net Zero - Proyecto sectorial de descarbonización": "Proyecto sectorial de descarbonización de cartera",
  "Net Zero - Proyecto sectorial de Huella": "Proyecto sectorial de huella de carbono",
  "Marcaje - Sustainability Business Development CIB":
    "Desarrollo de negocio de sostenibilidad · CIB",
  "Frameworks - Carbon Markets": "Mercados de carbono y productos asociados",
  "Net Zero - Bolsa de Horas": "Bolsa de horas · asesoramiento Net Zero",
  "Net Zero - Revisión Ejercicio Descarbonización": "Revisión del ejercicio de descarbonización",
  "Net Zero - Cálculo de HdC y objetivos de descarbonización":
    "Huella de carbono financiada (HdC) y objetivos de descarbonización",
  "Net Zero - Descarbonización y Data": "Descarbonización y gobierno del dato",
  "Net Zero - Riesgo ambiental y descarbonización":
    "Riesgo ambiental integrado en la estrategia de descarbonización",
  "Reporting - Cross Border": "Analítica y reporting Cross Border (CIB)",
  "Frameworks - Taxonomía interna para EEFF": "Taxonomía interna para estados financieros",
  "Frameworks - Dashboard ESG": "Cuadro de mando ESG para seguimiento",
  "Reporting - Taxonomía": "Divulgación y alineamiento con la taxonomía de la UE",
  "Frameworks - Taxonomía": "Marco y criterios de taxonomía de financiación sostenible",
  "Reporting - Reporting Índices ESG": "Reporting para índices y ratings ESG",
  "Climate Risk Management - Sistema Integrado Riesgos Climáticos (CRIS)":
    "Sistema integrado de riesgos climáticos (CRIS)",
  "Frameworks - Formación ESG a la Comisión": "Formación ESG para comisión de dirección",
  "Climate Risk Management - Solución de parametría — WATER":
    "Parametría y datos de riesgo hídrico (WATER)",
  "Climate Risk Management - Solución de parametría — Energy":
    "Parametría y datos de riesgo energético",
  "Marcaje - Marcaje de Operaciones CIB": "Marcaje de operaciones de banca de inversión (CIB)",
  "Frameworks - Second Party Opinion (SPO)": "Second Party Opinion (SPO) sobre marcos y KPIs",
  "Reporting - Assessment & Benchmarking": "Evaluación y benchmarking ESG",
};

function applyTitleTypoFixes(s: string): string {
  return s
    .replace(/Stress T est/gi, "Stress test")
    .replace(/\bPACT A\b/g, "PACTA")
    .replace(/ISO 14\.001/g, "ISO 14001")
    .replace(/Ley 7 \/2021/g, "Ley 7/2021")
    .replace(/normativa de sostenible\b/gi, "normativa de sostenibilidad")
    .replace(/\bframework sostenible\b/gi, "framework de sostenibilidad")
    .replace(/\)\s*\.\s*$/g, ")") // cierre erróneo ")." al final
    .replace(/\s+=\s+/g, " = ") // espacios alrededor de =
    .trim();
}

export function formatCredentialListTitle(c: CredentialEntry): string {
  if (c.listTitle) return c.listTitle;
  const mapped = FULL_DISPLAY_TITLE[c.full];
  const base = mapped ?? c.title;
  return applyTitleTypoFixes(base);
}

export function formatCredentialListFull(c: CredentialEntry): string {
  if (c.listFull) return c.listFull;
  return `${c.lens} - ${formatCredentialListTitle(c)}`;
}

/** Resumen de una línea para el listado AM: título + gancho por lente (el dominio ya va en badge). */
function lensAmCatalogHook(lens: string): string {
  const L = lens.trim().toLowerCase();
  if (L === "marcaje") return "Producto, clasificación y dato en vehículos de inversión";
  if (L === "frameworks") return "Marcos de producto sostenible, taxonomía y políticas";
  if (L === "reporting") return "Reporting, divulgación y taxonomía en entidades financieras";
  if (L === "dnsh") return "Criterios DNSH y marco prudencial";
  if (L === "net zero") return "Huella, escenarios y descarbonización de cartera";
  if (L === "portfolio alignment") return "Alineación de cartera y escenarios";
  if (L === "climate risk integration") return "Integración analítica de riesgo climático y transición";
  if (L === "climate risk management") return "Parametría y riesgo climático en balance y cartera";
  if (L === "esg data") return "Datos ESG, repositorios y gobierno del dato";
  if (L === "mecanismos de financiación") return "Instrumentos y líneas de financiación";
  return `Encaje ESG en ${lens}`;
}

export function buildCredentialListSummary(
  c: CredentialEntry,
  _domain: string
): string {
  const normalizeInline = (s: string) => s.replace(/\s+/g, " ").trim();
  const summarizeChallenge = (raw: string): string => {
    let s = normalizeInline(raw);
    if (!s) return "";

    // Quitar arranques “futuros” típicos para que suene a realizado.
    s = s
      .replace(/^(el|la)\s+(objetivo|proyecto)\s+(es|consiste en)\s+/i, "")
      .replace(/^se\s+(busca|requiere)\s+/i, "")
      .replace(/^desarrollar\s+/i, "Desarrollo ")
      .replace(/^crear\s+/i, "Creación ")
      .replace(/^definir\s+/i, "Definición ")
      .replace(/^implementar\s+/i, "Implementación ")
      .replace(/^acompañar\s+/i, "Acompañamiento ");

    // Primera frase como base (sin “cortar” a mitad: si es larga, se re-resume).
    const firstSentence = (() => {
      const idx = s.indexOf(".");
      if (idx > 0) return s.slice(0, idx + 1);
      return s;
    })();
    s = normalizeInline(firstSentence).replace(/[.]+$/g, ".").trim();

    // Compactación adicional para asegurar una sola línea sin truncado en UI.
    const maxChars = 120;
    if (s.length <= maxChars) return s;

    // Reducir relleno frecuente.
    s = s
      .replace(/\bprincipal(es)?\b/gi, "")
      .replace(/\bademás\b/gi, "")
      .replace(/\bes por ello que\b/gi, "")
      .replace(/\bde forma\b/gi, "")
      .replace(/\bde manera\b/gi, "")
      .replace(/\s+,/g, ",")
      .replace(/\s+/g, " ")
      .trim();
    s = s.endsWith(".") ? s : `${s}.`;
    if (s.length <= maxChars) return s;

    // Último recurso: frase nominal corta por palabras (sin puntos suspensivos).
    const words = s.replace(/\.$/, "").split(" ").filter(Boolean);
    const keep = Math.min(words.length, 16);
    const short = words.slice(0, keep).join(" ").trim();
    return short.endsWith(".") ? short : `${short}.`;
  };

  // Priorizar el "Desafío" si existe en la fuente Excel (una línea, breve).
  const amBrief = AM_CATALOG_BRIEF_BY_FULL[c.full];
  if (amBrief) return normalizeInline(amBrief);
  if (c.listSummary) return normalizeInline(c.listSummary);
  const excelFicha = getCredentialExcelFicha(c.project);
  if (excelFicha?.challenge?.trim()) {
    const s = summarizeChallenge(excelFicha.challenge);
    if (s) return s;
  }
  const displayTitle = formatCredentialListTitle(c);
  const hook = lensAmCatalogHook(c.lens);
  return normalizeInline(`${displayTitle}. ${hook}.`);
}
