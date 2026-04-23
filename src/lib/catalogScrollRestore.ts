export type CatalogScrollRestore = {
  top: number;
  slug?: string;
  createdAt: number;
};

const STORAGE_KEY = "esg-am:catalogScrollRestore:v1";

function isBrowser(): boolean {
  return typeof window !== "undefined" && typeof sessionStorage !== "undefined";
}

export function setPendingCatalogScrollRestore(next: Omit<CatalogScrollRestore, "createdAt">) {
  if (!isBrowser()) return;
  const payload: CatalogScrollRestore = { ...next, createdAt: Date.now() };
  try {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
  } catch {
    // ignore
  }
}

export function consumePendingCatalogScrollRestore(): CatalogScrollRestore | null {
  if (!isBrowser()) return null;
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    sessionStorage.removeItem(STORAGE_KEY);
    const parsed = JSON.parse(raw) as Partial<CatalogScrollRestore>;
    if (typeof parsed.top !== "number" || !Number.isFinite(parsed.top)) return null;
    const createdAt = typeof parsed.createdAt === "number" ? parsed.createdAt : 0;
    const slug = typeof parsed.slug === "string" ? parsed.slug : undefined;
    return { top: parsed.top, createdAt, slug };
  } catch {
    return null;
  }
}

export function hasPendingCatalogScrollRestore(): boolean {
  if (!isBrowser()) return false;
  try {
    return sessionStorage.getItem(STORAGE_KEY) != null;
  } catch {
    return false;
  }
}

