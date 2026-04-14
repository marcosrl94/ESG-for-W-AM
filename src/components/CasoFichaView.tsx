import { useCallback, useLayoutEffect, useState } from "react";
import { ArrowLeft, CheckCircle2, Copy, Lightbulb, Link2, Target, BarChart, Images } from "lucide-react";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import type { CaseStudy } from "../data/featuredCaseStudies";
import type { EnrichedCredential } from "../lib/credentialMeta";
import { credentialFichaHref, featuredFichaHref, setCasosHash } from "../lib/casosHash";
import { getCredentialFichaBody } from "../data/credentialFichaContent";
import { sanitizeCredentialCopyForPublicDisplay } from "../lib/credentialPublicSanitize";
import { FeaturedShowcasePreview } from "./FeaturedShowcasePreview";
import { CredentialVisualPreview } from "./FichaVisualPreview";
import { FeaturedCaseDeliverableGallery } from "./DeliverableInfographics";

type CasoFichaViewProps =
  | { variant: "featured"; caseStudy: CaseStudy }
  | { variant: "credential"; credential: EnrichedCredential };

export function CasoFichaView(props: CasoFichaViewProps) {
  const [copied, setCopied] = useState(false);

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
    setCasosHash({ kind: "none" });
    requestAnimationFrame(() => {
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
            <Badge variant="outline" className="border-slate-600 text-slate-300">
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
  const fichaRaw = getCredentialFichaBody(k.slug);
  const fichaBody = fichaRaw
    ? {
        challenge: sanitizeCredentialCopyForPublicDisplay(fichaRaw.challenge),
        approach: fichaRaw.approach.map((t) => sanitizeCredentialCopyForPublicDisplay(t)),
        deliverables: fichaRaw.deliverables.map((t) => sanitizeCredentialCopyForPublicDisplay(t)),
      }
    : undefined;
  const hasDesafio = Boolean(fichaBody?.challenge?.trim());
  const hasEnfoque = (fichaBody?.approach?.length ?? 0) > 0;
  const hasEntregables = (fichaBody?.deliverables?.length ?? 0) > 0;
  const defaultCredTab =
    hasDesafio ? "desafio" : hasEnfoque ? "enfoque" : hasEntregables ? "entregables" : "preview";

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
          Volver al catálogo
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
        <div className="flex flex-wrap items-center gap-2 mb-4">
          <Badge className="bg-slate-800 text-amber-500/95 border border-slate-600 font-medium">{k.domain}</Badge>
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight mb-2">{k.displayTitle}</h1>
        <p className="text-sm text-slate-500 mb-3">
          <span className="text-slate-400 font-medium">{k.lens}</span>
          <span className="text-slate-600 mx-2" aria-hidden>
            ·
          </span>
          <span className="text-slate-500">{k.displayFull}</span>
        </p>
        <p className="text-slate-400 leading-relaxed max-w-3xl">{k.brief}</p>
      </header>

      <Tabs key={k.slug} defaultValue={defaultCredTab} className="w-full">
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
          <TabsTrigger value="entregables" className="data-active:text-amber-500">
            Entregables
          </TabsTrigger>
        </TabsList>
        <TabsContent value="preview" className="rounded-xl border border-slate-700 bg-slate-800/40 p-6 sm:p-8">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-500 mb-2 flex items-center gap-2">
            <Images className="h-4 w-4 text-amber-500" aria-hidden />
            Vista previa
          </h2>
          <CredentialVisualPreview domain={k.domain} lens={k.lens} slug={k.slug} />
        </TabsContent>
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
          {fichaBody && fichaBody.approach.length > 0 ? (
            <ul className="space-y-4">
              {fichaBody.approach.map((item, i) => (
                <li key={i} className="flex gap-3 text-slate-200 leading-relaxed">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-500" />
                  {item}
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
          {fichaBody && fichaBody.deliverables.length > 0 ? (
            <ul className="space-y-3">
              {fichaBody.deliverables.map((item, i) => (
                <li
                  key={i}
                  className="flex gap-3 rounded-lg border border-slate-700 bg-slate-900/50 p-4 text-slate-100 leading-relaxed"
                >
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-amber-500" aria-hidden />
                  {item}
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
