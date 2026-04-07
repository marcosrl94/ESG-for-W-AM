#!/usr/bin/env python3
"""
Genera src/data/credentialFichaContent.ts a partir de .credentials-extract.txt
y las entradas full: del catálogo en src/data/credentials.ts
"""
from __future__ import annotations

import json
import re
import unicodedata
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
EXTRACT = ROOT / ".credentials-extract.txt"
CREDENTIALS_TS = ROOT / "src" / "data" / "credentials.ts"
OUT = ROOT / "src" / "data" / "credentialFichaContent.ts"


def fix_typos(s: str) -> str:
    s = (
        s.replace("BBV A", "BBVA")
        .replace("T axonomía", "Taxonomía")
        .replace("T ransition", "Transition")
        .replace("T ransaction", "Transaction")
        .replace("T ransformación", "Transformación")
        .replace("T oolkit", "Toolkit")
        .replace("W A TER", "WATER")
        .replace("CORPORA TE", "CORPORATE")
        .replace("CORPORA TES", "CORPORATES")
        .replace("EET s", "EETs")
        .replace("(AGRO )", "(AGRO)")
        .replace("( GRT)", "(GRT)")
        .replace("( CIB BBVA)", "(CIB BBVA)")
        .replace("( CRIS)", "(CRIS)")
        .replace("(SPO )", "(SPO)")
    )
    return re.sub(r"\s+", " ", s).strip()


def norm_key(s: str) -> str:
    return fix_typos(s).lower()


def slugify_segment(s: str) -> str:
    s = "".join(c for c in unicodedata.normalize("NFD", s) if unicodedata.category(c) != "Mn")
    s = s.lower()
    s = re.sub(r"[^a-z0-9]+", "-", s)
    s = s.strip("-")[:80]
    return s or ""


def load_catalog_fulls() -> list[str]:
    text = CREDENTIALS_TS.read_text(encoding="utf-8")
    return re.findall(r'full:\s*"([^"]+)"', text)


def split_pages(raw: str) -> list[str]:
    return re.split(r"\n--- PAGE \d+ ---\n", raw)


def parse_block(lines: list[str]) -> tuple[str, list[str], list[str]] | None:
    """Parse DESAFÍO / ENFOQUE / ENTREGABLES from lines (no title)."""
    try:
        i_d = next(i for i, l in enumerate(lines) if l.strip() == "DESAFÍO")
    except StopIteration:
        return None
    try:
        i_e = next(i for i, l in enumerate(lines) if l.strip() == "ENFOQUE")
    except StopIteration:
        i_e = -1
    try:
        i_ent = next(i for i, l in enumerate(lines) if l.strip() == "ENTREGABLES")
    except StopIteration:
        return None

    skip = {"PREVIEW", "SUST AINABLE FINANCE", "SUSTAINABLE FINANCE", "NET ZERO", "REPORTING & CORPORATES"}

    def is_noise(ln: str) -> bool:
        t = ln.strip()
        if not t:
            return True
        if t in skip:
            return True
        if t.startswith("REPORTING & CORPORA"):
            return True
        return False

    ch_parts: list[str] = []
    for j in range(i_d + 1, i_e if i_e >= 0 else i_ent):
        ln = lines[j]
        if is_noise(ln):
            continue
        if ln.strip().startswith("●"):
            break
        ch_parts.append(ln.strip())
    challenge = fix_typos(" ".join(ch_parts))

    approach: list[str] = []
    if i_e >= 0:
        for j in range(i_e + 1, i_ent):
            ln = lines[j].strip()
            if ln.startswith("●"):
                approach.append(fix_typos(ln.lstrip("●").strip()))
            elif ln and not is_noise(lines[j]):
                if not approach and not ln.startswith("●"):
                    approach.append(fix_typos(ln))

    deliver: list[str] = []
    for j in range(i_ent + 1, len(lines)):
        ln = lines[j].strip()
        if not ln:
            continue
        if ln.startswith("●"):
            deliver.append(fix_typos(ln.lstrip("●").strip()))
        elif " - " in ln and 8 < len(ln) < 200 and not ln.startswith("●"):
            break
        elif ln and not is_noise(lines[j]) and not ln.startswith("●"):
            if deliver:
                deliver[-1] = fix_typos(deliver[-1] + " " + ln)
    return challenge, approach, deliver


