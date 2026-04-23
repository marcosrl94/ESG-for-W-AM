import { useEffect, useState } from "react";
import { Briefcase } from "lucide-react";
import {
  CASOS_PILLAR_COPY,
  CASOS_PILLAR_TABS,
  type CasosDomainKey,
  type CasosPillarCapabilityVisual,
} from "../data/casosDomainPillars";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "./ui/accordion";
import { DistributionPlatformConnectGraphic } from "./infographics/DistributionPlatformConnectGraphic";
import { DeepCapabilitiesGraphic } from "./infographics/DeepCapabilitiesGraphic";
import { cn } from "@/lib/utils";
import { getDomainTabClasses, getDomainTabIconClass } from "../lib/domainColors";
import { credentialFichaHrefFromPillar } from "../lib/casosHash";

function CapabilityVisual({ kind }: { kind: CasosPillarCapabilityVisual }) {
  switch (kind) {
    case "distributionPlatformConnect":
      return <DistributionPlatformConnectGraphic />;
    default:
      return null;
  }
}

const OBJETIVOS_IS_CRED_SLUG = "marcaje-objetivos-inversion-sostenible";
const ANALISIS_DATOS_IS_CRED_SLUG = "frameworks-inversion-guia-sostenible";
const POLITICAS_MARCO_IS_CRED_SLUG = "frameworks-politicas-de-exclusion-y-producto-sostenible";
const HELENA_CRED_SLUG = "marcaje-helena-vdc-sostenibilidad-dentro-de-la-plataforma";
const GDO_ASSET_REPOSITORY_CRED_SLUG = "esg-data-gdo-asset-repository";
const INFORMACIONAL_CRED_SLUG = "marcaje-integracion-informacional";
const MOTOR_EMISIONES_CRED_SLUG = "net-zero-motor-de-emisiones";
const ALQUID_NET_ZERO_CRED_SLUG = "net-zero-alquid-net-zero";
const CRIS_CRED_SLUG = "climate-risk-management-sistema-integrado-riesgos-climaticos-cris";

type PillarDomainTabsProps = {
  value: CasosDomainKey;
  onChange: (domain: CasosDomainKey) => void;
  ariaLabel?: string;
  className?: string;
  /**
   * `tabs`: pestañas (role=tablist). `filters`: misma UI enlazada al mismo estado, como grupo de opción única
   * (role=radiogroup) para una segunda instancia en la página sin duplicar tablist.
   */
  variant?: "tabs" | "filters";
};

export function PillarDomainTabs({
  value,
  onChange,
  ariaLabel,
  className,
  variant = "tabs",
}: PillarDomainTabsProps) {
  const isFilters = variant === "filters";

  return (
    <div
      className={cn("grid grid-cols-2 gap-2 lg:grid-cols-4 lg:gap-3", className)}
      role={isFilters ? "radiogroup" : "tablist"}
      aria-label={ariaLabel ?? "Ámbito"}
    >
      {CASOS_PILLAR_TABS.map(({ domain, shortLabel, Icon }) => {
        const selected = value === domain;
        const tabLabel = domain === "Todos" ? shortLabel : domain;
        return (
          <button
            key={domain}
            type="button"
            role={isFilters ? "radio" : "tab"}
            aria-selected={!isFilters ? selected : undefined}
            aria-checked={isFilters ? selected : undefined}
            onClick={() => onChange(domain)}
            className={cn(
              "flex flex-col sm:flex-row items-center justify-center gap-2 rounded-xl border px-3 py-3 text-center min-h-[3.25rem] transition-all outline-none focus-visible:ring-2 focus-visible:ring-amber-500/50",
              getDomainTabClasses(domain, selected)
            )}
          >
            <Icon
              className={cn("h-4 w-4 shrink-0", getDomainTabIconClass(domain, selected))}
              aria-hidden
            />
            <span className="text-xs sm:text-sm font-medium leading-tight">
              <span className="lg:hidden">{shortLabel}</span>
              <span className="hidden lg:inline">{tabLabel}</span>
            </span>
          </button>
        );
      })}
    </div>
  );
}

