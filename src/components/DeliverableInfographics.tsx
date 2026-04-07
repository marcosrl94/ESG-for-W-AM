import { useId, type ReactNode } from "react";
import type { DomainAmbito } from "../lib/credentialMeta";

export function hashSeed(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  return Math.abs(h);
}

function Chrome({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="rounded-lg border border-slate-600/80 bg-slate-950/50 overflow-hidden shadow-inner">
      <div className="flex items-center gap-1.5 border-b border-slate-700/80 bg-slate-800/90 px-2 py-1.5">
        <span className="h-1.5 w-1.5 rounded-full bg-red-500/60" aria-hidden />
        <span className="h-1.5 w-1.5 rounded-full bg-amber-400/60" aria-hidden />
        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500/60" aria-hidden />
        <span className="ml-2 truncate text-[9px] font-mono text-slate-500">{title}</span>
      </div>
      <div className="p-2.5 sm:p-3">{children}</div>
    </div>
  );
}

/* ——— Infografías por tipo de entregable ——— */

function TaggingDecisionTree({ seed }: { seed: number }) {
  const ok = seed % 2 === 0;
  return (
    <Chrome title="entregable · árbol de marcaje">
      <svg viewBox="0 0 200 120" className="w-full h-auto text-slate-400" aria-hidden>
        <rect x="72" y="4" width="56" height="18" rx="4" className="fill-amber-500/20 stroke-amber-500/50" strokeWidth="1" />
        <text x="100" y="16" textAnchor="middle" className="fill-slate-300 text-[8px] font-sans">Operación</text>
        <path d="M100 22 v8" className="stroke-slate-600" strokeWidth="1" fill="none" />
        <path d="M100 30 H60 M100 30 H140" className="stroke-slate-600" strokeWidth="1" fill="none" />
        <path d="M60 30 v6 M140 30 v6" className="stroke-slate-600" strokeWidth="1" fill="none" />
        <rect x="28" y="38" width="64" height="22" rx="4" className="fill-slate-800 stroke-slate-600" strokeWidth="0.8" />
        <text x="60" y="52" textAnchor="middle" className="fill-slate-400 text-[7px] font-sans">Criterios UE</text>
        <rect x="108" y="38" width="64" height="22" rx="4" className="fill-slate-800 stroke-slate-600" strokeWidth="0.8" />
        <text x="140" y="52" textAnchor="middle" className="fill-slate-400 text-[7px] font-sans">UoP / KPI</text>
        <path d="M60 60 v8 M140 60 v8 M100 60 v8" className="stroke-slate-600" strokeWidth="1" fill="none" />
        <path d="M60 68 H100 M140 68 H100" className="stroke-slate-600" strokeWidth="1" fill="none" />
        <rect x="72" y="72" width="56" height="20" rx="4" className={ok ? "fill-emerald-500/15 stroke-emerald-500/45" : "fill-amber-500/15 stroke-amber-500/45"} strokeWidth="1" />
        <text x="100" y="85" textAnchor="middle" className="fill-slate-300 text-[7px] font-sans">{ok ? "Verde / Social" : "Revisión"}</text>
        <rect x="62" y="98" width="76" height="16" rx="3" className="fill-slate-800/80 stroke-slate-600" strokeWidth="0.6" />
        <text x="100" y="109" textAnchor="middle" className="fill-slate-500 text-[6px] font-sans">Registro SFCS / evidencias</text>
      </svg>
    </Chrome>
  );
}

