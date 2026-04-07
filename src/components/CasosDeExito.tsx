import { useEffect, useLayoutEffect, useMemo, useState } from "react";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import {
  CREDENTIAL_CATALOG,
  ENTIDADES_FINANCIERAS_SHOWCASE,
  CLIENTES_CORPORATIVOS_SHOWCASE,
} from "../data/credentials";
import {
  FEATURED_CASE_STUDIES,
  getFeaturedCaseById,
} from "../data/featuredCaseStudies";
import { CasoFichaView } from "./CasoFichaView";
import {
  buildEnrichedCatalog,
  findCredentialBySlug,
} from "../lib/credentialMeta";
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
  LineChart,
} from "lucide-react";
import { FeaturedShowcasePreview } from "./FeaturedShowcasePreview";

type TrackRecordStat = {
  value: string;
  label: string;
  hint?: string;
  Icon: LucideIcon;
};

const MANDATOS_EN_EJECUCION = "25+";

const DOMAINS = [
  "Todos",
  "Sustainable Finance",
  "Net Zero & ESG Risks",
  "Reporting & Corporates",
] as const;

function getTrackRecordStats(enEjecucion: string): TrackRecordStat[] {
  return [
    {
      value: "100+",
      label: "Referencias catalogadas",
      Icon: FolderKanban,
    },
    {
      value: enEjecucion,
      label: "En ejecución",
      hint: "Mandatos activos en cartera",
      Icon: Activity,
    },
    {
      value: "50+",
      label: "Personas involucradas",
      hint: "Consultores, data, negocio y PMO por iniciativa",
      Icon: Users,
    },
  ];
}

