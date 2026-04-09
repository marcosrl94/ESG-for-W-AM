import { Fragment } from "react";
import type { ShowcasePreviewKind } from "../data/featuredCaseStudies";

/** Marco común para vistas esquemáticas tipo workspace: bordes, sombra y barra superior discretos. */
function BrowserChrome({ url, children }: { url: string; children: React.ReactNode }) {
  return (
    <div className="w-full rounded-xl border border-slate-600/80 bg-slate-950 overflow-hidden shadow-md shadow-black/30 ring-1 ring-white/[0.06]">
      <div className="flex items-center gap-2 px-3 py-2 border-b border-slate-700/90 bg-slate-800/95">
        <span className="flex gap-1.5 shrink-0" aria-hidden>
          <span className="h-2 w-2 rounded-full bg-red-500/65" />
          <span className="h-2 w-2 rounded-full bg-amber-400/65" />
          <span className="h-2 w-2 rounded-full bg-emerald-500/55" />
        </span>
        <span className="min-w-0 flex-1 truncate text-center text-[10px] text-slate-400 font-mono tracking-tight">
          {url}
        </span>
      </div>
      <div className="p-3 sm:p-3.5">{children}</div>
    </div>
  );
}

function AlquidPreview() {
  const bars = [38, 62, 44, 78, 52, 88, 66, 74, 48, 82];
  return (
    <BrowserChrome url="alquid · Net Zero · cartera">
      <div className="grid grid-cols-3 gap-2.5">
        <div className="col-span-2 rounded-lg bg-slate-800/85 border border-slate-700/70 p-2.5">
          <p className="text-[10px] uppercase tracking-[0.12em] text-slate-500 mb-2 leading-none">
            Emisiones financiadas (tCO₂e)
          </p>
          <div className="flex h-[4.5rem] items-end gap-1">
            {bars.map((h, i) => (
              <div
                key={i}
                className="flex-1 min-w-0 rounded-t-sm bg-gradient-to-t from-amber-600/45 to-amber-400/25"
                style={{ height: `${h}%` }}
              />
            ))}
          </div>
        </div>
        <div className="flex flex-col gap-2.5 min-w-0">
          <div className="rounded-lg bg-slate-800/85 border border-slate-700/70 p-2.5 flex-1 flex flex-col justify-center">
            <p className="text-[10px] text-slate-500 mb-0.5">Intensidad</p>
            <p className="text-sm font-semibold text-amber-400/95 tabular-nums leading-tight">−12%</p>
            <p className="text-[10px] text-slate-600 mt-1.5">vs. año base</p>
          </div>
          <div className="rounded-lg bg-slate-800/85 border border-slate-700/70 p-2.5">
            <p className="text-[10px] text-slate-500 mb-0.5">Escenario</p>
            <p className="text-[10px] font-medium text-slate-300 leading-snug">NGFS · Ordenado</p>
          </div>
        </div>
        <div className="col-span-3 rounded-lg bg-slate-900/50 border border-slate-700/60 p-2.5">
          <div className="flex items-center justify-between gap-2 mb-1.5">
            <span className="text-[10px] text-slate-500">Proyección cartera</span>
            <span className="text-[10px] font-medium text-emerald-400/85">Consolidado</span>
          </div>
          <div className="h-7 flex items-end">
            <svg viewBox="0 0 120 28" className="w-full h-full text-amber-500/55" aria-hidden>
              <path
                fill="none"
                stroke="currentColor"
                strokeWidth="1.25"
                d="M0 24 L15 19 L30 21 L45 12 L60 16 L75 7 L90 11 L105 3 L120 5"
              />
            </svg>
          </div>
        </div>
      </div>
    </BrowserChrome>
  );
}

