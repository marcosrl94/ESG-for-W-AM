export function MifidDecisionTreePreview() {
  const colX = { c1: 30, c2: 210, c3: 390, c4: 580 };
  const colW = { c1: 160, c2: 160, c3: 160, c4: 370 };
  const headerY = 10;
  const headerH = 112;
  const rowYs = [140, 256, 372];
  const rowH = 104;

  const headerBoxCls = "fill-amber-500/15 stroke-amber-500/45";
  const textBoxCls = "fill-sky-500/15 stroke-sky-500/45";

  const OkBox = ({ x, y }: { x: number; y: number }) => (
    <g>
      <rect x={x} y={y} width={90} height={54} rx={4} className="fill-emerald-500/85 stroke-emerald-400/60" strokeWidth={1} />
      <text
        x={x + 45}
        y={y + 27}
        textAnchor="middle"
        dominantBaseline="middle"
        className="fill-slate-950 text-[18px] font-sans"
        fontWeight="800"
      >
        OK
      </text>
    </g>
  );

  const NokBox = ({ x, y }: { x: number; y: number }) => (
    <g>
      <rect x={x} y={y} width={90} height={54} rx={4} className="fill-rose-500/85 stroke-rose-400/60" strokeWidth={1} />
      <text
        x={x + 45}
        y={y + 27}
        textAnchor="middle"
        dominantBaseline="middle"
        className="fill-slate-950 text-[18px] font-sans"
        fontWeight="800"
      >
        NOK
      </text>
    </g>
  );

  const centerOfCol = (x: number, w: number) => x + w / 2;
  const rowMid = (y: number) => y + rowH / 2;

  const arrow = (fromX: number, fromY: number, toX: number, toY: number, key: string) => (
    <g key={key}>
      <line
        x1={fromX}
        y1={fromY}
        x2={toX - 8}
        y2={toY}
        stroke="#60a5fa"
        strokeWidth={2.4}
        opacity={0.9}
      />
      <polygon
        points={`${toX},${toY} ${toX - 10},${toY - 5} ${toX - 10},${toY + 5}`}
        fill="#60a5fa"
        opacity={0.95}
      />
    </g>
  );

  const cellCenter = (colKey: keyof typeof colX) => centerOfCol(colX[colKey], colW[colKey]);

  return (
    <figure className="overflow-hidden rounded-xl border border-slate-600/90 bg-slate-900/50 shadow-lg shadow-black/15 ring-1 ring-white/5">
      <figcaption className="border-b border-slate-700/80 bg-slate-800/90 px-2.5 py-1.5">
        <span className="text-[9px] font-semibold uppercase tracking-wider text-amber-500/90">Preview</span>
        <p className="text-[11px] text-slate-300 mt-0.5 leading-snug">
          Árbol de decisión MiFID ESG
        </p>
      </figcaption>

      <div className="p-2.5 sm:p-3">
        <div className="rounded-md border border-slate-700/70 bg-[#091a34] p-3">
          <svg viewBox="0 0 980 496" className="w-full h-auto text-slate-300" aria-hidden>
            {/* Column headers */}
            <g>
              <rect
                x={colX.c1}
                y={headerY}
                width={colW.c1}
                height={headerH}
                rx={6}
                className={headerBoxCls}
                strokeWidth={1}
              />
              <text
                x={cellCenter("c1")}
                y={headerY + headerH / 2}
                textAnchor="middle"
                dominantBaseline="middle"
                className="fill-slate-100 text-[21px] font-sans"
                fontWeight="700"
              >
                <tspan x={cellCenter("c1")} dy="-26">Comprobación</tspan>
                <tspan x={cellCenter("c1")} dy="26">del perfil ESG</tspan>
                <tspan x={cellCenter("c1")} dy="26">del cliente</tspan>
              </text>

              <rect
                x={colX.c2}
                y={headerY}
                width={colW.c2}
                height={headerH}
                rx={6}
                className={headerBoxCls}
                strokeWidth={1}
              />
              <text
                x={cellCenter("c2")}
                y={headerY + headerH / 2}
                textAnchor="middle"
                dominantBaseline="middle"
                className="fill-slate-100 text-[21px] font-sans"
                fontWeight="700"
              >
                <tspan x={cellCenter("c2")} dy="-26">Controles de</tspan>
                <tspan x={cellCenter("c2")} dy="26">sostenibilidad</tspan>
                <tspan x={cellCenter("c2")} dy="26">ex ante</tspan>
              </text>

              <rect
                x={colX.c3}
                y={headerY}
                width={colW.c3}
                height={headerH}
                rx={6}
                className={headerBoxCls}
                strokeWidth={1}
              />
              <text
                x={cellCenter("c3")}
                y={headerY + headerH / 2}
                textAnchor="middle"
                dominantBaseline="middle"
                className="fill-slate-100 text-[21px] font-sans"
                fontWeight="700"
              >
                <tspan x={cellCenter("c3")} dy="-26">Controles de</tspan>
                <tspan x={cellCenter("c3")} dy="26">sostenibilidad</tspan>
                <tspan x={cellCenter("c3")} dy="26">ex post</tspan>
              </text>

              <rect
                x={colX.c4}
                y={headerY}
                width={colW.c4}
                height={headerH}
                rx={6}
                className="fill-slate-700/40 stroke-slate-500/50"
                strokeWidth={1}
              />
              <text
                x={cellCenter("c4")}
                y={headerY + headerH / 2}
                textAnchor="middle"
                dominantBaseline="middle"
                className="fill-slate-100 text-[21px] font-sans"
                fontWeight="700"
              >
                <tspan x={cellCenter("c4")} dy="-13">Declaración previa a la negociación</tspan>
                <tspan x={cellCenter("c4")} dy="28">o RM Action</tspan>
              </text>
            </g>

            {/* Row 1: NOK, -, -, Texto 1 */}
            <g>
              <NokBox x={cellCenter("c1") - 45} y={rowMid(rowYs[0]) - 27} />
              <rect
                x={colX.c4}
                y={rowYs[0]}
                width={colW.c4}
                height={rowH}
                rx={6}
                className={textBoxCls}
                strokeWidth={1}
              />
              <text
                x={colX.c4 + 14}
                y={rowMid(rowYs[0])}
                dominantBaseline="middle"
                className="fill-slate-100 text-[20px] font-sans"
                fontWeight="500"
              >
                <tspan x={colX.c4 + 14} dy="-26">
                  <tspan fontWeight="700">Texto 1:</tspan> “El instrumento es apropiado
                </tspan>
                <tspan x={colX.c4 + 14} dy="26">y está en línea con el perfil de riesgo</tspan>
                <tspan x={colX.c4 + 14} dy="26">de su cuenta.”</tspan>
              </text>
              {arrow(cellCenter("c1") + 45, rowMid(rowYs[0]), colX.c4, rowMid(rowYs[0]), "arrow-1")}
            </g>

            {/* Row 2: OK, OK, OK, Texto 2 */}
            <g>
              <OkBox x={cellCenter("c1") - 45} y={rowMid(rowYs[1]) - 27} />
              <OkBox x={cellCenter("c2") - 45} y={rowMid(rowYs[1]) - 27} />
              <OkBox x={cellCenter("c3") - 45} y={rowMid(rowYs[1]) - 27} />
              <rect
                x={colX.c4}
                y={rowYs[1]}
                width={colW.c4}
                height={rowH}
                rx={6}
                className={textBoxCls}
                strokeWidth={1}
              />
              <text
                x={colX.c4 + 14}
                y={rowMid(rowYs[1])}
                dominantBaseline="middle"
                className="fill-slate-100 text-[20px] font-sans"
                fontWeight="500"
              >
                <tspan x={colX.c4 + 14} dy="-26">
                  <tspan fontWeight="700">Texto 2:</tspan> “Siguiendo este orden, su
                </tspan>
                <tspan x={colX.c4 + 14} dy="26">portfolio sigue cumpliendo con las</tspan>
                <tspan x={colX.c4 + 14} dy="26">preferencias de sostenibilidad.”</tspan>
              </text>
              {arrow(cellCenter("c3") + 45, rowMid(rowYs[1]), colX.c4, rowMid(rowYs[1]), "arrow-2")}
            </g>

            {/* Row 3: OK, NOK, NOK, Texto 3 */}
            <g>
              <OkBox x={cellCenter("c1") - 45} y={rowMid(rowYs[2]) - 27} />
              <NokBox x={cellCenter("c2") - 45} y={rowMid(rowYs[2]) - 27} />
              <NokBox x={cellCenter("c3") - 45} y={rowMid(rowYs[2]) - 27} />
              <rect
                x={colX.c4}
                y={rowYs[2]}
                width={colW.c4}
                height={rowH}
                rx={6}
                className={textBoxCls}
                strokeWidth={1}
              />
              <text
                x={colX.c4 + 14}
                y={rowMid(rowYs[2])}
                dominantBaseline="middle"
                className="fill-slate-100 text-[20px] font-sans"
                fontWeight="500"
              >
                <tspan x={colX.c4 + 14} dy="-39">
                  <tspan fontWeight="700">Texto 3:</tspan> “Dado su perfil inversor y las
                </tspan>
                <tspan x={colX.c4 + 14} dy="26">limitaciones de diversificación, esta</tspan>
                <tspan x={colX.c4 + 14} dy="26">recomendación ya no permite que su</tspan>
                <tspan x={colX.c4 + 14} dy="26">cartera responda a sus preferencias.”</tspan>
              </text>
              {arrow(cellCenter("c3") + 45, rowMid(rowYs[2]), colX.c4, rowMid(rowYs[2]), "arrow-3")}
            </g>
          </svg>
        </div>
      </div>
    </figure>
  );
}