function KpiLinkedPanel({ seed }: { seed: number }) {
  const tiers = seed % 3;
  const vals = tiers === 0 ? [72, 88, 64] : tiers === 1 ? [55, 92, 78] : [80, 70, 95];
  return (
    <Chrome title="entregable · panel KPI-linked">
      <div className="space-y-2">
        <div className="flex justify-between text-[8px] text-slate-500 uppercase tracking-wide">
          <span>Umbral</span>
          <span>Spread / pricing</span>
        </div>
        {["SBTi aligned", "Intensidad tCO₂e", "Inclusión social"].map((label, i) => (
          <div key={label} className="flex items-center gap-2">
            <span className="w-24 shrink-0 text-[8px] text-slate-400 truncate">{label}</span>
            <div className="h-2 flex-1 rounded-full bg-slate-800 overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-amber-600/60 to-amber-400/40"
                style={{ width: `${vals[i]}%` }}
              />
            </div>
            <span className="text-[8px] tabular-nums text-amber-500/90 w-8">{vals[i]}%</span>
          </div>
        ))}
        <div className="mt-2 rounded border border-dashed border-slate-600 p-2 text-[8px] text-slate-500">
          Anexo: fórmula de ajuste y calendario de certificación
        </div>
      </div>
    </Chrome>
  );
}

function FrameworkLayersDoc({ seed }: { seed: number }) {
  const pages = 4 + (seed % 3);
  return (
    <Chrome title="entregable · marco y manual">
      <div className="flex gap-2 items-stretch">
        <div className="flex flex-col gap-1 w-14 shrink-0">
          {Array.from({ length: pages }).map((_, i) => (
            <div
              key={i}
              className="h-5 rounded-sm bg-slate-700/50 border border-slate-600/60"
              style={{ opacity: 1 - i * 0.12 }}
            />
          ))}
        </div>
        <div className="flex-1 space-y-1.5">
          <div className="h-2 w-[90%] rounded bg-slate-600/50" />
          <div className="h-2 w-full rounded bg-slate-700/40" />
          <div className="h-2 w-[75%] rounded bg-slate-700/40" />
          <div className="grid grid-cols-2 gap-1 mt-2">
            <div className="rounded border border-amber-500/25 bg-amber-500/5 p-1.5 text-[7px] text-amber-200/80">DNSH · MSS</div>
            <div className="rounded border border-slate-600 p-1.5 text-[7px] text-slate-400">Peers &amp; taxo</div>
          </div>
          <p className="text-[8px] text-slate-500 pt-1">v{1 + (seed % 2)}.{seed % 9} · aprobación comité</p>
        </div>
      </div>
    </Chrome>
  );
}

function TaxonomyAlignmentGrid({ seed }: { seed: number }) {
  const cells = ["CCM", "CCA", "WTR", "CE", "BIO", "POLL"];
  const pick = (i: number) => (seed + i) % 3 === 0 ? "bg-emerald-500/25 border-emerald-500/35" : (seed + i) % 3 === 1 ? "bg-amber-500/15 border-amber-500/30" : "bg-slate-800 border-slate-600/50";
  return (
    <Chrome title="entregable · matriz taxonomía">
      <div className="grid grid-cols-3 gap-1">
        {cells.map((c, i) => (
          <div key={c} className={`rounded-md border px-1 py-2 text-center text-[8px] font-medium text-slate-300 ${pick(i)}`}>
            {c}
          </div>
        ))}
      </div>
      <p className="mt-2 text-[8px] text-slate-500">Leyenda: alineado · transición · no aplicable</p>
    </Chrome>
  );
}

function SpoMilestones({ seed }: { seed: number }) {
  const steps = ["Kick-off", "Due diligence", "SPO draft", "Emisión"];
  const active = seed % 4;
  return (
    <Chrome title="entregable · calendario SPO / emisión">
      <div className="relative pl-3 border-l border-slate-600 space-y-3">
        {steps.map((s, i) => (
          <div key={s} className="relative">
            <span className={`absolute -left-[17px] top-1 h-2.5 w-2.5 rounded-full border-2 ${i <= active ? "border-amber-500 bg-amber-500/40" : "border-slate-600 bg-slate-800"}`} />
            <p className="text-[9px] font-medium text-slate-300">{s}</p>
            <p className="text-[7px] text-slate-500">Hito {i + 1} · evidencias en dataroom</p>
          </div>
        ))}
      </div>
    </Chrome>
  );
}