function TransitionPreview() {
  const rows = ["Clasif. SFDR (vigente)", "Exclusiones y umbrales", "EET coherente", "Registro de evidencias"];
  return (
    <BrowserChrome url="workspace · Gobierno de producto">
      <div className="grid grid-cols-1 sm:grid-cols-5 gap-2.5">
        <div className="sm:col-span-2 rounded-lg border border-dashed border-slate-600/90 bg-slate-900/55 p-2.5">
          <p className="text-[10px] text-slate-500 uppercase tracking-[0.1em] mb-2.5 leading-none">Marco</p>
          <div className="space-y-2">
            <div className="h-2 rounded-sm bg-slate-700/75 w-full" />
            <div className="h-2 rounded-sm bg-slate-700/55 w-[82%]" />
            <div className="h-2 rounded-sm bg-slate-700/50 w-full" />
            <div className="h-2 rounded-sm bg-slate-700/65 w-[58%]" />
          </div>
        </div>
        <div className="sm:col-span-3 rounded-lg bg-slate-800/75 border border-slate-700/75 p-2.5 min-w-0">
          <p className="text-[10px] text-slate-500 uppercase tracking-[0.1em] mb-2.5 leading-none">Criterios</p>
          <ul className="space-y-2">
            {rows.map((label, i) => (
              <li key={label} className="flex items-center gap-2 min-w-0">
                <span
                  className={`h-3.5 w-3.5 shrink-0 rounded border flex items-center justify-center text-[8px] font-semibold leading-none ${
                    i < 3 ? "border-emerald-500/45 bg-emerald-500/12 text-emerald-400" : "border-slate-600/80 text-slate-600"
                  }`}
                  aria-hidden
                >
                  {i < 3 ? "✓" : ""}
                </span>
                <span className="text-[10px] text-slate-400 leading-snug truncate">{label}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </BrowserChrome>
  );
}

function HelenaPreview() {
  const modules = ["Maestro de datos", "Simulador", "PIAs · Riesgos", "Lookthrough"];
  return (
    <BrowserChrome url="Helena VDC · AM & GW">
      <div className="flex flex-col gap-2.5">
        <div className="rounded-lg border border-amber-500/25 bg-amber-500/[0.06] px-2.5 py-2">
          <p className="text-[10px] uppercase tracking-[0.12em] text-amber-500/90 mb-1.5 leading-none">Vista cartera · ESG</p>
          <div className="flex flex-wrap gap-1">
            {["ISIN", "PIA", "SFDR / reg.", "LATAM"].map((t) => (
              <span
                key={t}
                className="rounded-md border border-slate-600/80 bg-slate-900/70 px-1.5 py-0.5 text-[10px] text-slate-300"
              >
                {t}
              </span>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-2 gap-2">
          {modules.map((m) => (
            <div
              key={m}
              className="rounded-lg border border-slate-700/80 bg-slate-800/70 px-2 py-2 text-[10px] text-slate-300 leading-snug text-center"
            >
              {m}
            </div>
          ))}
        </div>
        <div className="rounded-lg border border-dashed border-slate-600/70 bg-slate-900/45 px-2.5 py-1.5 text-[10px] text-slate-500 leading-snug text-center">
          Linaje maestro → posición → reporting
        </div>
      </div>
    </BrowserChrome>
  );
}

/** Vista previa alineada con CRIS / riesgo climático en cartera (no gobierno de producto genérico). */
function ClimateRiskPreview() {
  return (
    <BrowserChrome url="CRIS · Riesgo climático · cartera">
      <div className="grid grid-cols-1 sm:grid-cols-5 gap-1.5 sm:gap-2">
        <div className="sm:col-span-2 rounded-lg border border-slate-700/80 bg-slate-900/50 p-1.5 sm:p-2">
          <p className="text-[9px] uppercase tracking-[0.08em] text-slate-500 mb-1 leading-none">Mapa de exposición</p>
          {/* Celdas fijas: evitar aspect-square en columnas anchas (disparaba altura ~400px). */}
          <div className="inline-grid grid-cols-4 gap-px w-[3.25rem] sm:w-[3.5rem]">
            {Array.from({ length: 16 }).map((_, i) => (
              <div
                key={i}
                className="h-1.5 w-1.5 rounded-[1px] shrink-0"
                style={{
                  backgroundColor: `rgb(14 165 233 / ${0.12 + ((i * 7) % 5) * 0.12})`,
                }}
              />
            ))}
          </div>
          <p className="text-[8px] text-slate-600 mt-1 leading-tight">Geografía × sector</p>
        </div>
        <div className="sm:col-span-3 rounded-lg border border-amber-500/20 bg-slate-800/60 p-1.5 sm:p-2 min-w-0">
          <p className="text-[9px] uppercase tracking-[0.08em] text-amber-500/85 mb-1 leading-none">Escenarios NGFS</p>
          <svg viewBox="0 0 120 48" className="w-full h-7 sm:h-8 text-emerald-400/60" aria-hidden>
            <path fill="none" stroke="currentColor" strokeWidth="1.2" d="M0 38 L24 32 L48 28 L72 18 L96 14 L120 12" />
            <path fill="none" stroke="currentColor" strokeWidth="1" className="opacity-50" d="M0 40 L30 36 L60 34 L90 30 L120 28" />
            <path fill="none" stroke="currentColor" strokeWidth="1" className="opacity-35" d="M0 36 L40 40 L80 38 L120 36" />
          </svg>
          <p className="text-[8px] text-slate-500 mt-0.5 leading-tight">Físico · transición · ordenado</p>
        </div>
        <div className="sm:col-span-5 rounded-lg border border-dashed border-slate-600/80 bg-slate-900/40 px-1.5 py-1 text-[8px] text-slate-400 leading-snug">
          Cadena única: modelo → saldo cartera → reporting (sin versiones paralelas del escenario)
        </div>
      </div>
    </BrowserChrome>
  );
}

/** Vista previa MiFID ESG: perfil, preferencias e idoneidad (no solo folleto SFDR). */
function MifidPreview() {
  return (
    <BrowserChrome url="Asesoramiento · MiFID ESG · idoneidad">
      <div className="space-y-2.5">
        <div className="rounded-lg border border-slate-700/80 bg-slate-800/70 px-2.5 py-2">
          <p className="text-[10px] text-slate-500 mb-1.5">Perfil del inversor</p>
          <div className="flex flex-wrap gap-1">
            {["Horizonte", "Riesgo", "ESG min."].map((t) => (
              <span key={t} className="rounded-md border border-slate-600/80 bg-slate-900/70 px-1.5 py-0.5 text-[10px] text-slate-300">
                {t}
              </span>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-2 gap-2">
          <div className="rounded-lg border border-emerald-500/25 bg-emerald-500/[0.06] p-2">
            <p className="text-[10px] text-emerald-400/90 mb-1">Preferencias ESG</p>
            <p className="text-[9px] text-slate-400 leading-snug">Art. 8/9 · exclusiones · PAI mín.</p>
          </div>
          <div className="rounded-lg border border-amber-500/20 bg-slate-900/50 p-2">
            <p className="text-[10px] text-amber-500/85 mb-1">Idoneidad</p>
            <p className="text-[9px] text-slate-500 leading-snug">Registro CRM · evidencia</p>
          </div>
        </div>
        <div className="rounded-lg border border-slate-700/70 overflow-hidden">
          <div className="grid grid-cols-12 gap-px bg-slate-700/60 text-[9px] leading-tight">
            <div className="col-span-5 bg-slate-800 px-2 py-1 text-slate-500">Producto recomendado</div>
            <div className="col-span-4 bg-slate-800 px-2 py-1 text-slate-500">Encaje ESG</div>
            <div className="col-span-3 bg-slate-800 px-2 py-1 text-slate-500">Estado</div>
            {[
              ["Fondo Art. 8", "OK", "✓"],
              ["Mandato inst.", "Rev.", "Pend."],
            ].map((row) => (
              <Fragment key={row[0]}>
                <div className="col-span-5 bg-slate-800/90 px-2 py-1 text-slate-300 truncate">{row[0]}</div>
                <div className="col-span-4 bg-slate-800/90 px-2 py-1 text-slate-400">{row[1]}</div>
                <div className="col-span-3 bg-slate-800/90 px-2 py-1 text-slate-400">{row[2]}</div>
              </Fragment>
            ))}
          </div>
        </div>
      </div>
    </BrowserChrome>
  );
}

function PiaPortfolioPreview() {
  const rows = [
    ["Cartera IIC", "92%", "14 PIA", "OK"],
    ["Mandato inst.", "88%", "12 PIA", "Rev."],
    ["Bench ref.", "95%", "PAI sync", "OK"],
  ];
  return (
    <BrowserChrome url="Reporting · PIA / PAI · cartera">
      <div className="flex flex-col gap-2">
        <div className="rounded-lg border border-slate-700/80 bg-slate-900/45 overflow-hidden">
          <div className="grid grid-cols-12 gap-px bg-slate-700/70 text-[10px] leading-tight">
            <div className="col-span-4 bg-slate-800 px-2 py-1.5 text-slate-500 font-medium">Ámbito</div>
            <div className="col-span-2 bg-slate-800 px-2 py-1.5 text-slate-500 font-medium">Cob.</div>
            <div className="col-span-3 bg-slate-800 px-2 py-1.5 text-slate-500 font-medium">PIA / PAI</div>
            <div className="col-span-3 bg-slate-800 px-2 py-1.5 text-slate-500 font-medium">Ctrl.</div>
            {rows.map((row) => (
              <Fragment key={row[0]}>
                <div className="col-span-4 bg-slate-800/92 px-2 py-1.5 text-slate-300 truncate">{row[0]}</div>
                <div className="col-span-2 bg-slate-800/92 px-2 py-1.5 text-emerald-400/90 tabular-nums">{row[1]}</div>
                <div className="col-span-3 bg-slate-800/92 px-2 py-1.5 text-slate-400 truncate">{row[2]}</div>
                <div className="col-span-3 bg-slate-800/92 px-2 py-1.5 text-slate-400">{row[3]}</div>
              </Fragment>
            ))}
          </div>
        </div>
        <p className="text-[10px] text-slate-500 leading-snug px-0.5">
          Priorización de indicadores · trazabilidad hasta GDC
        </p>
      </div>
    </BrowserChrome>
  );
}

function SfdrPreview() {
  const tags = ["SFDR", "MiFID", "EET", "PAIs"];
  return (
    <BrowserChrome url="Producto · SFDR / MiFID / EET">
      <div className="flex flex-col gap-2.5">
        <div className="flex flex-wrap gap-1.5">
          {tags.map((t) => (
            <span
              key={t}
              className="rounded-full border border-amber-500/30 bg-amber-500/[0.08] px-2 py-0.5 text-[10px] font-medium text-amber-500/95"
            >
              {t}
            </span>
          ))}
        </div>
        <div className="rounded-lg border border-slate-700/80 bg-slate-900/45 overflow-hidden">
          <div className="grid grid-cols-12 gap-px bg-slate-700/70 text-[10px] leading-tight">
            <div className="col-span-4 bg-slate-800 px-2 py-1.5 text-slate-500 font-medium">Producto</div>
            <div className="col-span-3 bg-slate-800 px-2 py-1.5 text-slate-500 font-medium">Dato</div>
            <div className="col-span-2 bg-slate-800 px-2 py-1.5 text-slate-500 font-medium">EET</div>
            <div className="col-span-3 bg-slate-800 px-2 py-1.5 text-slate-500 font-medium">Ctrl.</div>
            {[
              ["Fondo Art. 8 (vigente)", "Proveedor + PI", "OK", "Rev."],
              ["Mandato inst.", "Cartera", "OK", "Rev."],
              ["Perfil MiFID", "Prefs.", "Pend.", "—"],
            ].map((row) => (
              <Fragment key={row[0]}>
                <div className="col-span-4 bg-slate-800/92 px-2 py-1.5 text-slate-300 truncate">{row[0]}</div>
                <div className="col-span-3 bg-slate-800/92 px-2 py-1.5 text-slate-400 truncate">{row[1]}</div>
                <div className="col-span-2 bg-slate-800/92 px-2 py-1.5 text-slate-400">{row[2]}</div>
                <div className="col-span-3 bg-slate-800/92 px-2 py-1.5 text-slate-400">{row[3]}</div>
              </Fragment>
            ))}
          </div>
        </div>
        <div className="flex gap-2 items-stretch">
          <div className="flex-1 min-h-[2.25rem] rounded-lg bg-slate-800/55 border border-slate-700/70 flex items-center px-2.5">
            <span className="text-[10px] text-slate-500 leading-snug">Paquete precontractual / contractual</span>
          </div>
          <div className="w-14 shrink-0 rounded-lg bg-amber-500/15 border border-amber-500/35 flex items-center justify-center">
            <span className="text-[10px] font-semibold text-amber-500">XML</span>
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
    case "sfdr":
      return <SfdrPreview />;
    case "helena":
      return <HelenaPreview />;
    case "piaPortfolio":
      return <PiaPortfolioPreview />;
    case "climateRisk":
      return <ClimateRiskPreview />;
    case "mifid":
      return <MifidPreview />;
    default:
      return null;
  }
}