function PillarOfferBody({ activeDomain }: { activeDomain: CasosDomainKey }) {
  const pillarCopy = CASOS_PILLAR_COPY[activeDomain];
  const [openCaps, setOpenCaps] = useState<Record<string, boolean>>({});

  useEffect(() => {
    setOpenCaps({});
  }, [activeDomain]);

  const toggleCap = (title: string) => {
    setOpenCaps((prev) => ({ ...prev, [title]: !prev[title] }));
  };
  return (
    <>
      <div className="mb-8">
        <h3 className="text-2xl md:text-3xl font-bold text-white tracking-tight">{pillarCopy.headline}</h3>
        <p className="mt-3 text-sm md:text-base text-slate-400 max-w-3xl leading-relaxed">{pillarCopy.lead}</p>
      </div>

      <div className="mb-0">
        <h4 className="text-base font-semibold text-white mb-4">Capacidades en profundidad</h4>
        {activeDomain === "Modelo y producto" || activeDomain === "Datos y regulación" || activeDomain === "Cartera y clima" ? (
          <DeepCapabilitiesGraphic domain={activeDomain} capabilities={pillarCopy.capabilities} />
        ) : (
          <div className="grid gap-3 sm:gap-4 md:grid-cols-2">
            {pillarCopy.capabilities.map((cap) => (
              <div
                key={cap.title}
                className="rounded-2xl border border-slate-700/80 bg-slate-900/35 px-4 py-5 text-left ring-1 ring-white/5"
              >
                <div className="text-sm font-semibold text-slate-100">{cap.title}</div>
                <p className="mt-3 text-sm text-slate-400 leading-relaxed">{cap.body}</p>
                {cap.visual ? (
                  <div className="mt-5">
                    <CapabilityVisual kind={cap.visual} />
                  </div>
                ) : null}
              </div>
            ))}
          </div>
        )}
      </div>

      {pillarCopy.useCases.length > 0 ? (
        <div className="rounded-xl border border-slate-700/80 bg-slate-900/55 p-4 sm:p-5 mt-8">
          <div className="flex items-center gap-2 mb-3">
            <Briefcase className="h-4 w-4 text-amber-500 shrink-0" aria-hidden />
            <span className="text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-amber-500/90">
              Casos de uso
            </span>
          </div>
          <ul className="space-y-2.5 text-sm text-slate-200 leading-relaxed list-disc pl-5 marker:text-amber-500/70">
            {pillarCopy.useCases.map((u, idx) => {
              const showLinkedInitiative1 = activeDomain === "Modelo y producto" && idx === 0;
              const showLinkedInitiative2 = activeDomain === "Modelo y producto" && idx === 1;
              const showLinkedInitiative3 = activeDomain === "Modelo y producto" && idx === 2;
              const showDatosReg1 = activeDomain === "Datos y regulación" && idx === 0;
              const showDatosRegNew = activeDomain === "Datos y regulación" && idx === 1;
              const showDatosReg2 = activeDomain === "Datos y regulación" && idx === 2;
              const showDatosReg3 = activeDomain === "Datos y regulación" && idx === 3;
              const showCarteraClima1 = activeDomain === "Cartera y clima" && idx === 0;
              const showCarteraClima2 = activeDomain === "Cartera y clima" && idx === 1;
              const showCarteraClima3 = activeDomain === "Cartera y clima" && idx === 2;
              return (
                <li key={u}>
                  <div>{u}</div>
                  {showLinkedInitiative1 ? (
                    <a
                      href={credentialFichaHrefFromPillar(OBJETIVOS_IS_CRED_SLUG, "Modelo y producto")}
                      className="mt-1 inline-flex items-center text-xs font-semibold text-amber-400 hover:text-amber-300 underline underline-offset-4"
                    >
                      Ver iniciativa vinculada
                    </a>
                  ) : showLinkedInitiative2 ? (
                    <a
                      href={credentialFichaHrefFromPillar(ANALISIS_DATOS_IS_CRED_SLUG, "Modelo y producto")}
                      className="mt-1 inline-flex items-center text-xs font-semibold text-amber-400 hover:text-amber-300 underline underline-offset-4"
                    >
                      Ver iniciativa vinculada
                    </a>
                  ) : showLinkedInitiative3 ? (
                    <a
                      href={credentialFichaHrefFromPillar(POLITICAS_MARCO_IS_CRED_SLUG, "Modelo y producto")}
                      className="mt-1 inline-flex items-center text-xs font-semibold text-amber-400 hover:text-amber-300 underline underline-offset-4"
                    >
                      Ver iniciativa vinculada
                    </a>
                  ) : showDatosReg1 ? (
                    <a
                      href={credentialFichaHrefFromPillar(HELENA_CRED_SLUG, "Datos y regulación")}
                      className="mt-1 inline-flex items-center text-xs font-semibold text-amber-400 hover:text-amber-300 underline underline-offset-4"
                    >
                      Ver iniciativa vinculada
                    </a>
                  ) : showDatosRegNew ? (
                    <a
                      href={credentialFichaHrefFromPillar(INFORMACIONAL_CRED_SLUG, "Datos y regulación")}
                      className="mt-1 inline-flex items-center text-xs font-semibold text-amber-400 hover:text-amber-300 underline underline-offset-4"
                    >
                      Ver iniciativa vinculada
                    </a>
                  ) : showDatosReg2 ? (
                    <a
                      href={credentialFichaHrefFromPillar(GDO_ASSET_REPOSITORY_CRED_SLUG, "Datos y regulación")}
                      className="mt-1 inline-flex items-center text-xs font-semibold text-amber-400 hover:text-amber-300 underline underline-offset-4"
                    >
                      Ver iniciativa vinculada
                    </a>
                  ) : showDatosReg3 ? (
                    <a
                      href={credentialFichaHrefFromPillar(INFORMACIONAL_CRED_SLUG, "Datos y regulación")}
                      className="mt-1 inline-flex items-center text-xs font-semibold text-amber-400 hover:text-amber-300 underline underline-offset-4"
                    >
                      Ver iniciativa vinculada
                    </a>
                  ) : showCarteraClima1 ? (
                    <a
                      href={credentialFichaHrefFromPillar(MOTOR_EMISIONES_CRED_SLUG, "Cartera y clima")}
                      className="mt-1 inline-flex items-center text-xs font-semibold text-amber-400 hover:text-amber-300 underline underline-offset-4"
                    >
                      Ver iniciativa vinculada
                    </a>
                  ) : showCarteraClima2 ? (
                    <a
                      href={credentialFichaHrefFromPillar(ALQUID_NET_ZERO_CRED_SLUG, "Cartera y clima")}
                      className="mt-1 inline-flex items-center text-xs font-semibold text-amber-400 hover:text-amber-300 underline underline-offset-4"
                    >
                      Ver iniciativa vinculada
                    </a>
                  ) : showCarteraClima3 ? (
                    <a
                      href={credentialFichaHrefFromPillar(CRIS_CRED_SLUG, "Cartera y clima")}
                      className="mt-1 inline-flex items-center text-xs font-semibold text-amber-400 hover:text-amber-300 underline underline-offset-4"
                    >
                      Ver iniciativa vinculada
                    </a>
                  ) : null}
                </li>
              );
            })}
          </ul>
        </div>
      ) : null}
    </>
  );
}

