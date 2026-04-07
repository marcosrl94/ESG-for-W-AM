import { Fragment } from "react";
import type { ShowcasePreviewKind } from "../data/featuredCaseStudies";

function BrowserChrome({ url, children }: { url: string; children: React.ReactNode }) {
  return (
    <div className="rounded-lg border border-slate-600/90 bg-slate-950 overflow-hidden shadow-lg shadow-black/40 ring-1 ring-white/5">
      <div className="flex items-center gap-1.5 px-2.5 py-2 border-b border-slate-700/90 bg-slate-800/90">
        <span className="h-2 w-2 rounded-full bg-red-500/70" aria-hidden />
        <span className="h-2 w-2 rounded-full bg-amber-400/70" aria-hidden />
        <span className="h-2 w-2 rounded-full bg-emerald-500/70" aria-hidden />
        <span className="ml-2 min-w-0 flex-1 truncate text-center text-[10px] text-slate-500 font-mono tracking-tight">
          {url}
        </span>
      </div>
      <div className="p-2.5 sm:p-3">{children}</div>
    </div>
  );
}

function AlquidPreview() {
  const bars = [38, 62, 44, 78, 52, 88, 66, 74, 48, 82];
  return (
    <BrowserChrome url="app.alquid.io · Net Zero">
      <div className="grid grid-cols-3 gap-2">
        <div className="col-span-2 rounded-md bg-slate-800/80 border border-slate-700/80 p-2">
          <p className="text-[9px] uppercase tracking-wider text-slate-500 mb-1.5">Emisiones financiadas (tCO₂e)</p>
          <div className="flex h-20 items-end gap-1">
            {bars.map((h, i) => (
              <div
                key={i}
                className="flex-1 min-w-0 rounded-t bg-gradient-to-t from-amber-600/50 to-amber-400/30"
                style={{ height: `${h}%` }}
              />
            ))}
          </div>
        </div>
        <div className="flex flex-col gap-2">
          <div className="rounded-md bg-slate-800/80 border border-slate-700/80 p-2 flex-1">
            <p className="text-[9px] text-slate-500">Intensidad</p>
            <p className="text-sm font-semibold text-amber-400/95 tabular-nums">−12%</p>
            <p className="text-[9px] text-slate-600 mt-1">vs. año base</p>
          </div>
          <div className="rounded-md bg-slate-800/80 border border-slate-700/80 p-2">
            <p className="text-[9px] text-slate-500">Escenario</p>
            <p className="text-[10px] font-medium text-slate-300">NGFS · Ordenado</p>
          </div>
        </div>
        <div className="col-span-3 rounded-md bg-slate-800/60 border border-slate-700/60 p-2">
          <div className="flex items-center justify-between gap-2 mb-1">
            <span className="text-[9px] text-slate-500">Proyección cartera</span>
            <span className="text-[9px] text-emerald-400/90">En vivo</span>
          </div>
          <div className="h-8 flex items-end">
            <svg viewBox="0 0 120 32" className="w-full h-full text-amber-500/60" aria-hidden>
              <path
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                d="M0 28 L15 22 L30 24 L45 14 L60 18 L75 8 L90 12 L105 4 L120 6"
              />
            </svg>
          </div>
        </div>
      </div>
    </BrowserChrome>
  );
}

