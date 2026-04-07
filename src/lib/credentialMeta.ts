import type { CredentialEntry } from "../data/credentials";
import {
  buildCredentialListSummary,
  formatCredentialListFull,
  formatCredentialListTitle,
} from "./credentialDisplay";

export type DomainAmbito =
  | "Sustainable Finance"
  | "Net Zero & ESG Risks"
  | "Reporting & Corporates";

const NET_TITLE =
  /riesgo clim|CRIS|huella|descarbon|carbono|PACT|Climate|fit for 55|HdC|emisiones|ambiental|TRi HTR|Analytics.*C&E|operacional|objetivos de descarbon|sendas|Cross Border.*carbon|Carbon Markets/i;
const REP_TITLE =
  /Reporting|MiFID|SFDR|EAA|EINF|Stress|REA|FLAG|EBA|GRT|ESG Program|SCIB|Implementación MiFID|Alineamiento/i;

export function inferCredentialDomain(lens: string, title: string): DomainAmbito {
  const L = lens.trim().toLowerCase();
  if (L === "net zero") return "Net Zero & ESG Risks";
  if (L === "reporting" || L === "dnsh" || L === "esg data") {
    return "Reporting & Corporates";
  }
  if (
    L === "climate risk integration" ||
    L === "climate risk management"
  ) {
    return "Net Zero & ESG Risks";
  }
  if (NET_TITLE.test(title)) return "Net Zero & ESG Risks";
  if (REP_TITLE.test(title)) return "Reporting & Corporates";
  return "Sustainable Finance";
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
  /** Título legible para listados y cabecera de ficha */
  displayTitle: string;
  /** Denominación completa legible (lente + título mostrado) */
  displayFull: string;
};

export function buildEnrichedCatalog(
  catalog: CredentialEntry[]
): EnrichedCredential[] {
  const withMeta = catalog.map((c, i) => {
    const domain = inferCredentialDomain(c.lens, c.title);
    const base =
      slugifySegment(`${c.lens}-${c.title}`) || `ref-${i}`;
    const displayTitle = formatCredentialListTitle(c);
    const displayFull = formatCredentialListFull(c);
    const brief = buildCredentialListSummary(c, domain);
    return { ...c, domain, slug: base, brief, displayTitle, displayFull };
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