const CARD_CLASS =
  "rounded-3xl border border-slate-700/90 bg-gradient-to-b from-slate-900/75 via-slate-950/85 to-slate-950 p-5 sm:p-7 md:p-9 shadow-xl shadow-black/25 ring-1 ring-white/[0.05]";

/** Bloque completo (pestañas + copy + casos de uso + acordeón) para la pestaña Nuestros servicios. */
export function ServiciosPillarOfferCard() {
  const [activeDomain, setActiveDomain] = useState<CasosDomainKey>(() => {
    if (typeof window === "undefined") return "Todos";
    const raw = window.location.hash.replace(/^#/, "");
    if (!raw.startsWith("pilar/")) return "Todos";
    const v = decodeURIComponent(raw.slice("pilar/".length));
    return CASOS_PILLAR_TABS.some((t) => t.domain === v) ? (v as CasosDomainKey) : "Todos";
  });

  useEffect(() => {
    const onHash = () => {
      const raw = window.location.hash.replace(/^#/, "");
      if (!raw.startsWith("pilar/")) return;
      const v = decodeURIComponent(raw.slice("pilar/".length));
      if (CASOS_PILLAR_TABS.some((t) => t.domain === v)) setActiveDomain(v as CasosDomainKey);
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  const onDomainChange = (domain: CasosDomainKey) => {
    setActiveDomain(domain);
    if (typeof window === "undefined") return;
    window.location.hash = `pilar/${encodeURIComponent(domain)}`;
  };
  return (
    <div className={CARD_CLASS}>
      <PillarDomainTabs
        value={activeDomain}
        onChange={onDomainChange}
        ariaLabel="Pilares de servicio y capacidades"
        className="mb-8"
      />
      <PillarOfferBody activeDomain={activeDomain} />
    </div>
  );
}