function ReportingDoubleMateriality({ seed }: { seed: number }) {
  return (
    <Chrome title="entregable · doble materialidad">
      <div className="grid grid-cols-2 gap-2">
        <div className="rounded-lg border border-slate-600 bg-slate-800/40 p-2">
          <p className="text-[8px] text-slate-500 mb-2 uppercase">Impacto</p>
          <div className="space-y-1">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-1.5 rounded bg-slate-600/60" style={{ width: `${40 + ((seed * i) % 50)}%` }} />
            ))}
          </div>
        </div>
        <div className="rounded-lg border border-slate-600 bg-slate-800/40 p-2">
          <p className="text-[8px] text-slate-500 mb-2 uppercase">Riesgo / financiero</p>
          <div className="space-y-1">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-1.5 rounded bg-amber-600/30" style={{ width: `${35 + ((seed * i * 7) % 55)}%` }} />
            ))}
          </div>
        </div>
      </div>
      <div className="mt-2 flex flex-wrap gap-1">
        {["IROs", "Stakeholders", "DMA"].map((t) => (
          <span key={t} className="rounded-full border border-slate-600 px-2 py-0.5 text-[7px] text-slate-400">{t}</span>
        ))}
      </div>
    </Chrome>
  );
}

function EbaStressTemplates({ seed }: { seed: number }) {
  const rows = seed % 2 === 0 ? ["COREP link", "PD climate", "LGD adj.", "FLAGS"] : ["REA ficheros", "Validación", "NGFS set", "QA sign-off"];
  return (
    <Chrome title="entregable · plantillas supervisión (EBA/ECB)">
      <div className="space-y-1">
        {rows.map((r, i) => (
          <div key={r} className="flex items-center gap-2 rounded border border-slate-700/80 bg-slate-800/30 px-2 py-1">
            <span className="text-[8px] text-amber-500/80 font-mono">T{i + 1}</span>
            <span className="text-[8px] text-slate-300 flex-1 truncate">{r}</span>
            <span className="text-[7px] text-emerald-400/80">✓</span>
          </div>
        ))}
      </div>
    </Chrome>
  );
}

function DisclosureOutline({ seed }: { seed: number }) {
  const ch = ["Estrategia", "ESRS 2", "Ambiental", "Social", "Anexos"];
  return (
    <Chrome title="entregable · índice informe / EINF">
      <ol className="space-y-1.5 list-decimal list-inside text-[8px] text-slate-400">
        {ch.map((c, i) => (
          <li key={c} className={i === (seed % ch.length) ? "text-amber-400/90 font-medium" : ""}>
            {c}
            {i === 2 && <span className="text-slate-600"> · tablas ESRS</span>}
          </li>
        ))}
      </ol>
    </Chrome>
  );
}

function HdcWaterfall({ seed }: { seed: number }) {
  const bars = [42, 68, 55, 78, 48, 62].map((b, i) => b + ((seed + i * 13) % 18) - 9);
  return (
    <Chrome title="entregable · inventario HdC / waterfall">
      <div className="space-y-2">
        <div className="flex h-24 items-end gap-1">
          {bars.map((h, i) => (
            <div
              key={i}
              className="flex-1 min-w-0 rounded-t border border-emerald-500/25 bg-gradient-to-t from-emerald-800/40 to-emerald-500/25"
              style={{ height: `${h}%` }}
            />
          ))}
        </div>
        <p className="text-center text-[8px] text-slate-500">
          {(seed % 12) + 2018}–{(seed % 5) + 2023} · tCO₂e agregados
        </p>
      </div>
    </Chrome>
  );
}

