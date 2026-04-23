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
import { CasoFichaView } from "./CasoFichaView";
import {
  buildEnrichedCatalog,
  findCredentialBySlug,
} from "../lib/credentialMeta";
import { getReutilizacionBadgeLabel } from "../data/credentialPortfolio";
import {
  parseCasosHash,
  credentialFichaHref,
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
import { PillarDomainTabs } from "./PillarOffer";
import type { CasosDomainKey } from "../data/casosDomainPillars";
import { cn } from "@/lib/utils";
import { consumePendingCatalogScrollRestore, setPendingCatalogScrollRestore } from "../lib/catalogScrollRestore";
import { CredentialVisualPreview } from "./FichaVisualPreview";
import { getCredentialExcelFicha } from "../data/credentialExcelFicha";
import { getDomainBadgeClasses } from "../lib/domainColors";
import { getFeaturedCaseById } from "../data/featuredCaseStudies";

type TrackRecordStat = {
  value: string;
  label: string;
  hint?: string;
  Icon: LucideIcon;
};

const STANDARD_SHOWCASE_ORDER = [
  "Helena VDC: sostenibilidad dentro de la plataforma",
  "Políticas de Exclusión y Marco de Inversión Sostenible",
  "Implementación MiFID ESG",
  "Definición de objetivos de inversión sostenible",
  "ALQUID Net Zero",
  "Sistema Integrado Riesgos Climáticos (CRIS)",
  "Gestión integral de riesgos climáticos (Analytics I C&E Risks)",
] as const;

function sortStandardShowcase<T extends { displayTitle: string }>(items: T[]): T[] {
  const orderIndex = new Map<string, number>(STANDARD_SHOWCASE_ORDER.map((t, i) => [t, i]));
  return [...items].sort((a, b) => {
    const ai = orderIndex.get(a.displayTitle) ?? Number.POSITIVE_INFINITY;
    const bi = orderIndex.get(b.displayTitle) ?? Number.POSITIVE_INFINITY;
    if (ai !== bi) return ai - bi;
    return a.displayTitle.localeCompare(b.displayTitle, "es");
  });
}

const LARGE_PRESENCE_LOGOS = new Set<string>([]);

function isLargePresenceLogo(name: string): boolean {
  return LARGE_PRESENCE_LOGOS.has(name);
}

function isCroppedPresenceLogo(name: string): boolean {
  return name === "March AM";
}

function isZoomedPresenceLogo(name: string): boolean {
  return name === "March Vida";
}

function isZoomedInPresenceLogo(name: string): boolean {
  return name === "Santander";
}

function isCompactPresenceLogo(name: string): boolean {
  return (
    name === "Allfunds" ||
    name === "CACEIS Investor Services" ||
    name === "Ibercaja"
  );
}

function isZoomedOutPresenceLogo(name: string): boolean {
  return (
    name === "Ibercaja" ||
    name === "CACEIS Investor Services" ||
    name === "Allfunds"
  );
}

function isSlightZoomOutPresenceLogo(name: string): boolean {
  return name === "Santalucía" || name === "Cajamar";
}

function isStrongZoomOutPresenceLogo(name: string): boolean {
  return false;
}

function getPresenceLogoScaleClass(name: string): string | null {
  if (isCroppedPresenceLogo(name)) return "scale-125";
  if (isZoomedPresenceLogo(name)) return "scale-115";
  if (name === "Santander") return "scale-155";
  if (name === "Bankinter") return "scale-75";
  if (isCompactPresenceLogo(name)) return "scale-85";
  if (isSlightZoomOutPresenceLogo(name)) return "scale-95";
  if (isStrongZoomOutPresenceLogo(name)) return "scale-85";
  if (isZoomedOutPresenceLogo(name)) return "scale-80";
  return null;
}

function formatCount(n: number): string {
  return String(n);
}

function withBaseUrl(assetPath: string): string {
  if (!assetPath) return assetPath;
  if (/^(https?:)?\/\//i.test(assetPath) || assetPath.startsWith("data:")) return assetPath;
  if (assetPath.startsWith("/")) return `${import.meta.env.BASE_URL}${assetPath.slice(1)}`;
  return assetPath;
}

function getCredentialKeywordLabel(project: string, fallbackLens: string): string {
  const keyword = getCredentialExcelFicha(project)?.keyword?.trim();
  return keyword ? keyword : fallbackLens;
}

function getTrackRecordStats(enEjecucion: string, referenciasVistaEstandar: number): TrackRecordStat[] {
  return [
    {
      value: "35",
      label: "Iniciativas vinculadas",
      hint: "Credenciales aplicables a la gestión de activos",
      Icon: FolderKanban,
    },
    {
      value: enEjecucion,
      label: "En ejecución",
      hint: "Proyectos activos en el momento",
      Icon: Activity,
    },
    {
      value: "20+",
      label: "Entidades",
      hint: "Gestoras, depositarias, plataformas de inversión, bancos, aseguradoras",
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
          "Distinguimos aquellas inciativas en curso actualmente y el subbloque temático. Dentro de la ficha interactiva, se especifica el tipo de entidad con la que se ha trabajado, el desafío del proyecto y el enfoque y entragables.",
      };
  }
}

export function CasosDeExito() {
  const [hashRoute, setHashRoute] = useState(parseCasosHash);
  /** Filtro del listado de credenciales. La vista estándar no se filtra por ámbito. */
  const [catalogDomain, setCatalogDomain] = useState<CasosDomainKey>("Todos");
  const [credentialQuery, setCredentialQuery] = useState("");
  const [pendingRestore, setPendingRestore] = useState(() => consumePendingCatalogScrollRestore());

  const enrichedCatalogFull = useMemo(
    () => buildEnrichedCatalog(CREDENTIAL_CATALOG),
    []
  );

  const standardCredentials = useMemo(
    () => enrichedCatalogFull.filter((c) => c.vistaEstandar),
    [enrichedCatalogFull]
  );

  const standardForActiveDomain = useMemo(
    () => sortStandardShowcase(standardCredentials),
    [standardCredentials]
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

  useLayoutEffect(() => {
    if (effectiveHashRoute.kind !== "none") return;
    if (!pendingRestore) return;

    const restore = pendingRestore;
    setPendingRestore(null);

    requestAnimationFrame(() => {
      if (restore.slug) {
        const el = document.getElementById(`cred-${restore.slug}`);
        if (el) {
          el.scrollIntoView({ behavior: "auto", block: "start" });
          return;
        }
      }
      window.scrollTo({ top: Math.max(0, restore.top), left: 0, behavior: "auto" });
    });
  }, [effectiveHashRoute.kind, pendingRestore]);

  const filteredCredentials = useMemo(() => {
    const q = credentialQuery.trim().toLowerCase();
    return enrichedCatalogFull.filter((c) => {
      if (catalogDomain !== "Todos" && c.domain !== catalogDomain) return false;
      if (!q) return true;
      const reuseLabel = getReutilizacionBadgeLabel(c.reutilizacion).toLowerCase();
      return (
        c.full.toLowerCase().includes(q) ||
        c.title.toLowerCase().includes(q) ||
        c.displayTitle.toLowerCase().includes(q) ||
        c.displayFull.toLowerCase().includes(q) ||
        c.lens.toLowerCase().includes(q) ||
        c.domain.toLowerCase().includes(q) ||
        c.project.toLowerCase().includes(q) ||
        c.tipologiaCliente.toLowerCase().includes(q) ||
        c.reutilizacion.toLowerCase().includes(q) ||
        reuseLabel.includes(q) ||
        (c.referenciaClave && (q.includes("clave") || q.includes("referencia")))
      );
    });
  }, [enrichedCatalogFull, credentialQuery, catalogDomain]);

  const inProgressCount = useMemo(
    () => enrichedCatalogFull.reduce((acc, c) => acc + (c.enCurso ? 1 : 0), 0),
    [enrichedCatalogFull]
  );
  const trackStats = getTrackRecordStats(formatCount(inProgressCount), standardCredentials.length);
  const casosSectionCopy = getUnifiedCasosSectionCopy("Todos");

  if (effectiveHashRoute.kind === "cred") {
    const cr = findCredentialBySlug(enrichedCatalogFull, effectiveHashRoute.slug)!;
    return (
      <section className="py-16 bg-slate-900 text-slate-100 min-h-screen">
        <div className="container mx-auto px-4 max-w-6xl">
          <CasoFichaView
            key={`c-${effectiveHashRoute.slug}`}
            variant="credential"
            credential={cr}
            backToPillar={effectiveHashRoute.backToPillar}
          />
        </div>
      </section>
    );
  }

  return (
    <section id="casos-contenido" className="py-16 bg-slate-900 text-slate-100 min-h-screen scroll-mt-24">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Experiencias y referencias</h2>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto leading-relaxed">
            Trayectoria que combina dominio normativo con despliegue operativo en gestión de activos. El catálogo reúne más
            de treinta credenciales seleccionadas, orientadas a la transformación de plataformas de inversión y al despliegue
            de estándares ESG.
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
            Presencia en entidades
          </p>
          <p className="text-center text-sm text-slate-400 max-w-2xl mx-auto mb-8 leading-relaxed">
            {CLIENT_PRESENCE_TAGLINE}
          </p>
          <div className="flex flex-wrap justify-center gap-3 md:gap-4">
            {ENTIDADES_FINANCIERAS_SHOWCASE.map(({ name, logoSrc }) => (
              <div
                key={name}
                className="flex min-h-[3.5rem] min-w-[9.5rem] max-w-[15rem] flex-1 basis-[calc(50%-0.375rem)] sm:basis-auto flex-col items-center justify-start gap-2 rounded-xl border border-slate-600/90 bg-slate-800/50 px-3 py-3 text-center"
              >
                {logoSrc ? (
                  <div
                    className={cn(
                      "flex w-full max-w-[12rem] items-center justify-center rounded-lg bg-white shadow-sm",
                      isLargePresenceLogo(name) ? "h-14 px-2 py-0.5" : "h-10 px-2 py-1.5",
                      (isCroppedPresenceLogo(name) ||
                        isZoomedPresenceLogo(name) ||
                        isZoomedInPresenceLogo(name)) &&
                        "overflow-hidden"
                    )}
                  >
                    <img
                      src={withBaseUrl(logoSrc)}
                      alt={name}
                      className={cn(
                        "object-contain object-center",
                        isLargePresenceLogo(name)
                          ? "h-full w-auto max-w-[11.5rem]"
                          : isCompactPresenceLogo(name)
                            ? "max-h-6 w-full"
                            : "max-h-7 w-full",
                        getPresenceLogoScaleClass(name)
                      )}
                    />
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
        </div>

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

          {standardForActiveDomain.length > 0 ? (
            <div className="flex flex-wrap gap-6 lg:gap-8 items-stretch">
              {standardForActiveDomain.map((c) => (
                <Card
                  key={c.slug}
                  className="min-w-0 flex-[1_1_100%] md:flex-[1_1_calc((100%-1.5rem)/2)] lg:flex-[1_1_calc((100%-2rem)/2)] border-slate-700 bg-slate-800/80 overflow-hidden shadow-lg flex flex-col h-full ring-1 ring-white/5"
                >
                  <div className="p-5 sm:p-6 flex flex-col flex-1">
                    <div className="flex flex-wrap items-center gap-2 mb-3">
                      <Badge variant="outline" className={cn("border", getDomainBadgeClasses(c.domain))}>
                        {c.domain}
                      </Badge>
                      <Badge variant="secondary" className="bg-slate-900 text-slate-300 border border-slate-600">
                        {getCredentialKeywordLabel(c.project, c.lens)}
                      </Badge>
                      {c.tipologiaCliente?.trim() ? (
                        <Badge variant="outline" className="border-slate-600 text-slate-300">
                          {c.tipologiaCliente}
                        </Badge>
                      ) : null}
                      {c.enCurso ? (
                        <Badge className="bg-amber-500/15 text-amber-400 border border-amber-500/35 font-medium">
                          En curso
                        </Badge>
                      ) : null}
                    </div>
                    <h4 className="text-lg font-bold text-white mb-1 leading-snug">{c.displayTitle}</h4>
                    {(() => {
                      const helenaStandardChallenge =
                        "Helena es la plataforma estratégica de BBVA Asset Management. Los compromisos globales de BBVA AM&GW —UN PRI y Net Zero Asset Managers— exigen calcular métricas ESG para todas las carteras.";
                      const alquidStandardChallenge =
                        "Las entidades financieras necesitan sistematizar la huella financiada y la descarbonización de cartera, superando retos como la fragmentación del dato, metodologías rígidas y resultados poco accionables. ALQUID Net Zero —desarrollado por Nfq— responde con un ecosistema integrado que conecta huella financiada, planificación y proyección de balance en un mismo marco analítico.";
                      const crisStandardChallenge =
                        "Featuring con BlackRock: implementación de Aladdin Foresight para gestionar el riesgo climático de transición en carteras de inversión y crédito. A través de valoraciones y parámetros ajustados al clima, permite a instituciones financieras cuantificar riesgos y oportunidades climáticas.";
                      const mifidStandardChallenge =
                        "Acompañamiento en la integración de requerimientos ESG de MiFID para cliente y producto, desde el levantamiento normativo y aterrizaje de políticas locales hasta la definición del cuestionario, elaboración de especificaciones funcionales, desarrollo de pantallas de simulación, maquetas y guías de usuario para gestores.";
                      const challenge = getCredentialExcelFicha(c.project)?.challenge?.trim();
                      const body =
                        c.project === "Helena VDC: sostenibilidad dentro de la plataforma"
                          ? helenaStandardChallenge
                          : c.project === "ALQUID Net Zero"
                            ? alquidStandardChallenge
                            : c.project === "Sistema Integrado Riesgos Climáticos (CRIS)"
                              ? crisStandardChallenge
                              : c.project === "Implementación MiFID ESG"
                                ? mifidStandardChallenge
                          : challenge && challenge.length > 0
                            ? challenge
                            : c.brief;
                      return (
                        <p className="text-sm text-slate-400 leading-relaxed whitespace-pre-line">{body}</p>
                      );
                    })()}
                    <div className="mt-4 w-full min-h-[11.5rem] sm:min-h-[12.5rem] flex items-center">
                      <div className="w-full">
                        <CredentialVisualPreview
                          domain={c.domain}
                          lens={c.lens}
                          slug={c.slug}
                          project={c.project}
                        />
                      </div>
                    </div>
                    <div className="mt-auto pt-5 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center">
                      <a
                        href={credentialFichaHref(c.slug)}
                        onClick={() => setPendingCatalogScrollRestore({ top: window.scrollY, slug: c.slug })}
                        className="inline-flex items-center gap-2 text-sm font-semibold text-amber-500 hover:text-amber-400 focus-visible:outline focus-visible:ring-2 focus-visible:ring-amber-500/50 rounded-md"
                      >
                        Abrir ficha interactiva
                        <ArrowRight className="h-4 w-4 shrink-0" aria-hidden />
                      </a>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          ) : (
            <div className="rounded-xl border border-slate-700/80 bg-slate-900/30 p-8 text-center text-sm text-slate-500">
              No hay proyectos marcados como vista estándar para este ámbito.
            </div>
          )}
        </div>

        <div className="rounded-2xl border border-slate-700 bg-slate-950/60 p-6 sm:p-8 shadow-lg shadow-black/15 text-slate-100">
          <div className="flex flex-col gap-4 mb-6">
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-amber-500/10 text-amber-500">
                <ListTree className="h-5 w-5" aria-hidden />
              </div>
              <div className="min-w-0">
                <h3 className="text-lg font-bold text-white">Catálogo de Iniciativas</h3>
                <p className="text-sm text-slate-400 mt-1 max-w-3xl leading-relaxed">
                  Selección de proyectos aplicables a la{" "}
                  <span className="text-slate-300">gestión de activos</span>. Acote la lista con el ámbito del catálogo y la búsqueda.{" "}
                  {catalogDomain === "Todos" && !credentialQuery.trim() ? (
                    <>
                      Sin filtros de ámbito ni búsqueda:{" "}
                      <span className="text-slate-300 tabular-nums">{filteredCredentials.length}</span> iniciativas con resumen
                      ejecutivo y ficha detallada.
                    </>
                  ) : (
                    <>
                      Resultado:{" "}
                      <span className="text-slate-300 tabular-nums">{filteredCredentials.length}</span> iniciativas según ámbito y
                      búsqueda.
                    </>
                  )}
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
            <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
              <Search className="h-4 w-4 text-slate-500" aria-hidden />
            </div>
            <Input
              type="search"
              placeholder="Buscar iniciativa (p. ej. SFDR, EET, MiFID, PIA, exclusión, ESG, cartera…)"
              value={credentialQuery}
              onChange={(e) => setCredentialQuery(e.target.value)}
              className="pl-9 bg-slate-900/80 border-slate-600 text-slate-100 placeholder:text-slate-500"
              aria-label="Buscar en el catálogo de mandatos"
            />
            <p className="mt-2 text-xs text-slate-500">
              La búsqueda abarca título y texto asociado; puede combinarse con el filtro de ámbito del catálogo.
            </p>
          </div>

          <ul className="divide-y divide-slate-800 rounded-xl border border-slate-700/90 bg-slate-900/30">
            {filteredCredentials.length > 0 ? (
              filteredCredentials.map((c) => (
                <li
                  key={c.slug}
                  id={`cred-${c.slug}`}
                  className="p-4 sm:p-5 hover:bg-slate-800/25 transition-colors scroll-mt-24"
                >
                  <div className="min-w-0">
                    <h4 className="font-semibold text-white text-base leading-snug">{c.displayTitle}</h4>
                    <div className="mt-1 flex flex-wrap items-center gap-2">
                      <p className="text-xs text-slate-500">{getCredentialKeywordLabel(c.project, c.lens)}</p>
                      {c.enCurso ? (
                        <Badge className="bg-amber-500/15 text-amber-400 border border-amber-500/35 font-medium">
                          En curso
                        </Badge>
                      ) : null}
                    </div>
                    <p className="text-sm text-slate-400 mt-2 leading-relaxed">{c.brief}</p>
                    <a
                      href={credentialFichaHref(c.slug)}
                      onClick={() => setPendingCatalogScrollRestore({ top: window.scrollY, slug: c.slug })}
                      className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-amber-500 hover:text-amber-400 focus-visible:outline focus-visible:ring-2 focus-visible:ring-amber-500/50 rounded-md"
                    >
                      Abrir ficha
                      <ArrowRight className="h-4 w-4" aria-hidden />
                    </a>
                  </div>
                </li>
              ))
            ) : (
              <li className="py-16 text-center text-sm text-slate-500 px-4">
                No hay mandatos que coincidan con los criterios. Ajuste el ámbito del catálogo o amplíe la búsqueda.
              </li>
            )}
          </ul>
        </div>
      </div>
    </section>
  );
}
