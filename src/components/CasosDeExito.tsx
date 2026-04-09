import { useEffect, useLayoutEffect, useMemo, useState } from "react";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Input } from "./ui/input";
import {
  CREDENTIAL_CATALOG,
  CREDENTIALS_META,
  ENTIDADES_FINANCIERAS_SHOWCASE,
  CLIENTES_CORPORATIVOS_SHOWCASE,
  CLIENT_PRESENCE_TAGLINE,
} from "../data/credentials";
import {
  FEATURED_HERO_CASE_STUDIES,
  FEATURED_SUPPORTING_CASE_STUDIES,
  getFeaturedCaseById,
} from "../data/featuredCaseStudies";
import { CasoFichaView } from "./CasoFichaView";
import {
  buildEnrichedCatalog,
  findCredentialBySlug,
} from "../lib/credentialMeta";
import { isCredentialRelevantForAmWmCatalog } from "../lib/amCatalogFilter";
import {
  parseCasosHash,
  credentialFichaHref,
  featuredFichaHref,
  setCasosHash,
  type CasosHash,
} from "../lib/casosHash";
import type { LucideIcon } from "lucide-react";
import {
  Building2,
  Briefcase,
  Factory,
  FolderKanban,
  Activity,
  Users,
  Search,
  ListTree,
  ArrowRight,
  ExternalLink,
  FileText,
  Landmark,
} from "lucide-react";
import { FeaturedShowcasePreview } from "./FeaturedShowcasePreview";
import { PillarDomainTabs } from "./PillarOffer";
import type { CasosDomainKey } from "../data/casosDomainPillars";
import { cn } from "@/lib/utils";

type TrackRecordStat = {
  value: string;
  label: string;
  hint?: string;
  Icon: LucideIcon;
};

const MANDATOS_EN_EJECUCION = "25+";

function getTrackRecordStats(enEjecucion: string, referenciasAmWm: number): TrackRecordStat[] {
  return [
    {
      value: String(referenciasAmWm),
      label: "Referencias (sector AM)",
      hint: "Universo filtrado: gestión de activos, plataformas y reporting de producto",
      Icon: FolderKanban,
    },
    {
      value: enEjecucion,
      label: "En ejecución",
      hint: "Mandatos activos en cartera de proyecto",
      Icon: Activity,
    },
    {
      value: "50+",
      label: "Capacidad por iniciativa",
      hint: "Consultoría, datos, negocio y PMO",
      Icon: Users,
    },
  ];
}

/** Un solo apartado: profundidad + mandatos, alineado con las pestañas de dimensión (arriba) y el catálogo. */
function getUnifiedCasosSectionCopy(domain: CasosDomainKey): { eyebrow: string; title: string; body: string } {
  const filterHint =
    "Los contenidos siguientes se filtran según la dimensión seleccionada en las pestañas superiores (misma partición que en Nuestros servicios). ";
  switch (domain) {
    case "Modelo y producto":
      return {
        eyebrow: "Experiencias en este ámbito",
        title: "Profundidad y mandatos representativos",
        body:
          filterHint +
          "Incluye experiencias de profundidad en modelo y producto (vistas previas alineadas con fichas) y mandatos representativos del pilar, cuando existan.",
      };
    case "Datos y regulación":
      return {
        eyebrow: "Experiencias en este ámbito",
        title: "Profundidad y mandatos representativos",
        body:
          filterHint +
          "Incluye MiFID II/IDD (dimensión ESG), SFDR, EET y reporting de producto en profundidad, y mandatos del pilar de datos y regulación cuando existan.",
      };
    case "Cartera y clima":
      return {
        eyebrow: "Experiencias en este ámbito",
        title: "Profundidad y mandatos representativos",
        body:
          filterHint +
          "Profundidad: ALQUID (métricas y linaje por cartera) y CRIS (riesgo climático integrado en cartera); mandatos representativos del pilar cuando existan. Las fichas enlazan con el catálogo.",
      };
    default:
      return {
        eyebrow: "Experiencias en este ámbito",
        title: "Profundidad y mandatos representativos",
        body:
          filterHint +
          "Arriba, profundidad operativa (ALQUID, CRIS, MiFID ESG); debajo, mandatos representativos —p. ej. plataforma Helena VDC (BBVA AM&GW), gobierno de producto, cumplimiento (SFDR, MiFID II/IDD, EET) y reporting de cartera (PIA/PAI). Las fichas enlazan con el catálogo.",
      };
  }
}