export function CasosDeExito() {
  const [hashRoute, setHashRoute] = useState(parseCasosHash);
  const [activeDomain, setActiveDomain] = useState<string>("Todos");
  const [credentialQuery, setCredentialQuery] = useState("");

  const enrichedCatalog = useMemo(
    () => buildEnrichedCatalog(CREDENTIAL_CATALOG),
    []
  );

  useEffect(() => {
    const sync = () => setHashRoute(parseCasosHash());
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);

  /** Slugs o IDs antiguos en la URL: mostrar el listado y limpiar el hash sin pantalla de error. */
  useLayoutEffect(() => {
    if (hashRoute.kind === "cred" && !findCredentialBySlug(enrichedCatalog, hashRoute.slug)) {
      setCasosHash({ kind: "none" });
    }
    if (hashRoute.kind === "featured" && !getFeaturedCaseById(hashRoute.id)) {
      setCasosHash({ kind: "none" });
    }
  }, [hashRoute, enrichedCatalog]);

  const effectiveHashRoute = useMemo((): CasosHash => {
    if (hashRoute.kind === "cred" && !findCredentialBySlug(enrichedCatalog, hashRoute.slug)) {
      return { kind: "none" };
    }
    if (hashRoute.kind === "featured" && !getFeaturedCaseById(hashRoute.id)) {
      return { kind: "none" };
    }
    return hashRoute;
  }, [hashRoute, enrichedCatalog]);

  const filteredFeatured = useMemo(() => {
    if (activeDomain === "Todos") return FEATURED_CASE_STUDIES;
    return FEATURED_CASE_STUDIES.filter((c) => c.domain === activeDomain);
  }, [activeDomain]);

  const filteredCredentials = useMemo(() => {
    const q = credentialQuery.trim().toLowerCase();
    return enrichedCatalog.filter((c) => {
      if (activeDomain !== "Todos" && c.domain !== activeDomain) return false;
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
  }, [enrichedCatalog, credentialQuery, activeDomain]);

  const trackStats = getTrackRecordStats(MANDATOS_EN_EJECUCION);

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
    const cr = findCredentialBySlug(enrichedCatalog, effectiveHashRoute.slug)!;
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
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Nuestros casos de éxito</h2>
          <p className="text-lg text-slate-400 max-w-3xl mx-auto">
            Casos destacados, catálogo filtrable por ámbito y fichas con el detalle de cada referencia.
          </p>
        </div>

        <div className="mb-10 rounded-2xl border border-slate-700 bg-gradient-to-b from-slate-800/90 to-slate-950/80 p-6 sm:p-8 md:p-10 shadow-xl shadow-black/20">
          <p className="text-center text-[0.65rem] font-semibold uppercase tracking-[0.22em] text-amber-500/90 mb-6 md:mb-8">
            Track record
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

          <div className="mt-10 pt-10 border-t border-slate-700/80 space-y-10">
            <div>
              <p className="text-center text-[0.65rem] font-semibold uppercase tracking-[0.22em] text-slate-500 mb-5">
                Principales entidades financieras
              </p>
              <div className="flex flex-wrap justify-center gap-3 md:gap-4">
                {ENTIDADES_FINANCIERAS_SHOWCASE.map(({ name, logoSrc }) => (
                  <div
                    key={name}
                    className="flex min-h-[3.75rem] min-w-[10.5rem] max-w-[16rem] flex-1 basis-[calc(50%-0.375rem)] sm:basis-auto flex-col items-center justify-center gap-2 rounded-xl border border-slate-600/90 bg-slate-800/60 px-3 py-3 text-center shadow-inner"
                  >
                    {logoSrc ? (
                      <div className="flex h-11 w-full max-w-[13rem] items-center justify-center rounded-lg bg-white px-3 py-2 shadow-sm">
                        <img
                          src={logoSrc}
                          alt={name}
                          className="max-h-8 w-full object-contain object-center"
                        />
                      </div>
                    ) : (
                      <div className="flex h-9 w-full max-w-[13rem] items-center justify-center rounded-lg bg-slate-900/70 text-amber-500/90">
                        {name.includes("Asset") ? (
                          <LineChart className="h-5 w-5" aria-hidden />
                        ) : (
                          <Landmark className="h-5 w-5" aria-hidden />
                        )}
                      </div>
                    )}
                    <span className="text-[0.7rem] sm:text-xs font-semibold text-slate-300 leading-tight px-1">
                      {name}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <p className="text-center text-[0.65rem] font-semibold uppercase tracking-[0.22em] text-slate-500 mb-5">
                Principales clientes y sectores corporativos
              </p>
              <div className="flex flex-wrap justify-center gap-3 md:gap-4">
                {CLIENTES_CORPORATIVOS_SHOWCASE.map(({ name, logoSrc }) => {
                  const CorpIcon =
                    name.includes("Private") || name.includes("equity")
                      ? Briefcase
                      : name.includes("industrial") || name.includes("utilities")
                        ? Factory
                        : Building2;
                  return (
                    <div
                      key={name}
                      className="flex min-h-[3.75rem] min-w-[10.5rem] max-w-[16rem] flex-1 basis-[calc(50%-0.375rem)] sm:basis-auto flex-col items-center justify-center gap-2 rounded-xl border border-slate-600/90 bg-slate-800/60 px-3 py-3 text-center shadow-inner"
                    >
                      {logoSrc ? (
                        <img
                          src={logoSrc}
                          alt={name}
                          className="h-9 w-full max-w-[13rem] object-contain object-center opacity-95"
                        />
                      ) : (
                        <div className="flex h-9 w-full max-w-[13rem] items-center justify-center rounded-lg bg-slate-900/70 text-amber-500/90">
                          <CorpIcon className="h-5 w-5" aria-hidden />
                        </div>
                      )}
                      <span className="text-[0.7rem] sm:text-xs font-semibold text-slate-300 leading-tight px-1">
                        {name}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {DOMAINS.map((domain) => (
            <Button
              key={domain}
              variant={activeDomain === domain ? "default" : "outline"}
              onClick={() => setActiveDomain(domain)}
              className={
                activeDomain === domain
                  ? "bg-amber-500 text-slate-900 hover:bg-amber-600 border-amber-500"
                  : "text-slate-300 bg-slate-800 border-slate-700 hover:bg-slate-700 hover:text-white"
              }
            >
              {domain}
            </Button>
          ))}
        </div>

        <div className="mb-14">
          <div className="flex items-start gap-3 mb-6">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-amber-500/10 text-amber-500">
              <FileText className="h-5 w-5" aria-hidden />
            </div>
            <div>
              <h3 className="text-xl font-bold text-white">Casos destacados</h3>
              <p className="text-sm text-slate-400 mt-1 max-w-2xl">
                Un caso referencia por vertical, con vista previa ilustrativa de producto o entregable. Abre la ficha para desafío, enfoque y resultados.
              </p>
            </div>
          </div>

          {filteredFeatured.length > 0 ? (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
              {filteredFeatured.map((c) => (
                <Card
                  key={c.id}
                  className="border-slate-700 bg-slate-800/80 overflow-hidden shadow-lg flex flex-col h-full ring-1 ring-white/5"
                >
                  <div className="p-4 pb-0 sm:p-5 sm:pb-0">
                    <div className="mb-4 aspect-[16/11] min-h-[11rem]">
                      <FeaturedShowcasePreview kind={c.showcasePreview} />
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
                    <div className="mt-5 flex flex-col gap-2.5">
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
          ) : (
            <p className="text-center text-slate-500 py-8">No hay casos destacados en este ámbito.</p>
          )}
        </div>

        <div className="rounded-2xl border border-slate-700 bg-slate-950/60 p-6 sm:p-8 shadow-lg shadow-black/15">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-amber-500/10 text-amber-500">
                <ListTree className="h-5 w-5" aria-hidden />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white">Catálogo de referencias</h3>
                <p className="text-sm text-slate-400 mt-0.5">
                  {filteredCredentials.length} resultados con los filtros actuales
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-col md:flex-row gap-3 md:gap-4 mb-6">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500 pointer-events-none" aria-hidden />
              <Input
                type="search"
                placeholder="Buscar en título o ámbito…"
                value={credentialQuery}
                onChange={(e) => setCredentialQuery(e.target.value)}
                className="pl-9 bg-slate-900/80 border-slate-600 text-slate-100 placeholder:text-slate-500"
                aria-label="Buscar en el catálogo"
              />
            </div>
            <label className="sr-only" htmlFor="catalog-domain">
              Filtrar catálogo por categoría
            </label>
            <select
              id="catalog-domain"
              value={activeDomain}
              onChange={(e) => setActiveDomain(e.target.value)}
              className="h-10 min-w-[14rem] md:min-w-[16rem] rounded-md border border-slate-600 bg-slate-900/80 px-3 text-sm text-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500/50"
            >
              {DOMAINS.map((d) => (
                <option key={d} value={d}>
                  {d === "Todos" ? "Todas las categorías" : d}
                </option>
              ))}
            </select>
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
                      <p className="text-sm text-slate-400 mt-2 leading-relaxed">{c.brief}</p>
                      <a
                        href={credentialFichaHref(c.slug)}
                        className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-amber-500 hover:text-amber-400 focus-visible:outline focus-visible:ring-2 focus-visible:ring-amber-500/50 rounded-md"
                      >
                        Ver ficha interactiva
                        <ArrowRight className="h-4 w-4" aria-hidden />
                      </a>
                    </div>
                  </div>
                </li>
              ))
            ) : (
              <li className="py-16 text-center text-sm text-slate-500">No hay resultados con esos criterios.</li>
            )}
          </ul>
        </div>
      </div>
    </section>
  );
}
