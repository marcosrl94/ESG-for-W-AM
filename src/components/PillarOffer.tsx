import { useState } from "react";
import { Briefcase } from "lucide-react";
import {
  CASOS_PILLAR_COPY,
  CASOS_PILLAR_TABS,
  type CasosDomainKey,
  type CasosPillarCapabilityVisual,
} from "../data/casosDomainPillars";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "./ui/accordion";
import { DistributionPlatformConnectGraphic } from "./infographics/DistributionPlatformConnectGraphic";
import { cn } from "@/lib/utils";

function CapabilityVisual({ kind }: { kind: CasosPillarCapabilityVisual }) {
  switch (kind) {
    case "distributionPlatformConnect":
      return <DistributionPlatformConnectGraphic />;
    default:
      return null;
  }
}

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
            className={
              selected
                ? "flex flex-col sm:flex-row items-center justify-center gap-2 rounded-xl border border-white/35 bg-slate-800/95 px-3 py-3 text-center min-h-[3.25rem] text-white shadow-[inset_0_1px_0_0_rgba(255,255,255,0.08)] ring-1 ring-white/10 transition-all outline-none focus-visible:ring-2 focus-visible:ring-amber-500/50"
                : "flex flex-col sm:flex-row items-center justify-center gap-2 rounded-xl border border-slate-700/90 bg-slate-900/50 px-3 py-3 text-center min-h-[3.25rem] text-slate-400 hover:border-slate-600 hover:text-slate-200 transition-all outline-none focus-visible:ring-2 focus-visible:ring-amber-500/50"
            }
          >
            <Icon
              className={cn("h-4 w-4 shrink-0", selected ? "text-amber-400" : "text-slate-500")}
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
  return (
    <>
      <div className="mb-8">
        <h3 className="text-2xl md:text-3xl font-bold text-white tracking-tight">{pillarCopy.headline}</h3>
        <p className="mt-3 text-sm md:text-base text-slate-400 max-w-3xl leading-relaxed">{pillarCopy.lead}</p>
      </div>

      {pillarCopy.useCases.length > 0 ? (
        <div className="rounded-xl border border-slate-700/80 bg-slate-900/55 p-4 sm:p-5 mb-8">
          <div className="flex items-center gap-2 mb-3">
            <Briefcase className="h-4 w-4 text-amber-500 shrink-0" aria-hidden />
            <span className="text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-amber-500/90">
              Casos de uso
            </span>
          </div>
          <ul className="space-y-2.5 text-sm text-slate-200 leading-relaxed list-disc pl-5 marker:text-amber-500/70">
            {pillarCopy.useCases.map((u) => (
              <li key={u}>{u}</li>
            ))}
          </ul>
        </div>
      ) : null}

      <div className="mb-0">
        <h4 className="text-base font-semibold text-white mb-4">Capacidades en profundidad</h4>
        <Accordion
          key={activeDomain}
          defaultValue={["cap-0"]}
          className="rounded-xl border border-slate-700/80 bg-slate-900/35 overflow-hidden"
        >
          {pillarCopy.capabilities.map((cap, i) => (
            <AccordionItem
              key={cap.title}
              value={`cap-${i}`}
              className="border-0 border-b border-slate-700/70 last:border-b-0 px-1 sm:px-2"
            >
              <AccordionTrigger className="px-3 sm:px-4 py-3 text-sm text-slate-200 hover:no-underline hover:bg-slate-800/40">
                {cap.title}
              </AccordionTrigger>
              <AccordionContent className="px-3 sm:px-4 pb-3 text-slate-400 leading-relaxed">
                <p>{cap.body}</p>
                {cap.visual ? <CapabilityVisual kind={cap.visual} /> : null}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </>
  );
}

const CARD_CLASS =
  "rounded-3xl border border-slate-700/90 bg-gradient-to-b from-slate-900/75 via-slate-950/85 to-slate-950 p-5 sm:p-7 md:p-9 shadow-xl shadow-black/25 ring-1 ring-white/[0.05]";

/** Bloque completo (pestañas + copy + casos de uso + acordeón) para la pestaña Nuestros servicios. */
export function ServiciosPillarOfferCard() {
  const [activeDomain, setActiveDomain] = useState<CasosDomainKey>("Todos");
  return (
    <div className={CARD_CLASS}>
      <PillarDomainTabs
        value={activeDomain}
        onChange={setActiveDomain}
        ariaLabel="Pilares de servicio y capacidades"
        className="mb-8"
      />
      <PillarOfferBody activeDomain={activeDomain} />
    </div>
  );
}
