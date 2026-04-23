import type { CredentialEntry } from "../data/credentials";
import {
  type CredentialReutilizacion,
  getCredentialReutilizacion,
  isReferenciaClaveByFull,
} from "../data/credentialPortfolio";
import {
  buildCredentialListSummary,
  formatCredentialListFull,
  formatCredentialListTitle,
} from "./credentialDisplay";

/** Ámbitos para filtrar el catálogo en la propuesta Asset Management & sostenibilidad. */
export type DomainAmbito = "Modelo y producto" | "Datos y regulación" | "Cartera y clima";

export function inferCredentialDomain(lens: string, _title: string): DomainAmbito {
  const L = lens.trim().toLowerCase();
  if (L === "net zero") return "Cartera y clima";
  if (L === "portfolio alignment") return "Cartera y clima";
  if (L === "climate risk integration" || L === "climate risk management") {
    return "Cartera y clima";
  }
  if (L === "reporting" || L === "dnsh" || L === "esg data") {
    return "Datos y regulación";
  }
  // Marcaje, Frameworks, Mecanismos de financiación, etc.
  return "Modelo y producto";
}

export function slugifySegment(s: string): string {
  const ascii = s
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .toLowerCase();
  return ascii
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 80);
}

export type EnrichedCredential = CredentialEntry & {
  domain: DomainAmbito;
  slug: string;
  brief: string;
  displayTitle: string;
  displayFull: string;
  reutilizacion: CredentialReutilizacion;
  referenciaClave: boolean;
};

export function buildEnrichedCatalog(
  catalog: CredentialEntry[]
): EnrichedCredential[] {
  const withMeta = catalog.map((c, i) => {
    const domain =
      c.bloque === "Modelo y producto" || c.bloque === "Datos y regulación" || c.bloque === "Cartera y clima"
        ? c.bloque
        : inferCredentialDomain(c.lens, c.title);
    const base =
      slugifySegment(`${c.lens}-${c.title}`) || `ref-${i}`;
    const displayTitle = formatCredentialListTitle(c);
    const displayFull = formatCredentialListFull(c);
    const brief = buildCredentialListSummary(c, domain);
    const reutilizacion = getCredentialReutilizacion(c.full);
    const referenciaClave = isReferenciaClaveByFull(c.full);
    return {
      ...c,
      domain,
      slug: base,
      brief,
      displayTitle,
      displayFull,
      reutilizacion,
      referenciaClave,
    };
  });
  const seen = new Map<string, number>();
  return withMeta.map((r) => {
    let slug = r.slug;
    const n = seen.get(slug) ?? 0;
    seen.set(slug, n + 1);
    if (n > 0) slug = `${slug}-${n}`;
    return { ...r, slug };
  });
}

export function findCredentialBySlug(
  list: EnrichedCredential[],
  slug: string
): EnrichedCredential | undefined {
  return list.find((x) => x.slug === slug);
}
