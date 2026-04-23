import { useCallback, useLayoutEffect, useState } from "react";
import { ArrowLeft, CheckCircle2, Copy, ExternalLink, Lightbulb, Link2, Target, BarChart, Images } from "lucide-react";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import type { CaseStudy } from "../data/featuredCaseStudies";
import type { EnrichedCredential } from "../lib/credentialMeta";
import { credentialFichaHref, featuredFichaHref, setCasosHash } from "../lib/casosHash";
import { getCredentialFichaBody } from "../data/credentialFichaContent";
import { getCredentialExcelFicha } from "../data/credentialExcelFicha";
import { FeaturedShowcasePreview } from "./FeaturedShowcasePreview";
import { FeaturedCaseDeliverableGallery } from "./DeliverableInfographics";
import { CredentialVisualPreview } from "./FichaVisualPreview";
import { hasPendingCatalogScrollRestore, setPendingCatalogScrollRestore } from "../lib/catalogScrollRestore";
import { getDomainBadgeClasses } from "../lib/domainColors";
import { cn } from "@/lib/utils";

type CasoFichaViewProps =
  | { variant: "featured"; caseStudy: CaseStudy }
  | { variant: "credential"; credential: EnrichedCredential; backToPillar?: string };

function parseDashBullets(text: string): string[] {
  return text
    .split("\n")
    .map((l) => l.trim())
    .filter(Boolean)
    .map((l) => (l.startsWith("-") ? l.replace(/^-+\s*/, "").trim() : l))
    .filter(Boolean);
}

