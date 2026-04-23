export type CasosHash =
  | { kind: "none" }
  | { kind: "featured"; id: string }
  | { kind: "cred"; slug: string; backToPillar?: string };

export function parseCasosHash(): CasosHash {
  const raw = window.location.hash.replace(/^#/, "");
  if (!raw.startsWith("caso/")) return { kind: "none" };
  const path = raw.slice("caso/".length);
  if (path.startsWith("d/")) return { kind: "featured", id: decodeURIComponent(path.slice(2)) };
  if (path.startsWith("c/")) {
    const payload = decodeURIComponent(path.slice(2));
    const [slug, meta] = payload.split("~", 2);
    const backToPillar = meta?.startsWith("p=") ? meta.slice(2) : undefined;
    return { kind: "cred", slug, backToPillar };
  }
  return { kind: "none" };
}

function dispatchHashSync() {
  window.dispatchEvent(new Event("hashchange", { bubbles: false }));
}

export function setCasosHash(h: CasosHash) {
  if (h.kind === "none") {
    const { pathname, search } = window.location;
    window.history.replaceState(null, "", `${pathname}${search}`);
    dispatchHashSync();
    return;
  }
  if (h.kind === "featured") {
    window.location.hash = `caso/d/${encodeURIComponent(h.id)}`;
    return;
  }
  window.location.hash = `caso/c/${encodeURIComponent(h.slug)}`;
}

export function featuredFichaHref(id: string) {
  return `#caso/d/${encodeURIComponent(id)}`;
}

export function credentialFichaHref(slug: string) {
  return `#caso/c/${encodeURIComponent(slug)}`;
}

export function credentialFichaHrefFromPillar(slug: string, pillar: string) {
  return `#caso/c/${encodeURIComponent(`${slug}~p=${pillar}`)}`;
}

export function pillarHref(pillar: string) {
  return `#pilar/${encodeURIComponent(pillar)}`;
}