def tail_bullets_and_text(lines: list[str]) -> tuple[str, list[str]]:
    """Tras la línea título: párrafos y viñetas sueltas del PDF."""
    paras: list[str] = []
    bullets: list[str] = []
    for ln in lines:
        t = ln.strip()
        if not t:
            continue
        if t.startswith("●"):
            bullets.append(fix_typos(t.lstrip("●").strip()))
        else:
            paras.append(t)
    extra = fix_typos(" ".join(paras))
    return extra, bullets


def extract_for_full(page: str, full: str) -> tuple[str, list[str], list[str]] | None:
    raw_lines = page.splitlines()
    lines = [ln.rstrip() for ln in raw_lines]
    nk = norm_key(full)
    idx = -1
    for i, ln in enumerate(lines):
        if norm_key(ln) == nk:
            idx = i
            break
    if idx < 0:
        return None
    before = lines[:idx]
    after = lines[idx + 1 :]

    parsed = parse_block([x.rstrip() for x in before])
    if not parsed:
        return None
    ch, ap, de = parsed
    extra, tail_bullets = tail_bullets_and_text(after)
    if extra:
        ch = (ch + "\n\n" + extra).strip() if ch else extra
    ap = [*ap, *tail_bullets]
    return ch, ap, de


def build_slug_list(fulls: list[str]) -> list[str]:
    seen: dict[str, int] = {}
    slugs: list[str] = []
    for full in fulls:
        lens, _, title = full.partition(" - ")
        if not title:
            base = slugify_segment(full) or "ref"
        else:
            base = slugify_segment(f"{lens.strip()}-{title.strip()}") or "ref"
        n = seen.get(base, 0)
        seen[base] = n + 1
        slugs.append(base if n == 0 else f"{base}-{n}")
    return slugs


def main() -> None:
    raw = EXTRACT.read_text(encoding="utf-8")
    pages = split_pages(raw)
    fulls = load_catalog_fulls()
    slugs = build_slug_list(fulls)

    by_slug: dict[str, dict] = {}
    for full, slug in zip(fulls, slugs):
        best: tuple[str, list[str], list[str]] | None = None
        for page in pages:
            got = extract_for_full(page, full)
            if got:
                ch, ap, de = got
                score = len(ch) + sum(len(x) for x in ap) + sum(len(x) for x in de)
                if best is None or score > (
                    len(best[0]) + sum(len(x) for x in best[1]) + sum(len(x) for x in best[2])
                ):
                    best = got
        if best:
            ch, ap, de = best
            by_slug[slug] = {
                "challenge": ch or "",
                "approach": ap,
                "deliverables": de,
            }
        else:
            by_slug[slug] = {"challenge": "", "approach": [], "deliverables": []}

    # TypeScript emit
    lines_out = [
        "/** Auto-generado por scripts/build_credential_fichas.py desde .credentials-extract.txt */",
        "",
        "export type CredentialFichaBody = {",
        "  challenge: string;",
        "  approach: string[];",
        "  deliverables: string[];",
        "};",
        "",
        "export const CREDENTIAL_FICHA_BY_SLUG: Record<string, CredentialFichaBody> = (",
        json.dumps(by_slug, ensure_ascii=False, indent=2),
        ") as const;",
        "",
        "export function getCredentialFichaBody(slug: string): CredentialFichaBody | undefined {",
        "  return CREDENTIAL_FICHA_BY_SLUG[slug];",
        "}",
        "",
    ]
    OUT.write_text("\n".join(lines_out), encoding="utf-8")
    filled = sum(1 for v in by_slug.values() if v["challenge"] or v["approach"] or v["deliverables"])
    print(f"Wrote {OUT} ({len(by_slug)} slugs, {filled} con contenido parseado)")


if __name__ == "__main__":
    main()