export function CasoFichaView(props: CasoFichaViewProps) {
  const [copied, setCopied] = useState(false);
  const baseUrl = typeof import.meta !== "undefined" ? import.meta.env.BASE_URL ?? "/" : "/";
  const assetUrl = (p: string) => (p.startsWith("/") ? `${baseUrl}${p.slice(1)}` : p);

  useLayoutEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, []);

  const shareUrl = useCallback(() => {
    const href =
      props.variant === "featured"
        ? featuredFichaHref(props.caseStudy.id)
        : credentialFichaHref(props.credential.slug);
    return `${window.location.origin}${window.location.pathname}${window.location.search}${href}`;
  }, [props]);

  const copyLink = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(shareUrl());
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }, [shareUrl]);

  const onBack = () => {
    if (props.variant === "credential" && props.backToPillar) {
      window.location.hash = `pilar/${encodeURIComponent(props.backToPillar)}`;
      requestAnimationFrame(() => document.getElementById("pilares")?.scrollIntoView({ behavior: "smooth", block: "start" }));
      return;
    }
    if (props.variant === "credential") {
      // Al volver al catálogo, reubicar a la altura de la iniciativa.
      setPendingCatalogScrollRestore({ top: 0, slug: props.credential.slug });
    }
    setCasosHash({ kind: "none" });
    requestAnimationFrame(() => {
      // Si venimos de una ficha abierta desde el catálogo, dejamos que CasosDeExito restaure la posición.
      if (hasPendingCatalogScrollRestore()) return;
      document.getElementById("casos-contenido")?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  };

  if (props.variant === "featured") {
    const c = props.caseStudy;
    return (
      <div className="min-h-[70vh] pb-16 animate-in fade-in duration-300 text-slate-100">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <Button
            type="button"
            variant="ghost"
            className="w-fit text-slate-300 hover:text-white hover:bg-slate-800"
            onClick={onBack}
          >
            <ArrowLeft className="mr-2 h-4 w-4" aria-hidden />
            Volver a experiencias y referencias
          </Button>
          <Button
            type="button"
            variant="outline"
            size="sm"
            className="border-slate-600 bg-slate-800/50 text-slate-200 hover:bg-slate-800"
            onClick={copyLink}
          >
            {copied ? (
              <>
                <CheckCircle2 className="mr-2 h-4 w-4 text-amber-500" aria-hidden />
                Enlace copiado
              </>
            ) : (
              <>
                <Copy className="mr-2 h-4 w-4" aria-hidden />
                Copiar enlace a esta ficha
              </>
            )}
          </Button>
        </div>

        <header className="mb-10 rounded-2xl border border-slate-700 bg-gradient-to-br from-slate-800/90 to-slate-950 p-6 sm:p-10">
          <div className="flex flex-wrap items-center gap-2 mb-4">
            <Badge
              variant="secondary"
              className={
                c.status === "Cerrado"
                  ? "bg-slate-800 text-slate-300 border border-slate-600"
                  : "bg-amber-500/20 text-amber-400 border border-amber-500/40"
              }
            >
              {c.status}
            </Badge>
            <Badge variant="outline" className={cn("border", getDomainBadgeClasses(c.domain))}>
              {c.domain}
            </Badge>
            <Badge variant="outline" className="border-slate-600 text-slate-400 font-normal">
              {c.sector}
            </Badge>
          </div>
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white tracking-tight mb-2">
            {c.title}
          </h1>
          <p className="mt-4 text-slate-400 max-w-3xl leading-relaxed">{c.summary}</p>
          <div className="mt-6 flex flex-wrap gap-2">
            {c.capabilities.map((cap) => (
              <Badge key={cap} variant="outline" className="bg-slate-900/50 border-slate-600 text-slate-300">
                {cap}
              </Badge>
            ))}
          </div>
        </header>

        <Tabs defaultValue="desafio" className="w-full">
          <TabsList variant="line" className="mb-6 w-full flex-wrap justify-start gap-1 bg-transparent p-0 h-auto">
            <TabsTrigger value="preview" className="data-active:text-amber-500">
              Vista previa
            </TabsTrigger>
            <TabsTrigger value="desafio" className="data-active:text-amber-500">
              Desafío
            </TabsTrigger>
            <TabsTrigger value="enfoque" className="data-active:text-amber-500">
              Enfoque
            </TabsTrigger>
            <TabsTrigger value="resultados" className="data-active:text-amber-500">
              Resultados
            </TabsTrigger>
          </TabsList>
          <TabsContent value="preview" className="rounded-xl border border-slate-700 bg-slate-800/40 p-6 sm:p-8 space-y-10">
            <div>
              <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-500 mb-4 flex items-center gap-2">
                <Images className="h-4 w-4 text-amber-500" aria-hidden />
                Producto / interfaz
              </h2>
              <p className="text-slate-400 text-sm mb-6 max-w-2xl leading-relaxed">
                Representación esquemática del alcance o del flujo descrito en la ficha.
              </p>
              <div className="max-w-3xl mx-auto">
                <FeaturedShowcasePreview kind={c.showcasePreview} />
              </div>
            </div>
            <div className="border-t border-slate-700/80 pt-10">
              <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-500 mb-4 flex items-center gap-2">
                <Images className="h-4 w-4 text-amber-500" aria-hidden />
                Infografías de entregables
              </h2>
              <FeaturedCaseDeliverableGallery domain={c.domain} caseId={c.id} />
            </div>
          </TabsContent>
          <TabsContent value="desafio" className="rounded-xl border border-slate-700 bg-slate-800/40 p-6 sm:p-8">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-500 mb-4 flex items-center gap-2">
              <Target className="h-4 w-4 text-amber-500" aria-hidden />
              Desafío
            </h2>
            <p className="text-slate-200 leading-relaxed">{c.challenge}</p>
          </TabsContent>
          <TabsContent value="enfoque" className="rounded-xl border border-slate-700 bg-slate-800/40 p-6 sm:p-8">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-500 mb-4 flex items-center gap-2">
              <Lightbulb className="h-4 w-4 text-amber-500" aria-hidden />
              Enfoque
            </h2>
            <ul className="space-y-4">
              {c.approach.map((item, i) => (
                <li key={i} className="flex gap-3 text-slate-200 leading-relaxed">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-500" />
                  {item}
                </li>
              ))}
            </ul>
          </TabsContent>
          <TabsContent value="resultados" className="rounded-xl border border-slate-700 bg-slate-800/40 p-6 sm:p-8">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-500 mb-4 flex items-center gap-2">
              <BarChart className="h-4 w-4 text-amber-500" aria-hidden />
              Resultados
            </h2>
            <ul className="space-y-3">
              {c.results.map((item, i) => (
                <li
                  key={i}
                  className="flex gap-3 rounded-lg border border-slate-700 bg-slate-900/50 p-4 text-slate-100"
                >
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-amber-500" aria-hidden />
                  {item}
                </li>
              ))}
            </ul>
          </TabsContent>
        </Tabs>
      </div>
    );
  }

  const k = props.credential;
  const excelFicha = getCredentialExcelFicha(k.project);
  const legacyFicha = getCredentialFichaBody(k.slug);
  const fichaBody = excelFicha
    ? excelFicha
    : legacyFicha
      ? {
          keyword: "",
          challenge: legacyFicha.challenge,
          approach: legacyFicha.approach.join("\n"),
          deliverables: legacyFicha.deliverables.join("\n"),
        }
      : undefined;
  const hasPreview = Boolean(k.vistaEstandar);
  const hasDesafio = Boolean(fichaBody?.challenge?.trim());
  const hasEnfoque = Boolean(fichaBody?.approach?.trim());
  const hasEntregables = Boolean(fichaBody?.deliverables?.trim());
  const defaultCredTab = hasPreview
    ? "preview"
    : hasDesafio
      ? "desafio"
      : hasEnfoque
        ? "enfoque"
        : hasEntregables
          ? "entregables"
          : "desafio";
  const showAlquidNetZeroLink = k.project === "ALQUID Net Zero";

  return (
    <div className="min-h-[70vh] pb-16 animate-in fade-in duration-300 text-slate-100">
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <Button
          type="button"
          variant="ghost"
          className="w-fit text-slate-300 hover:text-white hover:bg-slate-800"
          onClick={onBack}
        >
          <ArrowLeft className="mr-2 h-4 w-4" aria-hidden />
          {props.backToPillar ? `Volver a ${props.backToPillar}` : "Volver al catálogo"}
        </Button>
        <Button
          type="button"
          variant="outline"
          size="sm"
          className="border-slate-600 bg-slate-800/50 text-slate-200 hover:bg-slate-800"
          onClick={copyLink}
        >
          {copied ? (
            <>
              <CheckCircle2 className="mr-2 h-4 w-4 text-amber-500" aria-hidden />
              Enlace copiado
            </>
          ) : (
            <>
              <Link2 className="mr-2 h-4 w-4" aria-hidden />
              Copiar enlace
            </>
          )}
        </Button>
      </div>

      <header className="mb-10 rounded-2xl border border-slate-700 bg-gradient-to-br from-slate-800/90 to-slate-950 p-6 sm:p-10">
        <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="outline" className={cn("border font-medium", getDomainBadgeClasses(k.domain))}>
              {k.domain}
            </Badge>
            {k.enCurso ? (
              <Badge className="bg-amber-500/15 text-amber-400 border border-amber-500/35 font-medium">En curso</Badge>
            ) : null}
            {k.tipologiaCliente && k.tipologiaCliente !== "-" ? (
              <Badge variant="outline" className="border-slate-600 text-slate-300">
                {k.tipologiaCliente}
              </Badge>
            ) : null}
          </div>

          {showAlquidNetZeroLink ? (
            <a
              href="https://www.alquid.io/solution/net-zero"
              target="_blank"
              rel="noreferrer"
              className="w-fit inline-flex items-center gap-2 rounded-md px-3 py-1.5 bg-emerald-500 text-slate-900 hover:bg-emerald-400 font-semibold transition-colors text-[11px] leading-tight"
            >
              Descubre nuestra solución ALQUID Net Zero
              <span className="inline-flex items-center justify-center rounded-md bg-white px-1.5 py-1 shadow-sm ring-1 ring-slate-200/90">
                <img
                  src={assetUrl("/logos/alquid-net-zero-a.png")}
                  alt="Alquid"
                  className="h-3.5 w-auto object-contain"
                  decoding="async"
                />
              </span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden />
            </a>
          ) : null}
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight mb-2">{k.displayTitle}</h1>
        <p className="text-sm text-slate-500 mb-3">
          <span className="text-slate-400 font-medium">
            {excelFicha?.keyword?.trim() ? excelFicha.keyword.trim() : k.lens}
          </span>
        </p>
        <p className="text-slate-400 leading-relaxed max-w-3xl">{k.brief}</p>
      </header>

      <Tabs key={k.slug} defaultValue={defaultCredTab} className="w-full">
        <TabsList variant="line" className="mb-6 w-full flex-wrap justify-start gap-1 bg-transparent p-0 h-auto">
          {hasPreview ? (
            <TabsTrigger value="preview" className="data-active:text-amber-500">
              Preview
            </TabsTrigger>
          ) : null}
          <TabsTrigger value="desafio" className="data-active:text-amber-500">
            Desafío
          </TabsTrigger>
          <TabsTrigger value="enfoque" className="data-active:text-amber-500">
            Enfoque
          </TabsTrigger>
          <TabsTrigger value="entregables" className="data-active:text-amber-500">
            Entregables
          </TabsTrigger>
        </TabsList>
        {hasPreview ? (
          <TabsContent value="preview" className="rounded-xl border border-slate-700 bg-slate-800/40 p-6 sm:p-8 space-y-10">
            <div>
              <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-500 mb-4 flex items-center gap-2">
                <Images className="h-4 w-4 text-amber-500" aria-hidden />
                Preview
              </h2>
              <CredentialVisualPreview domain={k.domain} lens={k.lens} slug={k.slug} project={k.project} />
            </div>
          </TabsContent>
        ) : null}
        <TabsContent value="desafio" className="rounded-xl border border-slate-700 bg-slate-800/40 p-6 sm:p-8">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-500 mb-4 flex items-center gap-2">
            <Target className="h-4 w-4 text-amber-500" aria-hidden />
            Desafío
          </h2>
          {fichaBody?.challenge?.trim() ? (
            <p className="text-slate-200 leading-relaxed whitespace-pre-line">{fichaBody.challenge.trim()}</p>
          ) : (
            <p className="text-slate-500 text-sm">No hay texto de desafío asociado a esta referencia en la fuente.</p>
          )}
        </TabsContent>
        <TabsContent value="enfoque" className="rounded-xl border border-slate-700 bg-slate-800/40 p-6 sm:p-8">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-500 mb-4 flex items-center gap-2">
            <Lightbulb className="h-4 w-4 text-amber-500" aria-hidden />
            Enfoque
          </h2>
          {fichaBody?.approach?.trim() ? (
            <ul className="space-y-4">
              {parseDashBullets(fichaBody.approach.trim()).map((item, i) => (
                <li key={i} className="flex gap-3 text-slate-200 leading-relaxed">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-500" />
                  <span className="whitespace-pre-line">{item}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-slate-500 text-sm">No hay viñetas de enfoque en la fuente para esta referencia.</p>
          )}
        </TabsContent>
        <TabsContent value="entregables" className="rounded-xl border border-slate-700 bg-slate-800/40 p-6 sm:p-8">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-500 mb-4 flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 text-amber-500" aria-hidden />
            Entregables
          </h2>
          {fichaBody?.deliverables?.trim() ? (
            <ul className="space-y-4">
              {parseDashBullets(fichaBody.deliverables.trim()).map((item, i) => (
                <li key={i} className="flex gap-3 text-slate-200 leading-relaxed">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-500" />
                  <span className="whitespace-pre-line">{item}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-slate-500 text-sm">No hay entregables listados en la fuente para esta referencia.</p>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}