function NgfsScenarioFan({ seed }: { seed: number }) {
  const paths = [
    "M0 70 Q50 20 100 40 T200 25",
    "M0 72 Q60 45 120 50 T200 55",
    "M0 68 Q40 50 80 58 T200 62",
  ];
  const active = seed % 3;
  return (
    <Chrome title="entregable · escenarios NGFS">
      <svg viewBox="0 0 200 80" className="w-full h-auto" aria-hidden>
        {paths.map((d, i) => (
          <path
            key={i}
            d={d}
            fill="none"
            strokeWidth="1.5"
            className={i === active ? "stroke-emerald-400/70" : "stroke-slate-600/50"}
          />
        ))}
        <text x="8" y="14" className="fill-slate-500 text-[7px] font-sans">Ordenado · Desordenado · Caótico</text>
      </svg>
    </Chrome>
  );
}

function DnsHChecklist({ seed }: { seed: number }) {
  const items = ["Obj. clima", "Agua", "Economía circular", "Polución"];
  return (
    <Chrome title="entregable · checklist DNSH (CRR3)">
      <ul className="space-y-2">
        {items.map((it, i) => (
          <li key={it} className="flex items-center gap-2 text-[8px] text-slate-300">
            <span className={`flex h-4 w-4 items-center justify-center rounded border text-[8px] ${(seed + i) % 4 !== 0 ? "border-emerald-500/50 bg-emerald-500/15 text-emerald-400" : "border-slate-600"}`}>
              {(seed + i) % 4 !== 0 ? "✓" : ""}
            </span>
            {it}
          </li>
        ))}
      </ul>
    </Chrome>
  );
}

function RiskHeatmap22({ seed }: { seed: number }) {
  const g = 4;
  return (
    <Chrome title="entregable · mapa calor riesgo climático">
      <div className="grid grid-cols-4 gap-0.5">
        {Array.from({ length: g * g }).map((_, i) => {
          const intensity = ((seed + i * 7) % 5) / 5;
          return (
            <div
              key={i}
              className="aspect-square rounded-sm"
              style={{ backgroundColor: `rgb(14 165 233 / ${0.15 + intensity * 0.55})` }}
            />
          );
        })}
      </div>
      <div className="mt-1 flex justify-between text-[7px] text-slate-500">
        <span>Baja exposición</span>
        <span>Alta</span>
      </div>
    </Chrome>
  );
}

function DataLineage({ seed }: { seed: number }) {
  const mid = useId().replace(/:/g, "");
  return (
    <Chrome title="entregable · linaje de datos ESG">
      <svg viewBox="0 0 200 70" className="w-full h-auto text-slate-500" aria-hidden>
        <defs>
          <marker id={`dl-${mid}`} markerWidth="5" markerHeight="5" refX="3" refY="2.5" orient="auto">
            <path d="M0 0 L5 2.5 L0 5 Z" className="fill-amber-500/55" />
          </marker>
        </defs>
        <rect x="4" y="24" width="44" height="22" rx="4" className="fill-slate-800 stroke-slate-600" strokeWidth="0.8" />
        <text x="26" y="38" textAnchor="middle" className="fill-slate-400 text-[7px] font-sans">Fuente</text>
        <path d="M48 35 H68" className="stroke-amber-500/50" strokeWidth="1" markerEnd={`url(#dl-${mid})`} />
        <rect x="68" y="24" width="52" height="22" rx="4" className="fill-slate-800 stroke-amber-500/30" strokeWidth="0.8" />
        <text x="94" y="38" textAnchor="middle" className="fill-slate-400 text-[7px] font-sans">Transform</text>
        <path d="M120 35 H138" className="stroke-amber-500/50" strokeWidth="1" markerEnd={`url(#dl-${mid})`} />
        <rect x="138" y="24" width="58" height="22" rx="4" className="fill-slate-800 stroke-slate-600" strokeWidth="0.8" />
        <text x="167" y="38" textAnchor="middle" className="fill-slate-400 text-[7px] font-sans">Consumo</text>
        <text x="100" y="62" textAnchor="middle" className="fill-slate-600 text-[6px] font-sans">SLA calidad · catálogo v{(seed % 3) + 1}</text>
      </svg>
    </Chrome>
  );
}

