export type CasosHash =
  | { kind: "none" }
  | { kind: "featured"; id: string }
  | { kind: "cred"; slug: string };

export function parseCasosHash(): CasosHash {
  const raw = window.location.hash.replace(/^#/, "");
  if (!raw.startsWith("caso/")) return { kind: "none" };
  const path = raw.slice("caso/".length);
  if (path.startsWith("d/")) return { kind: "featured", id: decodeURIComponent(path.slice(2)) };
  if (path.startsWith("c/")) return { kind: "cred", slug: decodeURIComponent(path.slice(2)) };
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
