import { useMemo, useState } from "react";
import { ExternalLink } from "lucide-react";
import { cn } from "@/lib/utils";
import type { CasosDomainKey, CasosPillarCapability } from "../../data/casosDomainPillars";

type GraphicCapability = CasosPillarCapability & { id: string };

// Usar la misma familia de color que los filtros (domainColors.ts):
// - Modelo y producto: rose
// - Datos y regulación: sky
// - Cartera y clima: emerald
function getAccentRgb(domain: CasosDomainKey): string {
  if (domain === "Modelo y producto") return "244 63 94"; // rose-500
  if (domain === "Datos y regulación") return "14 165 233"; // sky-500
  return "16 185 129"; // emerald-500
}

// Alineado con el color del texto seleccionado en los filtros (domainColors.ts).
function getActiveTextRgb(domain: CasosDomainKey): string {
  if (domain === "Modelo y producto") return "254 205 211"; // rose-200
  if (domain === "Datos y regulación") return "186 230 253"; // sky-200
  return "167 243 208"; // emerald-200
}

function slugId(s: string) {
  return s
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 60);
}

function Box({
  title,
  body,
  isOpen,
  onToggle,
  className,
}: {
  title: string;
  body: string;
  isOpen: boolean;
  onToggle: () => void;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "rounded-2xl border ring-1 ring-white/5 overflow-hidden transition-colors",
        isOpen ? "border-amber-500/55 bg-amber-500/10" : "border-slate-700/80 bg-slate-900/35 hover:bg-slate-800/30",
        className
      )}
    >
      <button type="button" onClick={onToggle} className="w-full px-4 py-4 text-left">
        <div className="flex items-start justify-between gap-3">
          <div className="text-sm font-semibold text-slate-100">{title}</div>
          <span
            className={cn(
              "mt-0.5 text-xs font-semibold tracking-wide text-amber-400 transition-transform",
              isOpen ? "rotate-180" : "rotate-0"
            )}
            aria-hidden
          >
            ▼
          </span>
        </div>
        {!isOpen ? <div className="mt-2 text-xs text-slate-500">Pulsa para explorar en detalle</div> : null}
      </button>
      {isOpen ? (
        <div className="px-4 pb-4 text-sm text-slate-300 leading-relaxed">
          <p>{body}</p>
        </div>
      ) : null}
    </div>
  );
}

