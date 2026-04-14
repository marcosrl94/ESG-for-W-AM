import { CREDENTIAL_CATALOG, type CredentialEntry } from "../data/credentials";
import { isCredentialInDefaultCatalogView } from "../data/credentialPortfolio";

/**
 * Vista estándar del catálogo en la propuesta W&AM: incluye núcleo AM y mandatos transversales (p. ej. CSRD);
 * excluye mandatos de la categoría «Otras referencias» / alto anclaje a entidad (CIB puro, marcos nombrados, etc.).
 * Esas fichas siguen abriéndose por URL desde el catálogo completo.
 */
export function isCredentialRelevantForAmWmCatalog(c: CredentialEntry): boolean {
  return isCredentialInDefaultCatalogView(c.full);
}

export function filterCredentialCatalogForAmWm(catalog: CredentialEntry[]): CredentialEntry[] {
  return catalog.filter(isCredentialRelevantForAmWmCatalog);
}

/** Recuento de referencias en la vista estándar (núcleo AM + transversales, sin «Otras referencias»). */
export const AM_WM_CATALOG_REFERENCE_COUNT = filterCredentialCatalogForAmWm(CREDENTIAL_CATALOG).length;