export function CasosDeExito() {
  const [hashRoute, setHashRoute] = useState(parseCasosHash);
  const [activeDomain, setActiveDomain] = useState<CasosDomainKey>("Todos");
  /** Filtro del listado de credenciales: independiente de las pestañas de casos destacados. */
  const [catalogDomain, setCatalogDomain] = useState<CasosDomainKey>("Todos");
  const [credentialQuery, setCredentialQuery] = useState("");

  const enrichedCatalogFull = useMemo(
    () => buildEnrichedCatalog(CREDENTIAL_CATALOG),
    []
  );

  const enrichedCatalogAm = useMemo(
    () => enrichedCatalogFull.filter((c) => isCredentialRelevantForAmWmCatalog(c)),
    [enrichedCatalogFull]
  );

  useEffect(() => {
    const sync = () => setHashRoute(parseCasosHash());
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);

  useLayoutEffect(() => {
    if (hashRoute.kind === "cred" && !findCredentialBySlug(enrichedCatalogFull, hashRoute.slug)) {
      setCasosHash({ kind: "none" });
    }
    if (hashRoute.kind === "featured" && !getFeaturedCaseById(hashRoute.id)) {
      setCasosHash({ kind: "none" });
    }
  }, [hashRoute, enrichedCatalogFull]);

  const effectiveHashRoute = useMemo((): CasosHash => {
    if (hashRoute.kind === "cred" && !findCredentialBySlug(enrichedCatalogFull, hashRoute.slug)) {
      return { kind: "none" };
    }
    if (hashRoute.kind === "featured" && !getFeaturedCaseById(hashRoute.id)) {
      return { kind: "none" };
    }
    return hashRoute;
  }, [hashRoute, enrichedCatalogFull]);

  const filteredHero = useMemo(() => {
    if (activeDomain === "Todos") return FEATURED_HERO_CASE_STUDIES;
    return FEATURED_HERO_CASE_STUDIES.filter((c) => c.domain === activeDomain);
  }, [activeDomain]);

  const filteredSupporting = useMemo(() => {
    if (activeDomain === "Todos") return FEATURED_SUPPORTING_CASE_STUDIES;
    return FEATURED_SUPPORTING_CASE_STUDIES.filter((c) => c.domain === activeDomain);
  }, [activeDomain]);

  const filteredCredentials = useMemo(() => {
    const q = credentialQuery.trim().toLowerCase();
    return enrichedCatalogAm.filter((c) => {
      if (catalogDomain !== "Todos" && c.domain !== catalogDomain) return false;
      if (!q) return true;
      return (
        c.full.toLowerCase().includes(q) ||
        c.title.toLowerCase().includes(q) ||
        c.displayTitle.toLowerCase().includes(q) ||
        c.displayFull.toLowerCase().includes(q) ||
        c.lens.toLowerCase().includes(q) ||
        c.domain.toLowerCase().includes(q)
      );
    });
  }, [enrichedCatalogAm, credentialQuery, catalogDomain]);

  const heroFlagship = useMemo(
    () => filteredHero.filter((c) => c.heroFlagship),
    [filteredHero]
  );
  const heroRest = useMemo(() => filteredHero.filter((c) => !c.heroFlagship), [filteredHero]);

  const trackStats = getTrackRecordStats(MANDATOS_EN_EJECUCION, enrichedCatalogAm.length);
  const casosSectionCopy = getUnifiedCasosSectionCopy(activeDomain);

  if (effectiveHashRoute.kind === "featured") {
    const cs = getFeaturedCaseById(effectiveHashRoute.id)!;
    return (
      <section className="py-16 bg-slate-900 min-h-screen">
        <div className="container mx-auto px-4 max-w-6xl">
          <CasoFichaView key={`d-${effectiveHashRoute.id}`} variant="featured" caseStudy={cs} />
        </div>
      </section>
    );
  }

  if (effectiveHashRoute.kind === "cred") {
    const cr = findCredentialBySlug(enrichedCatalogFull, effectiveHashRoute.slug)!;
    return (
      <section className="py-16 bg-slate-900 min-h-screen">
        <div className="container mx-auto px-4 max-w-6xl">
          <CasoFichaView key={`c-${effectiveHashRoute.slug}`} variant="credential" credential={cr} />
        </div>
      </section>
    );
  }

  return (
    <section id="casos-contenido" className="py-16 bg-slate-900 min-h-screen scroll-mt-24">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Experiencias y referencias</h2>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto leading-relaxed">
            Referencias en gestión de activos y sostenibilidad financiera: plataforma de inversión, producto, marco
            regulatorio (SFDR, MiFID, EET) y dato de cartera. El catálogo inferior reproduce el extracto de credenciales (
            {CREDENTIALS_META.cataloguedReferences} fichas), filtrado a mandatos y plataformas de AM.
          </p>
        </div>

        <div className="mb-12 rounded-2xl border border-slate-700 bg-gradient-to-b from-slate-800/90 to-slate-950/80 p-6 sm:p-8 md:p-10 shadow-xl shadow-black/20">
          <p className="text-center text-[0.65rem] font-semibold uppercase tracking-[0.22em] text-amber-500/90 mb-6 md:mb-8">
            Alcance
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 md:gap-8">
            {trackStats.map(({ value, label, hint, Icon }) => (
              <div
                key={label}
                className="relative text-center sm:text-left rounded-xl border border-slate-700/80 bg-slate-900/40 px-4 py-5 md:px-5 md:py-6"
              >
                <div className="mx-auto sm:mx-0 mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-amber-500/10 text-amber-500">
                  <Icon className="h-5 w-5" aria-hidden />
                </div>
                <p className="text-3xl sm:text-4xl font-bold tabular-nums text-white tracking-tight">{value}</p>
                <p className="mt-1 text-sm font-semibold text-slate-200 leading-snug">{label}</p>
                {hint ? (
                  <p className="mt-1.5 text-xs text-slate-500 leading-relaxed">{hint}</p>
                ) : null}
              </div>
            ))}
          </div>
        </div>

        <div className="mb-12 rounded-2xl border border-slate-700 bg-slate-950/50 p-6 sm:p-8 md:p-10">
          <p className="text-center text-[0.65rem] font-semibold uppercase tracking-[0.22em] text-slate-500 mb-2">
            Presencia en clientes
          </p>
          <p className="text-center text-sm text-slate-400 max-w-2xl mx-auto mb-8 leading-relaxed">
            {CLIENT_PRESENCE_TAGLINE}
          </p>
          <div className="flex flex-wrap justify-center gap-3 md:gap-4">
            {ENTIDADES_FINANCIERAS_SHOWCASE.map(({ name, logoSrc }) => (
              <div
                key={name}
                className="flex min-h-[3.5rem] min-w-[9.5rem] max-w-[15rem] flex-1 basis-[calc(50%-0.375rem)] sm:basis-auto flex-col items-center justify-center gap-2 rounded-xl border border-slate-600/90 bg-slate-800/50 px-3 py-3 text-center"
              >
                {logoSrc ? (
                  <div className="flex h-10 w-full max-w-[12rem] items-center justify-center rounded-lg bg-white px-2 py-1.5 shadow-sm">
                    <img src={logoSrc} alt={name} className="max-h-7 w-full object-contain object-center" />
                  </div>
                ) : (
                  <div className="flex h-9 w-full max-w-[12rem] items-center justify-center rounded-lg bg-slate-900/70 text-amber-500/90">
                    <Landmark className="h-5 w-5" aria-hidden />
                  </div>
                )}
                <span className="text-[0.65rem] sm:text-[0.7rem] font-semibold text-slate-300 leading-tight px-1">
                  {name}
                </span>
              </div>
            ))}
          </div>
          <div className="mt-10 pt-10 border-t border-slate-700/80">
            <p className="text-center text-[0.65rem] font-semibold uppercase tracking-[0.22em] text-slate-500 mb-5">
              Private markets y vehículos
            </p>
            <div className="flex flex-wrap justify-center gap-3 md:gap-4">
              {CLIENTES_CORPORATIVOS_SHOWCASE.map(({ name, logoSrc }) => {
                const CorpIcon =
                  name.includes("Private") || name.includes("equity") || name.includes("Fondos") || name.includes("gestoras")
                    ? Briefcase
                    : name.includes("industrial") || name.includes("utilities")
                      ? Factory
                      : Building2;
                return (
                  <div
                    key={name}
                    className="flex min-h-[3.5rem] min-w-[9.5rem] max-w-[15rem] flex-1 basis-[calc(50%-0.375rem)] sm:basis-auto flex-col items-center justify-center gap-2 rounded-xl border border-slate-600/90 bg-slate-800/40 px-3 py-3 text-center"
                  >
                    {logoSrc ? (
                      <div className="flex h-10 w-full max-w-[12rem] items-center justify-center rounded-lg bg-white px-2 py-1.5 shadow-sm">
                        <img src={logoSrc} alt={name} className="max-h-7 w-full object-contain object-center" />
                      </div>
                    ) : (
                      <div className="flex h-9 w-full max-w-[12rem] items-center justify-center rounded-lg bg-slate-900/70 text-amber-500/90">
                        <CorpIcon className="h-5 w-5" aria-hidden />
                      </div>
                    )}
                    <span className="text-[0.65rem] sm:text-[0.7rem] font-semibold text-slate-300 leading-tight px-1">
                      {name}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <PillarDomainTabs
          value={activeDomain}
          onChange={setActiveDomain}
          ariaLabel="Ámbito de casos, referencias y catálogo"
          className="mb-10"
        />

        <div className="mb-14">
          <div className="flex items-start gap-3 mb-8">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-amber-500/10 text-amber-500">
              <FileText className="h-5 w-5" aria-hidden />
            </div>
            <div>
              <p className="text-[0.65rem] font-semibold uppercase tracking-[0.22em] text-amber-500/90 mb-1">
                {casosSectionCopy.eyebrow}
              </p>
              <h3 className="text-xl font-bold text-white">{casosSectionCopy.title}</h3>
              <p className="text-sm text-slate-400 mt-1 max-w-3xl leading-relaxed">{casosSectionCopy.body}</p>
            </div>
          </div>

          {filteredHero.length > 0 ? (
            <div className="flex flex-col gap-6 lg:gap-8">
              {heroFlagship.map((c) => (
                <Card
                  key={c.id}
                  className="w-full border-amber-500/35 bg-slate-800/90 overflow-hidden shadow-xl flex flex-col h-full ring-2 ring-amber-500/20"
                >
                  <div className="p-4 pb-0 sm:p-6 sm:pb-0">
                    <div className="mb-4 w-full min-h-[13rem] sm:min-h-[15rem] flex items-center">
                      <div className="w-full">
                        <FeaturedShowcasePreview kind={c.showcasePreview} />
                      </div>
                    </div>
                  </div>
                  <div className="p-5 sm:p-6 pt-4 flex flex-col flex-1">
                    <p className="text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-amber-400/95 mb-2">
                      BBVA AM&amp;GW — plataforma Helena
                    </p>
                    <div className="flex flex-wrap items-center gap-2 mb-3">
                      <Badge
                        variant="secondary"
                        className={
                          c.status === "Cerrado"
                            ? "bg-slate-900 text-slate-300 border border-slate-600"
                            : "bg-amber-500/15 text-amber-400 border border-amber-500/35"
                        }
                      >
                        {c.status}
                      </Badge>
                      <Badge variant="outline" className="border-slate-600 text-slate-300">
                        {c.domain}
                      </Badge>
                    </div>
                    <h4 className="text-xl sm:text-2xl font-bold text-white mb-1 leading-snug">{c.title}</h4>
                    <p className="text-sm text-amber-500/90 font-medium mb-3 flex items-center gap-2">
                      <Building2 className="h-4 w-4 shrink-0 opacity-80" aria-hidden />
                      {c.client}
                    </p>
                    <p className="text-sm text-slate-400 leading-relaxed flex-1">{c.summary}</p>
                    <div className="mt-5 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center">
                      <a
                        href={featuredFichaHref(c.id)}
                        className="inline-flex items-center gap-2 text-sm font-semibold text-amber-500 hover:text-amber-400 focus-visible:outline focus-visible:ring-2 focus-visible:ring-amber-500/50 rounded-md"
                      >
                        Abrir ficha interactiva
                        <ArrowRight className="h-4 w-4 shrink-0" aria-hidden />
                      </a>
                      {c.relatedCredentialSlug ? (
                        <a
                          href={credentialFichaHref(c.relatedCredentialSlug)}
                          className="inline-flex items-center gap-2 text-xs font-medium text-slate-500 hover:text-slate-300 focus-visible:outline focus-visible:ring-2 focus-visible:ring-amber-500/50 rounded-md"
                        >
                          Ver referencia en catálogo
                          <ExternalLink className="h-3.5 w-3.5 shrink-0 opacity-80" aria-hidden />
                        </a>
                      ) : null}
                    </div>
                  </div>
                </Card>
              ))}
              {heroRest.length > 0 ? (
                <div className="flex flex-wrap gap-6 lg:gap-8 items-stretch">
                  {heroRest.map((c) => (
                    <Card
                      key={c.id}
                      className="min-w-0 flex-[1_1_100%] md:flex-[1_1_calc((100%-1.5rem)/2)] lg:flex-[1_1_calc((100%-2rem)/2)] border-slate-700 bg-slate-800/80 overflow-hidden shadow-lg flex flex-col h-full ring-1 ring-white/5"
                    >
                      <div className="p-4 pb-0 sm:p-5 sm:pb-0">
                        <div className="mb-4 w-full min-h-[11.5rem] sm:min-h-[12.5rem] flex items-center">
                          <div className="w-full">
                            <FeaturedShowcasePreview kind={c.showcasePreview} />
                          </div>
                        </div>
                      </div>
                      <div className="p-5 sm:p-6 pt-4 flex flex-col flex-1">
                        <div className="flex flex-wrap items-center gap-2 mb-3">
                          <Badge
                            variant="secondary"
                            className={
                              c.status === "Cerrado"
                                ? "bg-slate-900 text-slate-300 border border-slate-600"
                                : "bg-amber-500/15 text-amber-400 border border-amber-500/35"
                            }
                          >
                            {c.status}
                          </Badge>
                          <Badge variant="outline" className="border-slate-600 text-slate-300">
                            {c.domain}
                          </Badge>
                        </div>
                        <h4 className="text-lg font-bold text-white mb-1 leading-snug">{c.title}</h4>
                        <p className="text-sm text-amber-500/90 font-medium mb-3 flex items-center gap-2">
                          <Building2 className="h-4 w-4 shrink-0 opacity-80" aria-hidden />
                          {c.client}
                        </p>
                        <p className="text-sm text-slate-400 leading-relaxed flex-1">{c.summary}</p>
                        <div className="mt-5 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center">
                          <a
                            href={featuredFichaHref(c.id)}
                            className="inline-flex items-center gap-2 text-sm font-semibold text-amber-500 hover:text-amber-400 focus-visible:outline focus-visible:ring-2 focus-visible:ring-amber-500/50 rounded-md"
                          >
                            Abrir ficha interactiva
                            <ArrowRight className="h-4 w-4 shrink-0" aria-hidden />
                          </a>
                          {c.relatedCredentialSlug ? (
                            <a
                              href={credentialFichaHref(c.relatedCredentialSlug)}
                              className="inline-flex items-center gap-2 text-xs font-medium text-slate-500 hover:text-slate-300 focus-visible:outline focus-visible:ring-2 focus-visible:ring-amber-500/50 rounded-md"
                            >
                              Ver referencia en catálogo
                              <ExternalLink className="h-3.5 w-3.5 shrink-0 opacity-80" aria-hidden />
                            </a>
                          ) : null}
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              ) : null}
            </div>
          ) : null}

          <div
            className={cn(
              filteredHero.length > 0 && filteredSupporting.length > 0 && "border-t border-slate-700/80 pt-10 mt-10"
            )}
          >
            {filteredSupporting.length > 0 ? (
              <div className="flex flex-wrap gap-6 max-w-6xl mx-auto items-stretch">
                {filteredSupporting.map((c) => (
                  <Card
                    key={c.id}
                    className="min-w-0 flex-[1_1_100%] sm:flex-[1_1_calc((100%-1.5rem)/2)] xl:flex-[1_1_calc((100%-3rem)/3)] border-slate-700 bg-slate-800/70 overflow-hidden shadow-lg flex flex-col h-full ring-1 ring-white/5"
                  >
                    <div className="p-4 pb-0 sm:p-5 sm:pb-0">
                      <div className="mb-4 w-full min-h-[11.5rem] sm:min-h-[12.5rem] flex items-center">
                        <div className="w-full">
                          <FeaturedShowcasePreview kind={c.showcasePreview} />
                        </div>
                      </div>
                    </div>
                    <div className="p-5 sm:p-6 pt-4 flex flex-col flex-1">
                      <div className="flex flex-wrap items-center gap-2 mb-3">
                        <Badge
                          variant="secondary"
                          className={
                            c.status === "Cerrado"
                              ? "bg-slate-900 text-slate-300 border border-slate-600"
                              : "bg-amber-500/15 text-amber-400 border border-amber-500/35"
                          }
                        >
                          {c.status}
                        </Badge>
                        <Badge variant="outline" className="border-slate-600 text-slate-300">
                          {c.domain}
                        </Badge>
                      </div>
                      <h4 className="text-lg font-bold text-white mb-1 leading-snug">{c.title}</h4>
                      <p className="text-sm text-amber-500/90 font-medium mb-3 flex items-center gap-2">
                        <Building2 className="h-4 w-4 shrink-0 opacity-80" aria-hidden />
                        {c.client}
                      </p>
                      <p className="text-sm text-slate-400 leading-relaxed flex-1">{c.summary}</p>
                      <div className="mt-5 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center">
                        <a
                          href={featuredFichaHref(c.id)}
                          className="inline-flex items-center gap-2 text-sm font-semibold text-amber-500 hover:text-amber-400 focus-visible:outline focus-visible:ring-2 focus-visible:ring-amber-500/50 rounded-md"
                        >
                          Abrir ficha
                          <ArrowRight className="h-4 w-4 shrink-0" aria-hidden />
                        </a>
                        {c.relatedCredentialSlug ? (
                          <a
                            href={credentialFichaHref(c.relatedCredentialSlug)}
                            className="inline-flex items-center gap-2 text-xs font-medium text-slate-500 hover:text-slate-300 focus-visible:outline focus-visible:ring-2 focus-visible:ring-amber-500/50 rounded-md"
                          >
                            Ver referencia en catálogo
                            <ExternalLink className="h-3.5 w-3.5 shrink-0 opacity-80" aria-hidden />
                          </a>
                        ) : null}
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            ) : null}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-700 bg-slate-950/60 p-6 sm:p-8 shadow-lg shadow-black/15">
          <div className="flex flex-col gap-4 mb-6">
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-amber-500/10 text-amber-500">
                <ListTree className="h-5 w-5" aria-hidden />
              </div>
              <div className="min-w-0">
                <h3 className="text-lg font-bold text-white">Catálogo de mandatos</h3>
                <p className="text-sm text-slate-400 mt-1 max-w-3xl leading-relaxed">
                  Referencias del extracto global cribadas a{" "}
                  <span className="text-slate-300">gestión de activos, plataformas y reporting de producto</span>
                  .{" "}
                  {filteredCredentials.length === enrichedCatalogAm.length ? (
                    <>
                      Listado completo: <span className="text-slate-300 tabular-nums">{filteredCredentials.length}</span>{" "}
                      fichas con resumen ejecutivo y ficha detallada.
                    </>
                  ) : (
                    <>
                      Se muestran{" "}
                      <span className="text-slate-300 tabular-nums">{filteredCredentials.length}</span> de{" "}
                      <span className="text-slate-300 tabular-nums">{enrichedCatalogAm.length}</span> según filtros y
                      búsqueda.
                    </>
                  )}
                </p>
                <p className="text-xs text-slate-500 mt-2 max-w-3xl leading-relaxed">
                  Cada resumen usa terminología de gestión de activos (IICs, mandatos, SFDR, cartera, plataformas,
                  distribución). Temas: SFDR y EET, MiFID, PIAs/PAIs, exclusiones, maestros, reporting y riesgo climático en
                  vehículos de inversión.
                </p>
              </div>
            </div>
          </div>

          <div className="mb-6 rounded-xl border border-slate-700/80 bg-slate-900/40 p-4 sm:p-5">
            <p className="text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-slate-500 mb-3">
              Ámbito del catálogo
            </p>
            <PillarDomainTabs
              value={catalogDomain}
              onChange={setCatalogDomain}
              variant="filters"
              ariaLabel="Ámbito de servicio para filtrar el catálogo de mandatos"
              className="mb-0"
            />
          </div>

          <div className="relative mb-6">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500 pointer-events-none" aria-hidden />
            <Input
              type="search"
              placeholder="Buscar mandato (p. ej. SFDR, EET, MiFID, PIA, exclusión, ESG, cartera…)"
              value={credentialQuery}
              onChange={(e) => setCredentialQuery(e.target.value)}
              className="pl-9 bg-slate-900/80 border-slate-600 text-slate-100 placeholder:text-slate-500"
              aria-label="Buscar en el catálogo de mandatos"
            />
            <p className="mt-2 text-xs text-slate-500">
              La búsqueda abarca título, lente y texto asociado; puede combinarse con el filtro de ámbito del catálogo.
            </p>
          </div>

          <ul className="divide-y divide-slate-800 rounded-xl border border-slate-700/90 bg-slate-900/30">
            {filteredCredentials.length > 0 ? (
              filteredCredentials.map((c) => (
                <li key={c.slug} className="p-4 sm:p-5 hover:bg-slate-800/25 transition-colors">
                  <div className="flex flex-col lg:flex-row lg:items-start gap-4">
                    <div className="flex flex-wrap gap-2 shrink-0">
                      <Badge className="bg-slate-800 text-amber-500/95 border border-slate-600 font-medium">
                        {c.domain}
                      </Badge>
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-semibold text-white text-base leading-snug">{c.displayTitle}</h4>
                      <p className="text-xs text-slate-500 mt-1">{c.lens}</p>
                      <p className="text-sm text-slate-400 mt-2 leading-relaxed">{c.brief}</p>
                      <a
                        href={credentialFichaHref(c.slug)}
                        className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-amber-500 hover:text-amber-400 focus-visible:outline focus-visible:ring-2 focus-visible:ring-amber-500/50 rounded-md"
                      >
                        Abrir ficha
                        <ArrowRight className="h-4 w-4" aria-hidden />
                      </a>
                    </div>
                  </div>
                </li>
              ))
            ) : (
              <li className="py-16 text-center text-sm text-slate-500 px-4">
                No hay mandatos que coincidan con los criterios. Ajuste el ámbito con los filtros de esta sección o amplíe la búsqueda.
              </li>
            )}
          </ul>
        </div>
      </div>
    </section>
  );
}