function TransitionPreview() {
  const rows = ["Actividades elegibles", "Criterios DNSH / MSS", "Taxonomía UE + peers", "Evidencias y GAR"];
  return (
    <BrowserChrome url="intranet · Transition Finance Framework">
      <div className="grid grid-cols-5 gap-2">
        <div className="col-span-2 rounded-md border border-dashed border-slate-600 bg-slate-900/60 p-2">
          <p className="text-[9px] text-slate-500 uppercase tracking-wide mb-2">Marco</p>
          <div className="space-y-1.5">
            <div className="h-2 rounded bg-slate-700/80 w-full" />
            <div className="h-2 rounded bg-slate-700/60 w-[80%]" />
            <div className="h-2 rounded bg-slate-700/50 w-full" />
            <div className="h-2 rounded bg-slate-700/70 w-[60%]" />
          </div>
        </div>
        <div className="col-span-3 rounded-md bg-slate-800/70 border border-slate-700/80 p-2">
          <p className="text-[9px] text-slate-500 uppercase tracking-wide mb-2">Criterios operativos</p>
          <ul className="space-y-1.5">
            {rows.map((label, i) => (
              <li key={label} className="flex items-center gap-2 text-[10px] text-slate-400">
                <span
                  className={`h-3.5 w-3.5 shrink-0 rounded border flex items-center justify-center text-[8px] font-bold ${
                    i < 3 ? "border-emerald-500/50 bg-emerald-500/15 text-emerald-400" : "border-slate-600"
                  }`}
                  aria-hidden
                >
                  {i < 3 ? "✓" : ""}
                </span>
                <span className="truncate">{label}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </BrowserChrome>
  );
}

function CsrdPreview() {
  const tags = ["ESRS E1", "ESRS S1", "IROs", "DMA"];
  return (
    <BrowserChrome url="workspace · Informe de sostenibilidad">
      <div className="space-y-2">
        <div className="flex flex-wrap gap-1">
          {tags.map((t) => (
            <span
              key={t}
              className="rounded-full border border-amber-500/35 bg-amber-500/10 px-2 py-0.5 text-[9px] font-medium text-amber-500/95"
            >
              {t}
            </span>
          ))}
        </div>
        <div className="rounded-md border border-slate-700 bg-slate-900/50 overflow-hidden">
          <div className="grid grid-cols-12 gap-px bg-slate-700/80 text-[9px]">
            <div className="col-span-4 bg-slate-800 px-2 py-1.5 text-slate-500 font-medium">Tema</div>
            <div className="col-span-3 bg-slate-800 px-2 py-1.5 text-slate-500 font-medium">Material</div>
            <div className="col-span-2 bg-slate-800 px-2 py-1.5 text-slate-500 font-medium">Dato</div>
            <div className="col-span-3 bg-slate-800 px-2 py-1.5 text-slate-500 font-medium">Control</div>
            {[
              ["Clima", "Sí", "KPI", "OK"],
              ["Cadena valor", "Sí", "Cual.", "Rev."],
              ["Biodiversidad", "Dual", "Mixto", "Pend."],
            ].map((row) => (
              <Fragment key={row[0]}>
                <div className="col-span-4 bg-slate-800/90 px-2 py-1.5 text-slate-300">{row[0]}</div>
                <div className="col-span-3 bg-slate-800/90 px-2 py-1.5 text-slate-400">{row[1]}</div>
                <div className="col-span-2 bg-slate-800/90 px-2 py-1.5 text-slate-400">{row[2]}</div>
                <div className="col-span-3 bg-slate-800/90 px-2 py-1.5 text-slate-400">{row[3]}</div>
              </Fragment>
            ))}
          </div>
        </div>
        <div className="flex gap-2">
          <div className="flex-1 h-10 rounded-md bg-slate-800/60 border border-slate-700/70 flex items-center px-2">
            <span className="text-[9px] text-slate-500">Borrador cap. 3 · CSRD</span>
          </div>
          <div className="w-16 rounded-md bg-amber-500/20 border border-amber-500/40 flex items-center justify-center">
            <span className="text-[9px] font-semibold text-amber-500">PDF</span>
          </div>
        </div>
      </div>
    </BrowserChrome>
  );
}

export function FeaturedShowcasePreview({ kind }: { kind: ShowcasePreviewKind }) {
  switch (kind) {
    case "alquid":
      return <AlquidPreview />;
    case "transition":
      return <TransitionPreview />;
    case "csrd":
      return <CsrdPreview />;
    default:
      return null;
  }
}