function PortfolioAlignmentFunnel({ seed }: { seed: number }) {
  return (
    <Chrome title="entregable · alineación de cartera (PA)">
      <svg viewBox="0 0 200 90" className="w-full h-auto" aria-hidden>
        <path d="M20 10 L180 10 L160 85 L40 85 Z" className="fill-sky-500/10 stroke-sky-500/35" strokeWidth="1" />
        <text x="100" y="28" textAnchor="middle" className="fill-slate-400 text-[8px] font-sans">Universo</text>
        <text x="100" y="52" textAnchor="middle" className="fill-slate-400 text-[8px] font-sans">Filtros ESG</text>
        <text x="100" y="76" textAnchor="middle" className="fill-amber-400/90 text-[8px] font-sans">What-if · {seed % 40 + 60}%</text>
      </svg>
    </Chrome>
  );
}

function CapitalStackLayers({ seed }: { seed: number }) {
  const layers = ["Senior verde", "Garantía pública", "Subordinada", "Equity"];
  return (
    <Chrome title="entregable · estructura de financiación">
      <div className="space-y-1">
        {layers.map((l, i) => (
          <div
            key={l}
            className="rounded-md border border-slate-600 px-2 py-1.5 text-[8px] text-slate-300"
            style={{ marginLeft: `${i * 4}px`, opacity: 1 - i * 0.08 }}
          >
            {l} · tramo {(seed % 3) + i + 1}
          </div>
        ))}
      </div>
    </Chrome>
  );
}

function WorkshopRoadmap({ seed }: { seed: number }) {
  const w = ["Discovery", "Diseño", "Piloto", "Roll-out"];
  return (
    <Chrome title="entregable · hoja de ruta / PMO">
      <div className="flex gap-1">
        {w.map((label, i) => (
          <div
            key={label}
            className={`flex-1 rounded border px-1 py-2 text-center text-[7px] leading-tight ${i <= seed % 4 ? "border-amber-500/40 bg-amber-500/10 text-amber-200/90" : "border-slate-700 text-slate-500"}`}
          >
            {label}
          </div>
        ))}
      </div>
    </Chrome>
  );
}

function AnalyticsCeStack({ seed }: { seed: number }) {
  return (
    <Chrome title="entregable · capa analítica C&amp;E">
      <div className="space-y-1.5">
        {["Ingesta", "Modelos", "API riesgo", "Dashboard"].map((layer, i) => (
          <div key={layer} className="flex items-center gap-2">
            <span className="w-16 text-[7px] text-slate-500">{layer}</span>
            <div className="h-2 flex-1 rounded bg-slate-800 overflow-hidden">
              <div className="h-full bg-gradient-to-r from-sky-600/40 to-emerald-500/30" style={{ width: `${55 + ((seed + i * 11) % 40)}%` }} />
            </div>
          </div>
        ))}
      </div>
    </Chrome>
  );
}

export type DeliverableGraphicKey =
  | "tagging"
  | "kpi"
  | "framework"
  | "taxonomy"
  | "spo"
  | "materiality"
  | "eba"
  | "disclosure"
  | "hdc"
  | "ngfs"
  | "dnsh"
  | "heatmap"
  | "lineage"
  | "pa"
  | "capital"
  | "roadmap"
  | "analytics";

