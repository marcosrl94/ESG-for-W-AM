/**
 * Previews para la vista estándar de ALQUID Net Zero.
 *
 * Se reproducen (en clave ilustrativa) las tres vistas del PPT "Preview Alquid":
 *   1. Cálculo de huella financiada      — barras apiladas por scope + KPIs
 *   2. Forecasting & Scenarios           — escenarios de ejecución con Climate Trees
 *   3. Portfolio alignment               — proyección de intensidad vs. pathway
 */

function FigureShell({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <figure className="overflow-hidden rounded-xl border border-slate-600/90 bg-slate-900/50 shadow-lg shadow-black/15 ring-1 ring-white/5">
      <figcaption className="border-b border-slate-700/80 bg-slate-800/90 px-2.5 py-1.5">
        <span className="text-[9px] font-semibold uppercase tracking-wider text-amber-500/90">
          Preview
        </span>
        <p className="text-[11px] text-slate-300 mt-0.5 leading-snug">{title}</p>
      </figcaption>
      <div className="p-2.5 sm:p-3">{children}</div>
    </figure>
  );
}

/** Preview 2 — Forecasting & Scenarios (réplica de la lámina "Escenarios de ejecución"). */
function ScenariosPreview() {
  // Layout en tres columnas: balance (3) · climático (4) · climate trees (4).
  const W = 420;
  const H = 210;

  const col = {
    balance: { x: 14, color: "#f87171" },
    climatic: { x: 170, color: "#4ade80" },
    tree: { x: 320, color: "#60a5fa" },
  };
  const boxW = 96;
  const boxH = 42;
  const climH = 32;

  // Balance boxes (3) centradas verticalmente en el área útil.
  const balanceStart = 14;
  const balanceGap = 14;
  const balanceY = [
    balanceStart,
    balanceStart + boxH + balanceGap,
    balanceStart + (boxH + balanceGap) * 2,
  ];
  // Climático y Tree (4) alineadas en la misma rejilla.
  const climStart = 8;
  const climGap = 10;
  const climaticY = [
    climStart,
    climStart + climH + climGap,
    climStart + (climH + climGap) * 2,
    climStart + (climH + climGap) * 3,
  ];
  const treeY = climaticY;

  // Conexiones: líneas específicas balance → climático (según PPT reducido).
  const connections: { from: [number, number]; to: [number, number]; color: string }[] = [];
  // balance 1 -> climático 1 y climático 4
  connections.push({
    from: [col.balance.x + boxW, balanceY[0] + boxH / 2],
    to: [col.climatic.x, climaticY[0] + climH / 2],
    color: "#4ade80",
  });
  connections.push({
    from: [col.balance.x + boxW, balanceY[0] + boxH / 2],
    to: [col.climatic.x, climaticY[3] + climH / 2],
    color: "#4ade80",
  });
  // balance 2 -> climático 3
  connections.push({
    from: [col.balance.x + boxW, balanceY[1] + boxH / 2],
    to: [col.climatic.x, climaticY[2] + climH / 2],
    color: "#4ade80",
  });
  // balance 3 -> climático 2
  connections.push({
    from: [col.balance.x + boxW, balanceY[2] + boxH / 2],
    to: [col.climatic.x, climaticY[1] + climH / 2],
    color: "#4ade80",
  });

  // climático -> climate tree (cruzado)
  connections.push({
    from: [col.climatic.x + boxW, climaticY[0] + climH / 2],
    to: [col.tree.x, treeY[1] + climH / 2],
    color: "#60a5fa",
  });
  connections.push({
    from: [col.climatic.x + boxW, climaticY[1] + climH / 2],
    to: [col.tree.x, treeY[2] + climH / 2],
    color: "#60a5fa",
  });
  connections.push({
    from: [col.climatic.x + boxW, climaticY[2] + climH / 2],
    to: [col.tree.x, treeY[3] + climH / 2],
    color: "#60a5fa",
  });
  connections.push({
    from: [col.climatic.x + boxW, climaticY[3] + climH / 2],
    to: [col.tree.x, treeY[0] + climH / 2],
    color: "#60a5fa",
  });

  return (
    <FigureShell title="Forecasting & Scenarios — Escenarios de ejecución">
      <div className="rounded-lg bg-[#091a34] p-2">
        <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto block">
          {/* Connections — Bézier horizontales exactas entre bordes de caja. */}
          {connections.map((c, i) => {
            const midX = (c.from[0] + c.to[0]) / 2;
            const d = `M ${c.from[0]} ${c.from[1]} C ${midX} ${c.from[1]}, ${midX} ${c.to[1]}, ${c.to[0]} ${c.to[1]}`;
            return (
              <path
                key={i}
                d={d}
                stroke={c.color}
                strokeOpacity={0.5}
                strokeWidth={0.6}
                fill="none"
              />
            );
          })}

          {/* Col 1: Escenario de proyección de balance (3 líneas centradas). */}
          {balanceY.map((y, i) => {
            const cx = col.balance.x + boxW / 2;
            const cy = y + boxH / 2;
            return (
              <g key={`b-${i}`}>
                <rect
                  x={col.balance.x}
                  y={y}
                  width={boxW}
                  height={boxH}
                  rx={2}
                  fill="#091a34"
                  stroke={col.balance.color}
                  strokeWidth={1}
                />
                <text
                  x={cx}
                  y={cy - 8}
                  textAnchor="middle"
                  dominantBaseline="middle"
                  fontSize={8}
                  fill={col.balance.color}
                >
                  Escenario de
                </text>
                <text
                  x={cx}
                  y={cy}
                  textAnchor="middle"
                  dominantBaseline="middle"
                  fontSize={8}
                  fill={col.balance.color}
                >
                  proyección de
                </text>
                <text
                  x={cx}
                  y={cy + 8}
                  textAnchor="middle"
                  dominantBaseline="middle"
                  fontSize={8}
                  fill={col.balance.color}
                >
                  balance {i + 1}
                </text>
              </g>
            );
          })}

          {/* Col 2: Escenario climático (2 líneas centradas). */}
          {climaticY.map((y, i) => {
            const cx = col.climatic.x + boxW / 2;
            const cy = y + climH / 2;
            return (
              <g key={`c-${i}`}>
                <rect
                  x={col.climatic.x}
                  y={y}
                  width={boxW}
                  height={climH}
                  rx={2}
                  fill="#091a34"
                  stroke={col.climatic.color}
                  strokeWidth={1}
                />
                <text
                  x={cx}
                  y={cy - 5}
                  textAnchor="middle"
                  dominantBaseline="middle"
                  fontSize={8.5}
                  fill={col.climatic.color}
                >
                  Escenario
                </text>
                <text
                  x={cx}
                  y={cy + 5}
                  textAnchor="middle"
                  dominantBaseline="middle"
                  fontSize={8.5}
                  fill={col.climatic.color}
                >
                  climático {i + 1}
                </text>
              </g>
            );
          })}

          {/* Col 3: Climate tree (2 líneas centradas). */}
          {treeY.map((y, i) => {
            const cx = col.tree.x + boxW / 2;
            const cy = y + climH / 2;
            return (
              <g key={`t-${i}`}>
                <rect
                  x={col.tree.x}
                  y={y}
                  width={boxW}
                  height={climH}
                  rx={2}
                  fill="#091a34"
                  stroke={col.tree.color}
                  strokeWidth={1}
                />
                <text
                  x={cx}
                  y={cy - 5}
                  textAnchor="middle"
                  dominantBaseline="middle"
                  fontSize={8.5}
                  fill={col.tree.color}
                >
                  Climate
                </text>
                <text
                  x={cx}
                  y={cy + 5}
                  textAnchor="middle"
                  dominantBaseline="middle"
                  fontSize={8.5}
                  fill={col.tree.color}
                >
                  tree {i + 1}
                </text>
              </g>
            );
          })}
        </svg>

        <p className="-mt-5 text-[9.5px] leading-snug text-slate-300">
          <span className="text-amber-400 font-semibold">Climate trees:</span> deciden el reparto
          del nuevo negocio generado en los escenarios de balance, sobre ejes que son relevantes
          desde el punto de vista climático.
        </p>
      </div>
    </FigureShell>
  );
}

export function AlquidNetZeroPreviews() {
  return (
    <div className="mx-auto w-full max-w-[34rem] flex flex-col gap-2">
      <ScenariosPreview />
    </div>
  );
}