export function DeepCapabilitiesGraphic({
  domain,
  capabilities,
}: {
  domain: CasosDomainKey;
  capabilities: CasosPillarCapability[];
}) {
  const accentRgb = getAccentRgb(domain);
  const activeTextRgb = getActiveTextRgb(domain);
  const baseUrl = typeof import.meta !== "undefined" ? import.meta.env.BASE_URL ?? "/" : "/";
  const assetUrl = (p: string) => (p.startsWith("/") ? `${baseUrl}${p.slice(1)}` : p);
  const caps: GraphicCapability[] = useMemo(
    () => capabilities.map((c) => ({ ...c, id: slugId(c.title) })),
    [capabilities]
  );
  const [openId, setOpenId] = useState<string | null>(null);

  const byTitle = useMemo(() => {
    const m = new Map<string, GraphicCapability>();
    for (const c of caps) m.set(c.title, c);
    return m;
  }, [caps]);

  if (domain === "Modelo y producto") {
    const pyramidOrder = [
      "Gobierno y estrategia",
      "Clasificación y producto",
      "Asesoramiento y cliente",
      "Implicación y engagement",
    ];
    const pyramidCaps = pyramidOrder.map((t) => byTitle.get(t)).filter(Boolean) as GraphicCapability[];
    const selected = pyramidCaps.find((c) => c.id === openId) ?? null;
    return (
      <div className="rounded-xl border border-slate-700/70 bg-gradient-to-br from-slate-900/60 via-slate-950/70 to-slate-900/60 p-4 sm:p-5 ring-1 ring-white/[0.04]">
        <div className="text-xs text-slate-500 mb-4">Pulsa cada bloque para explorar en detalle</div>
        <div className="grid gap-4 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] items-start">
          <div className="rounded-2xl border border-slate-700/70 bg-slate-950/30 p-3 sm:p-4 overflow-hidden">
            <svg
              viewBox="0 0 600 400"
              className="w-full h-auto max-h-[24rem] select-none"
              style={{ fontFamily: "var(--font-sans)" }}
              role="img"
              aria-label="Pirámide invertida: capacidades en profundidad (Modelo y producto)"
            >
              <defs>
                <linearGradient id="segIdle" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="rgb(30 41 59 / 0.85)" />
                  <stop offset="100%" stopColor="rgb(15 23 42 / 0.95)" />
                </linearGradient>
                <linearGradient id="segActive" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor={`rgb(${accentRgb} / 0.22)`} />
                  <stop offset="100%" stopColor="rgb(15 23 42 / 0.95)" />
                </linearGradient>
              </defs>

              {/* Segmentos (pirámide invertida): 4 niveles; el último termina en punta */}
              {(() => {
                // Geometría: lados rectos hasta la punta (líneas continuas).
                // Definimos ancho superior y convergencia lineal hacia el vértice.
                // Ajuste: agrandar la pirámide "dentro" del mismo marco (sin crecer la caja).
                // - Menos margen superior
                // - Más altura total (más espacio para textos), manteniendo el mismo tamaño visual del contenedor
                const tipH = 18;
                const y0 = 16;
                const topW0 = 500;

                const segs = [
                  // Niveles contiguos (sin separación vertical).
                  { cap: pyramidCaps[0], y: y0, h: 88 },
                  { cap: pyramidCaps[1], y: y0 + 88, h: 88 },
                  { cap: pyramidCaps[2], y: y0 + 88 + 88, h: 88 },
                  { cap: pyramidCaps[3], y: y0 + 88 + 88 + 88, h: 104 },
                ].filter((s) => Boolean(s.cap));

                const yTip = y0 + segs.reduce((acc, s) => acc + s.h, 0) + tipH;

                const xLeftAt = (yy: number) => {
                  const t = Math.max(0, Math.min(1, (yy - y0) / (yTip - y0)));
                  const half = (topW0 / 2) * (1 - t);
                  return CX - half;
                };
                const xRightAt = (yy: number) => {
                  const t = Math.max(0, Math.min(1, (yy - y0) / (yTip - y0)));
                  const half = (topW0 / 2) * (1 - t);
                  return CX + half;
                };

                const W = 600;
                const CX = W / 2;

                const pyramid = segs.map(({ cap, y, h }, idx) => {
                  if (!cap) return null;
                  const active = openId === cap.id;
                  const isLast = idx === segs.length - 1;
                  const xTL = xLeftAt(y);
                  const xTR = xRightAt(y);
                  const xBL = xLeftAt(y + h);
                  const xBR = xRightAt(y + h);
                  const points = isLast
                    ? [
                        `${xTL},${y}`,
                        `${xTR},${y}`,
                        `${xBR},${y + h}`,
                        `${CX},${yTip}`,
                        `${xBL},${y + h}`,
                      ].join(" ")
                    : [
                        `${xTL},${y}`,
                        `${xTR},${y}`,
                        `${xBR},${y + h}`,
                        `${xBL},${y + h}`,
                      ].join(" ");

                  return (
                    <g
                      key={cap.id}
                      role="button"
                      tabIndex={0}
                      onClick={() => setOpenId((prev) => (prev === cap.id ? null : cap.id))}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          setOpenId((prev) => (prev === cap.id ? null : cap.id));
                        }
                      }}
                      style={{ cursor: "pointer", outline: "none" }}
                      aria-label={`Ver detalle: ${cap.title}`}
                    >
                      <polygon
                        points={points}
                        fill={active ? "url(#segActive)" : "url(#segIdle)"}
                        stroke={active ? `rgb(${accentRgb} / 0.75)` : "rgb(71 85 105 / 0.85)"}
                        strokeWidth={1.25}
                      />
                      <text
                        x={CX}
                        y={
                          y +
                          h / 2 +
                          (cap.title === "Implicación y engagement" ? -4 : isLast ? 3 : 5)
                        }
                        textAnchor="middle"
                        fill={active ? `rgb(${activeTextRgb} / 0.95)` : "rgb(226 232 240)"}
                        fontSize={16}
                        fontWeight={700}
                      >
                        {cap.title === "Asesoramiento y cliente" ? (
                          <>
                            <tspan x={CX} dy={-10}>
                              Asesoramiento
                            </tspan>
                            <tspan x={CX} dy={18}>
                              y cliente
                            </tspan>
                          </>
                        ) : cap.title === "Implicación y engagement" ? (
                          <>
                            <tspan x={CX} dy={-16}>
                              Implicación y
                            </tspan>
                            <tspan x={CX} dy={16}>
                              engagement
                            </tspan>
                          </>
                        ) : (
                          cap.title
                        )}
                      </text>
                    </g>
                  );
                });

                const arrows = segs.map(({ cap, y, h }, idx) => {
                  if (!cap) return null;
                  const next = segs[idx + 1];
                  if (!next?.cap) return null;
                  const x = CX;
                  const y1 = y + h + 4;
                  const y2 = next.y - 6;
                  return (
                    <g key={`arrow-${cap.id}`}>
                      <line x1={x} y1={y1} x2={x} y2={y2} stroke={`rgb(${accentRgb} / 0.45)`} strokeWidth={1.5} />
                    </g>
                  );
                });

                return [...arrows, ...pyramid];
              })()}
            </svg>
          </div>

          <div className="rounded-2xl border border-slate-700/80 bg-slate-950/30 p-4 sm:p-5 min-h-[14rem]">
            {selected ? (
              <>
                <div className="text-sm font-semibold text-amber-400 mb-3">{selected.title}</div>
                <p className="text-sm text-slate-300 leading-relaxed">{selected.body}</p>
              </>
            ) : (
              <div className="text-sm text-slate-500">Selecciona un bloque de la pirámide para ver el detalle.</div>
            )}
          </div>
        </div>
      </div>
    );
  }

  if (domain === "Datos y regulación") {
    const order = ["Evaluación de proveedores", "Arquitectura de datos", "Simulación de carteras", "Reporting regulatorio"];
    const orderedCaps = order.map((t) => byTitle.get(t)).filter(Boolean) as GraphicCapability[];
    const selected = orderedCaps.find((c) => c.id === openId) ?? null;
    return (
      <div className="rounded-xl border border-slate-700/70 bg-gradient-to-br from-slate-900/60 via-slate-950/70 to-slate-900/60 p-4 sm:p-5 ring-1 ring-white/[0.04]">
        <div className="text-xs text-slate-500 mb-4">Pulsa cada bloque para explorar en detalle</div>
        <div className="grid gap-4 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] items-start">
          <div className="rounded-2xl border border-slate-700/70 bg-slate-950/30 p-3 sm:p-4 overflow-hidden">
            <svg
              viewBox="0 0 520 300"
              className="w-full h-auto max-h-[20rem] select-none"
              style={{ fontFamily: "var(--font-sans)" }}
              role="img"
              aria-label="Esquema: capacidades en profundidad (Datos y regulación)"
            >
              <defs>
                <linearGradient id="boxIdle" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="rgb(30 41 59 / 0.85)" />
                  <stop offset="100%" stopColor="rgb(15 23 42 / 0.95)" />
                </linearGradient>
                <linearGradient id="boxActive" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor={`rgb(${accentRgb} / 0.22)`} />
                  <stop offset="100%" stopColor="rgb(15 23 42 / 0.95)" />
                </linearGradient>
                {/* Puntas de flecha delgadas */}
                <marker
                  id="arrowThin"
                  viewBox="0 0 10 10"
                  refX="9"
                  refY="5"
                  markerWidth="5"
                  markerHeight="5"
                  orient="auto-start-reverse"
                >
                  <path d="M 0 0 L 10 5 L 0 10" fill="none" stroke={`rgb(${accentRgb} / 0.75)`} strokeWidth="1.25" />
                </marker>
                <marker
                  id="arrowThinMuted"
                  viewBox="0 0 10 10"
                  refX="9"
                  refY="5"
                  markerWidth="5"
                  markerHeight="5"
                  orient="auto-start-reverse"
                >
                  <path d="M 0 0 L 10 5 L 0 10" fill="none" stroke={`rgb(${accentRgb} / 0.55)`} strokeWidth="1.1" />
                </marker>
              </defs>

              {(() => {
                const W = 520;
                const CX = W / 2;
                const BOX_W = 210;
                const BOX_H = 56;
                const boxes = [
                  { title: "Evaluación de proveedores", x: CX - BOX_W / 2, y: 18, w: BOX_W, h: BOX_H },
                  { title: "Arquitectura de datos", x: CX - BOX_W / 2, y: 98, w: BOX_W, h: BOX_H },
                  // Abajo: separadas con hueco central para flechas diagonales.
                  { title: "Simulación de carteras", x: 30, y: 208, w: BOX_W, h: BOX_H },
                  { title: "Reporting regulatorio", x: 280, y: 208, w: BOX_W, h: BOX_H },
                ];

                const getCap = (t: string) => byTitle.get(t);
                const solidArrow = (x1: number, y1: number, x2: number, y2: number, key: string) => (
                  <path
                    key={key}
                    d={`M ${x1} ${y1} L ${x2} ${y2}`}
                    fill="none"
                    stroke={`rgb(${accentRgb} / 0.65)`}
                    strokeWidth="1.6"
                    markerEnd="url(#arrowThin)"
                  />
                );

                const dashedArrow = (x1: number, y1: number, x2: number, y2: number, key: string) => (
                  <path
                    key={key}
                    d={`M ${x1} ${y1} L ${x2} ${y2}`}
                    fill="none"
                    stroke={`rgb(${accentRgb} / 0.4)`}
                    strokeWidth="1.4"
                    strokeDasharray="4 4"
                    markerEnd="url(#arrowThinMuted)"
                  />
                );

                const renderBox = ({ title, x, y, w, h }: (typeof boxes)[number]) => {
                  const cap = getCap(title);
                  if (!cap) return null;
                  const active = openId === cap.id;
                  const onToggle = () => setOpenId((prev) => (prev === cap.id ? null : cap.id));
                  const labelLines =
                    title === "Evaluación de proveedores"
                      ? ["Evaluación", "de proveedores"]
                      : title === "Simulación de carteras"
                        ? ["Simulación", "de carteras"]
                        : title === "Reporting regulatorio"
                          ? ["Reporting", "regulatorio"]
                          : [title];
                  const lineHeight = 18;
                  return (
                    <g
                      key={cap.id}
                      role="button"
                      tabIndex={0}
                      onClick={onToggle}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          onToggle();
                        }
                      }}
                      style={{ cursor: "pointer", outline: "none" }}
                      aria-label={`Ver detalle: ${cap.title}`}
                    >
                      <rect
                        x={x}
                        y={y}
                        width={w}
                        height={h}
                        rx={0}
                        fill={active ? "url(#boxActive)" : "url(#boxIdle)"}
                        stroke={active ? `rgb(${accentRgb} / 0.75)` : "rgb(71 85 105 / 0.85)"}
                        strokeWidth={1.25}
                      />
                      <text
                        x={x + w / 2}
                        y={y + h / 2}
                        textAnchor="middle"
                        fill={active ? `rgb(${activeTextRgb} / 0.95)` : "rgb(226 232 240)"}
                        fontSize={16}
                        fontWeight={700}
                        dominantBaseline="middle"
                      >
                        {labelLines.length === 1 ? (
                          cap.title
                        ) : (
                          <>
                            <tspan x={x + w / 2} dy={-lineHeight / 2}>
                              {labelLines[0]}
                            </tspan>
                            <tspan x={x + w / 2} dy={lineHeight}>
                              {labelLines[1]}
                            </tspan>
                          </>
                        )}
                      </text>
                    </g>
                  );
                };

                // Flechas según el esquema pedido.
                const b0 = boxes[0];
                const b1 = boxes[1];
                const b2 = boxes[2];
                const b3 = boxes[3];

                // Puntos de anclaje (separamos ida/vuelta para que no se pisen)
                const mid0x = b0.x + b0.w / 2;
                const mid1x = b1.x + b1.w / 2;
                const mid2x = b2.x + b2.w / 2;
                const mid3x = b3.x + b3.w / 2;

                const archBottomY = b1.y + b1.h;

                const arrows = [
                  // Down: Evaluación -> Arquitectura (toca el borde superior de arquitectura)
                  solidArrow(mid0x, b0.y + b0.h, mid1x, b1.y, "a0"),
                  // Down: Arquitectura -> Simulación & Reporting (diagonales desde esquinas inferiores)
                  solidArrow(b1.x, archBottomY, mid2x, b2.y, "a1"),
                  solidArrow(b1.x + b1.w, archBottomY, mid3x, b3.y, "a2"),
                  // Up dashed: Simulación & Reporting -> Arquitectura (diagonales separadas, tocan borde inferior de arquitectura)
                  dashedArrow(mid2x, b2.y, b1.x + b1.w * 0.25, archBottomY, "u1"),
                  dashedArrow(mid3x, b3.y, b1.x + b1.w * 0.75, archBottomY, "u2"),
                ];

                return [...arrows, ...boxes.map(renderBox)];
              })()}
            </svg>
          </div>

          <div className="rounded-2xl border border-slate-700/80 bg-slate-950/30 p-4 sm:p-5 min-h-[14rem]">
            {selected ? (
              <>
                <div className="text-sm font-semibold text-amber-400 mb-3">{selected.title}</div>
                <p className="text-sm text-slate-300 leading-relaxed">{selected.body}</p>
              </>
            ) : (
              <div className="text-sm text-slate-500">Selecciona una caja para ver el detalle.</div>
            )}
          </div>
        </div>
      </div>
    );
  }

  if (domain === "Cartera y clima") {
    const order = ["Análisis de Emisiones y Escenarios", "Gestión de Riesgos Climáticos", "Medición de impactos y PAIs"];
    const orderedCaps = order.map((t) => byTitle.get(t)).filter(Boolean) as GraphicCapability[];
    const selected = orderedCaps.find((c) => c.id === openId) ?? null;

    return (
      <div className="rounded-xl border border-slate-700/70 bg-gradient-to-br from-slate-900/60 via-slate-950/70 to-slate-900/60 p-4 sm:p-5 ring-1 ring-white/[0.04]">
        <div className="text-xs text-slate-500 mb-4">Pulsa cada bloque para explorar en detalle</div>
        <div className="grid gap-4 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] items-start">
          <div className="rounded-2xl border border-slate-700/70 bg-slate-950/30 p-3 sm:p-4 overflow-hidden">
            <svg
              viewBox="0 0 560 320"
              className="w-full h-auto max-h-[20rem] select-none"
              style={{ fontFamily: "var(--font-sans)" }}
              role="img"
              aria-label="Esquema: capacidades en profundidad (Cartera y clima)"
            >
              <defs>
                <linearGradient id="ccBoxIdle" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="rgb(30 41 59 / 0.85)" />
                  <stop offset="100%" stopColor="rgb(15 23 42 / 0.95)" />
                </linearGradient>
                <linearGradient id="ccBoxActive" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor={`rgb(${accentRgb} / 0.22)`} />
                  <stop offset="100%" stopColor="rgb(15 23 42 / 0.95)" />
                </linearGradient>
                <marker
                  id="ccArrowThin"
                  viewBox="0 0 10 10"
                  refX="9"
                  refY="5"
                  markerWidth="5"
                  markerHeight="5"
                  orient="auto-start-reverse"
                >
                  <path d="M 0 0 L 10 5 L 0 10" fill="none" stroke={`rgb(${accentRgb} / 0.75)`} strokeWidth="1.25" />
                </marker>
              </defs>

              {(() => {
                const W = 560;
                const H = 320;
                const GAP = 20;
                const BOX_W = 260;
                const TOP_H = 132;
                const BOT_H = 66;
                const bottomW = BOX_W * 2 + GAP;
                const vGap = 80;

                // Centramos el esquema completo dentro del viewBox.
                const leftX = (W - bottomW) / 2;
                const topY = (H - (TOP_H + vGap + BOT_H)) / 2;
                const rightX = leftX + BOX_W + GAP;
                const bottomX = leftX;
                const bottomY = topY + TOP_H + vGap;

                const boxes = [
                  { title: "Análisis de Emisiones y Escenarios", x: leftX, y: topY, w: BOX_W, h: TOP_H },
                  { title: "Gestión de Riesgos Climáticos", x: rightX, y: topY, w: BOX_W, h: TOP_H },
                  { title: "Medición de impactos y PAIs", x: bottomX, y: bottomY, w: bottomW, h: BOT_H },
                ];

                const capFor = (t: string) => byTitle.get(t);
                const solid = (x1: number, y1: number, x2: number, y2: number, key: string) => (
                  <path
                    key={key}
                    d={`M ${x1} ${y1} L ${x2} ${y2}`}
                    fill="none"
                    stroke={`rgb(${accentRgb} / 0.65)`}
                    strokeWidth="1.6"
                    markerEnd="url(#ccArrowThin)"
                  />
                );

                const b0 = boxes[0];
                const b1 = boxes[1];
                const b2 = boxes[2];
                const mid0x = b0.x + b0.w / 2;
                const mid1x = b1.x + b1.w / 2;
                const mid2x = b2.x + b2.w / 2;

                // Flechas: izquierda -> derecha, y ambas hacia abajo a la caja transversal
                const arrows = [
                  solid(b0.x + b0.w, b0.y + b0.h / 2, b1.x, b1.y + b1.h / 2, "lr"),
                  // Bajadas rectas en vertical
                  solid(mid0x, b0.y + b0.h, mid0x, b2.y, "d0"),
                  solid(mid1x, b1.y + b1.h, mid1x, b2.y, "d1"),
                ];

                const renderBox = ({ title, x, y, w, h }: (typeof boxes)[number]) => {
                  const cap = capFor(title);
                  if (!cap) return null;
                  const active = openId === cap.id;
                  const onToggle = () => setOpenId((prev) => (prev === cap.id ? null : cap.id));
                  const isTop = title === "Análisis de Emisiones y Escenarios" || title === "Gestión de Riesgos Climáticos";
                  const labelLines =
                    title === "Análisis de Emisiones y Escenarios"
                      ? ["Análisis de Emisiones", "y escenarios"]
                      : title === "Gestión de Riesgos Climáticos"
                        ? ["Gestión de Riesgos", "Climáticos"]
                        : ["Medición de impactos y PAIs"];
                  const lineHeight = 18;
                  const logoHref =
                    title === "Análisis de Emisiones y Escenarios"
                      ? assetUrl("/logos/alquid-net-zero.png")
                      : title === "Gestión de Riesgos Climáticos"
                        ? assetUrl("/logos/climate-x.png")
                        : null;
                  return (
                    <g
                      key={cap.id}
                      role="button"
                      tabIndex={0}
                      onClick={onToggle}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          onToggle();
                        }
                      }}
                      style={{ cursor: "pointer", outline: "none" }}
                      aria-label={`Ver detalle: ${cap.title}`}
                    >
                      <rect
                        x={x}
                        y={y}
                        width={w}
                        height={h}
                        rx={0}
                        fill={active ? "url(#ccBoxActive)" : "url(#ccBoxIdle)"}
                        stroke={active ? `rgb(${accentRgb} / 0.75)` : "rgb(71 85 105 / 0.85)"}
                        strokeWidth={1.25}
                      />
                      {isTop ? (
                        <>
                          <text
                            x={x + 26}
                            y={y + 20}
                            textAnchor="start"
                            fill={active ? `rgb(${activeTextRgb} / 0.95)` : "rgb(226 232 240)"}
                            fontSize={16}
                            fontWeight={700}
                            dominantBaseline="hanging"
                          >
                            {labelLines.length === 1 ? (
                              labelLines[0]
                            ) : (
                              <>
                                <tspan x={x + 26} dy={0}>
                                  {labelLines[0]}
                                </tspan>
                                <tspan x={x + 26} dy={lineHeight}>
                                  {labelLines[1]}
                                </tspan>
                              </>
                            )}
                          </text>
                          {logoHref ? (
                            (() => {
                              const STICK_W = 132;
                              const STICK_H = 50;
                              // Dentro de la caja principal, pero un poco más hacia el centro
                              const INSET_X = 24;
                              const INSET_Y = 18;
                              const stickX = x + w - STICK_W - INSET_X;
                              const stickY = y + h - STICK_H - INSET_Y;
                              return (
                                <g>
                                  <rect
                                    x={stickX}
                                    y={stickY}
                                    width={STICK_W}
                                    height={STICK_H}
                                    rx={12}
                                    // Estilo “NFQ”: fondo blanco + borde suave
                                    fill="rgb(255 255 255)"
                                    stroke="rgb(226 232 240)"
                                    strokeWidth={1}
                                  />
                                  <image
                                    href={logoHref}
                                    x={stickX + 8}
                                    y={stickY + 7}
                                    width={STICK_W - 16}
                                    height={STICK_H - 14}
                                    preserveAspectRatio="xMidYMid meet"
                                  />
                                </g>
                              );
                            })()
                          ) : null}
                        </>
                      ) : (
                        <text
                          x={x + w / 2}
                          y={y + h / 2}
                          textAnchor="middle"
                          fill={active ? `rgb(${activeTextRgb} / 0.95)` : "rgb(226 232 240)"}
                          fontSize={16}
                          fontWeight={700}
                          dominantBaseline="middle"
                        >
                          {labelLines.length === 1 ? (
                            labelLines[0]
                          ) : (
                            <>
                              <tspan x={x + w / 2} dy={-lineHeight / 2}>
                                {labelLines[0]}
                              </tspan>
                              <tspan x={x + w / 2} dy={lineHeight}>
                                {labelLines[1]}
                              </tspan>
                            </>
                          )}
                        </text>
                      )}
                    </g>
                  );
                };

                return [...arrows, ...boxes.map(renderBox)];
              })()}
            </svg>
          </div>

          <div className="rounded-2xl border border-slate-700/80 bg-slate-950/30 p-4 sm:p-5 min-h-[14rem]">
            {selected ? (
              <>
                <div className="text-sm font-semibold text-amber-400 mb-3">{selected.title}</div>
                <p className="text-sm text-slate-300 leading-relaxed">{selected.body}</p>
                {selected.title === "Análisis de Emisiones y Escenarios" ? (
                  <div className="mt-4 flex items-center justify-between gap-4">
                    <a
                      href="https://www.alquid.io/solution/net-zero"
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-md px-3 py-1.5 bg-emerald-500 text-slate-900 hover:bg-emerald-400 font-semibold transition-colors text-[11px] leading-tight"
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
                  </div>
                ) : selected.title === "Gestión de Riesgos Climáticos" ? (
                  <div className="mt-4">
                    <a
                      href="https://www.climate-x.com/"
                      target="_blank"
                      rel="noreferrer"
                      className="w-fit inline-flex items-center gap-2 rounded-md px-3 py-1.5 bg-emerald-500 text-slate-900 hover:bg-emerald-400 font-semibold transition-colors text-[11px] leading-tight"
                    >
                      Descubre a nuestro partner CLIMATE X
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden />
                    </a>
                  </div>
                ) : null}
              </>
            ) : (
              <div className="text-sm text-slate-500">Selecciona una caja para ver el detalle.</div>
            )}
          </div>
        </div>
      </div>
    );
  }

  return null;
}