const LENS_GRAPHICS: Record<string, DeliverableGraphicKey[]> = {
  Marcaje: ["tagging", "kpi", "roadmap", "framework"],
  Frameworks: ["framework", "taxonomy", "spo", "disclosure"],
  Reporting: ["materiality", "eba", "disclosure", "heatmap"],
  "Net Zero": ["hdc", "ngfs", "roadmap", "heatmap"],
  DNSH: ["dnsh", "framework", "taxonomy", "disclosure"],
  "Climate Risk Management": ["heatmap", "eba", "lineage", "analytics"],
  "Climate Risk Integration": ["analytics", "lineage", "ngfs", "heatmap"],
  "ESG Data": ["lineage", "analytics", "kpi", "roadmap"],
  "Portfolio Alignment": ["pa", "ngfs", "lineage", "materiality"],
  "Mecanismos de financiación": ["capital", "spo", "framework", "roadmap"],
};

const CAPTIONS: Record<DeliverableGraphicKey, string[]> = {
  tagging: ["Árbol de decisión de marcaje", "Flujo operación → etiqueta", "Criterios y evidencias"],
  kpi: ["Panel KPI-linked / pricing", "Umbrales y spreads", "Seguimiento trimestral"],
  framework: ["Marco de financiación sostenible", "Manual y criterios", "Versión comité"],
  taxonomy: ["Matriz taxonomía UE", "Contribución sustancial", "Mapeo actividades"],
  spo: ["Hoja de ruta SPO / emisión", "Hitos y dataroom", "Second party opinion"],
  materiality: ["Mapa doble materialidad", "IROs priorizados", "Matriz stakeholders"],
  eba: ["Pack plantillas supervisor", "REA y validaciones", "Trazabilidad FLAGS"],
  disclosure: ["Índice informe regulado", "Capítulos ESRS / EINF", "Borrador ejecutivo"],
  hdc: ["Inventario emisiones financiadas", "Waterfall por fuente", "Base año y metodología"],
  ngfs: ["Abanico escenarios NGFS", "Sensibilidades", "Narrativa ALM"],
  dnsh: ["Matriz DNSH CRR3", "Evidencias por objetivo", "Paso a comité"],
  heatmap: ["Mapa calor riesgos", "Exposición por geografía", "Priorización acciones"],
  lineage: ["Diagrama linaje datos", "Calidad y catálogo", "Contratos API"],
  pa: ["Análisis what-if cartera", "Benchmark sectores", "Trayectoria alineada"],
  capital: ["Estructura tramos", "Instrumentos smart cities", "Condiciones ESG"],
  roadmap: ["Plan de despliegue", "Fases PMO", "Hitos y owners"],
  analytics: ["Stack analítico C&E", "Modelos y capas", "Integración riesgos"],
};

function renderGraphic(key: DeliverableGraphicKey, seed: number): ReactNode {
  switch (key) {
    case "tagging":
      return <TaggingDecisionTree seed={seed} />;
    case "kpi":
      return <KpiLinkedPanel seed={seed} />;
    case "framework":
      return <FrameworkLayersDoc seed={seed} />;
    case "taxonomy":
      return <TaxonomyAlignmentGrid seed={seed} />;
    case "spo":
      return <SpoMilestones seed={seed} />;
    case "materiality":
      return <ReportingDoubleMateriality seed={seed} />;
    case "eba":
      return <EbaStressTemplates seed={seed} />;
    case "disclosure":
      return <DisclosureOutline seed={seed} />;
    case "hdc":
      return <HdcWaterfall seed={seed} />;
    case "ngfs":
      return <NgfsScenarioFan seed={seed} />;
    case "dnsh":
      return <DnsHChecklist seed={seed} />;
    case "heatmap":
      return <RiskHeatmap22 seed={seed} />;
    case "lineage":
      return <DataLineage seed={seed} />;
    case "pa":
      return <PortfolioAlignmentFunnel seed={seed} />;
    case "capital":
      return <CapitalStackLayers seed={seed} />;
    case "roadmap":
      return <WorkshopRoadmap seed={seed} />;
    case "analytics":
      return <AnalyticsCeStack seed={seed} />;
    default:
      return <FrameworkLayersDoc seed={seed} />;
  }
}

