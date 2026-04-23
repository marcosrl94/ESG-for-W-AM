/**
 * Colores por dominio/ámbito para badges, pestañas y etiquetas.
 *
 * Convención de color visible en:
 * - Vista estándar (tarjetas).
 * - Filtros por ámbito (Nuestros servicios y Catálogo de Iniciativas).
 * - Etiqueta de ámbito dentro de la ficha interactiva.
 */

export type DomainTone = "emerald" | "sky" | "rose" | "neutral";

export function getDomainTone(domain: string): DomainTone {
  switch (domain) {
    case "Cartera y clima":
      return "emerald";
    case "Datos y regulación":
      return "sky";
    case "Modelo y producto":
      return "rose";
    default:
      return "neutral";
  }
}

/** Badge "chip" (vista estándar y cabecera de ficha interactiva). */
export function getDomainBadgeClasses(domain: string): string {
  switch (getDomainTone(domain)) {
    case "emerald":
      return "bg-emerald-500/15 text-emerald-300 border-emerald-500/40";
    case "sky":
      return "bg-sky-500/15 text-sky-300 border-sky-500/40";
    case "rose":
      return "bg-rose-500/15 text-rose-300 border-rose-500/40";
    default:
      return "bg-slate-900 text-slate-300 border-slate-600";
  }
}

/** Contenedor de una pestaña/filtro (estado seleccionado y no seleccionado). */
export function getDomainTabClasses(domain: string, selected: boolean): string {
  const tone = getDomainTone(domain);
  if (!selected) {
    return "border-slate-700/90 bg-slate-900/50 text-slate-400 hover:border-slate-600 hover:text-slate-200";
  }
  switch (tone) {
    case "emerald":
      return "border-emerald-500/60 bg-emerald-500/15 text-emerald-200 ring-1 ring-emerald-500/30";
    case "sky":
      return "border-sky-500/60 bg-sky-500/15 text-sky-200 ring-1 ring-sky-500/30";
    case "rose":
      return "border-rose-500/60 bg-rose-500/15 text-rose-200 ring-1 ring-rose-500/30";
    default:
      return "border-white/35 bg-slate-800/95 text-white ring-1 ring-white/10";
  }
}

/** Color del icono de la pestaña según dominio (solo cuando está seleccionada). */
export function getDomainTabIconClass(domain: string, selected: boolean): string {
  if (!selected) return "text-slate-500";
  switch (getDomainTone(domain)) {
    case "emerald":
      return "text-emerald-300";
    case "sky":
      return "text-sky-300";
    case "rose":
      return "text-rose-300";
    default:
      return "text-amber-400";
  }
}