export function getGraphicsForLens(lens: string): DeliverableGraphicKey[] {
  const keys = LENS_GRAPHICS[lens];
  if (keys) return keys;
  return ["framework", "roadmap", "taxonomy", "disclosure"];
}

export function CaseDeliverableGallery({
  lens,
  domain,
  slug,
}: {
  lens: string;
  domain: DomainAmbito;
  slug: string;
}) {
  const seed = hashSeed(slug);
  const keys = getGraphicsForLens(lens);
  const rotate = (seed >> 3) % keys.length;
  const ordered = [...keys.slice(rotate), ...keys.slice(0, rotate)].slice(0, 4);

  const domainHint =
    domain === "Net Zero & ESG Risks"
      ? "Entregables tipo: métricas de carbono, escenarios climáticos y capa de riesgos."
      : domain === "Reporting & Corporates"
        ? "Entregables tipo: informes, materialidad y paquetes para supervisor o mercado."
        : "Entregables tipo: marcos, marcaje y criterios de producto sostenible.";

  return (
    <div className="space-y-6">
      <p className="text-sm text-slate-400 max-w-2xl leading-relaxed">
        Infografías simuladas coherente con el lente <span className="text-slate-300 font-medium">{lens}</span> y el ámbito{" "}
        <span className="text-slate-300 font-medium">{domain}</span>. {domainHint} Cada ficha combina cuatro vistas de
        entregables habituales; la variación visual depende del identificador del caso.
      </p>
      <div className="grid gap-4 sm:grid-cols-2">
        {ordered.map((key, i) => {
          const captions = CAPTIONS[key];
          const caption = captions[(seed + i) % captions.length] ?? captions[0];
          return (
            <figure
              key={`${key}-${i}`}
              className="overflow-hidden rounded-xl border border-slate-600/90 bg-slate-900/50 shadow-lg shadow-black/15 ring-1 ring-white/5"
            >
              <figcaption className="border-b border-slate-700/80 bg-slate-800/90 px-3 py-2">
                <span className="text-[10px] font-semibold uppercase tracking-wider text-amber-500/90">Entregable</span>
                <p className="text-xs text-slate-300 mt-0.5 leading-snug">{caption}</p>
              </figcaption>
              <div className="p-2 sm:p-3">{renderGraphic(key, seed + i * 9973)}</div>
            </figure>
          );
        })}
      </div>
    </div>
  );
}

/** Casos destacados: infografías acordes al dominio del caso (ALQUID, transición, CSRD). */
export function FeaturedCaseDeliverableGallery({
  domain,
  caseId,
}: {
  domain: DomainAmbito | string;
  caseId: string;
}) {
  const seed = hashSeed(caseId);
  const keys: DeliverableGraphicKey[] =
    domain === "Net Zero & ESG Risks"
      ? ["hdc", "ngfs", "analytics", "lineage"]
      : domain === "Reporting & Corporates"
        ? ["materiality", "disclosure", "eba", "taxonomy"]
        : ["framework", "taxonomy", "tagging", "spo"];

  return (
    <div className="space-y-4">
      <p className="text-sm text-slate-400 max-w-2xl">
        Entregables representativos del arquetipo de proyecto (además de la vista previa de producto anterior).
      </p>
      <div className="grid gap-3 sm:grid-cols-2">
        {keys.map((key, i) => {
          const captions = CAPTIONS[key];
          const caption = captions[(seed + i) % captions.length] ?? captions[0];
          return (
            <figure
              key={key}
              className="overflow-hidden rounded-xl border border-slate-600/90 bg-slate-900/50 ring-1 ring-white/5"
            >
              <figcaption className="border-b border-slate-700/80 bg-slate-800/90 px-3 py-2">
                <p className="text-xs text-slate-300 leading-snug">{caption}</p>
              </figcaption>
              <div className="p-2">{renderGraphic(key, seed + i * 7919)}</div>
            </figure>
          );
        })}
      </div>
    </div>
  );
}
