/**
 * Preview de datos para la vista estándar de Helena VDC.
 *
 * Muestra una tabla inspirada en el agregado por fondo de la plataforma (estilo
 * exportación ESG) con datos ficticios. Las columnas se corresponden con las
 * pedidas (des_fund_name, aum_fnd_crncy, cod_rtg_, fund_esg_avg_rtg_msci,
 * environmental/social/governance_score_portfolio, carbon_intensity_123_corp_portfolio).
 * La última fila y la última columna son puntos suspensivos para dar a entender
 * que hay más filas y columnas.
 */

type Row = {
  des_fund_name: string;
  aum_fnd_crncy: number;
  cod_rtg_: "A" | "B" | "C";
  fund_esg_avg_rtg_msci: "AAA" | "AA" | "A" | "BBB" | "BB" | "B" | "CCC";
  environmental_score_portfolio: number;
  social_score_portfolio: number;
  governance_score_portfolio: number;
  carbon_intensity_123_corp_portfolio: number;
};

const ROWS: Row[] = [
  {
    des_fund_name: "Cartera Patrimonios Descentralizada Alfa",
    aum_fnd_crncy: 7_299_494_535.16,
    cod_rtg_: "B",
    fund_esg_avg_rtg_msci: "A",
    environmental_score_portfolio: 6.47,
    social_score_portfolio: 5.56,
    governance_score_portfolio: 6.22,
    carbon_intensity_123_corp_portfolio: 1579.46,
  },
  {
    des_fund_name: "Olmo Valores Mobiliarios SICAV, S.A.",
    aum_fnd_crncy: 14_153_803.62,
    cod_rtg_: "B",
    fund_esg_avg_rtg_msci: "A",
    environmental_score_portfolio: 6.18,
    social_score_portfolio: 5.22,
    governance_score_portfolio: 5.83,
    carbon_intensity_123_corp_portfolio: 716.26,
  },
  {
    des_fund_name: "Roble Cartera Diversificada SICAV, S.A.",
    aum_fnd_crncy: 15_741_985.66,
    cod_rtg_: "B",
    fund_esg_avg_rtg_msci: "A",
    environmental_score_portfolio: 6.14,
    social_score_portfolio: 5.51,
    governance_score_portfolio: 6.15,
    carbon_intensity_123_corp_portfolio: 1370.98,
  },
  {
    des_fund_name: "Ibex Selección Mixta, FI",
    aum_fnd_crncy: 28_612_475.30,
    cod_rtg_: "A",
    fund_esg_avg_rtg_msci: "AA",
    environmental_score_portfolio: 6.92,
    social_score_portfolio: 5.94,
    governance_score_portfolio: 6.48,
    carbon_intensity_123_corp_portfolio: 512.11,
  },
  {
    des_fund_name: "Alfa Crédito Europa, FI",
    aum_fnd_crncy: 35_446_694.39,
    cod_rtg_: "B",
    fund_esg_avg_rtg_msci: "A",
    environmental_score_portfolio: 5.84,
    social_score_portfolio: 5.02,
    governance_score_portfolio: 5.97,
    carbon_intensity_123_corp_portfolio: 179.51,
  },
];

function formatAum(n: number): string {
  return n.toLocaleString("es-ES", { maximumFractionDigits: 2, minimumFractionDigits: 2 });
}

function formatScore(n: number): string {
  return n.toLocaleString("es-ES", { maximumFractionDigits: 2, minimumFractionDigits: 2 });
}

function formatCarbon(n: number): string {
  return n.toLocaleString("es-ES", { maximumFractionDigits: 2, minimumFractionDigits: 2 });
}

const HEADERS: { key: keyof Row; label: string; align?: "left" | "right" }[] = [
  { key: "des_fund_name", label: "des_fund_name", align: "left" },
  { key: "aum_fnd_crncy", label: "aum_fnd_crncy", align: "right" },
  { key: "cod_rtg_", label: "cod_rtg_", align: "left" },
  { key: "fund_esg_avg_rtg_msci", label: "fund_esg_avg_rtg_msci", align: "left" },
  { key: "environmental_score_portfolio", label: "environmental_score_portfolio", align: "right" },
  { key: "social_score_portfolio", label: "social_score_portfolio", align: "right" },
  { key: "governance_score_portfolio", label: "governance_score_portfolio", align: "right" },
  { key: "carbon_intensity_123_corp_portfolio", label: "carbon_intensity_123_corp_portfolio", align: "right" },
];

export function HelenaDataTablePreview() {
  return (
    <figure className="overflow-hidden rounded-xl border border-slate-600/90 bg-slate-900/50 shadow-lg shadow-black/15 ring-1 ring-white/5">
      <figcaption className="border-b border-slate-700/80 bg-slate-800/90 px-3 py-2">
        <span className="text-[10px] font-semibold uppercase tracking-wider text-amber-500/90">
          Preview
        </span>
        <p className="text-xs text-slate-300 mt-0.5 leading-snug">
          Agregaciones por fondo — extracto Helena (datos ilustrativos)
        </p>
      </figcaption>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[44rem] text-[10px] leading-tight">
          <thead>
            <tr className="bg-slate-800/60">
              {HEADERS.map((h) => (
                <th
                  key={h.key as string}
                  className={`px-2 py-1.5 font-mono text-[9px] font-semibold uppercase tracking-tight text-slate-400 border-b border-slate-700/80 whitespace-nowrap ${
                    h.align === "right" ? "text-right" : "text-left"
                  }`}
                >
                  {h.label}
                </th>
              ))}
              <th
                className="px-2 py-1.5 text-center text-slate-500 border-b border-slate-700/80"
                aria-label="Más columnas"
              >
                …
              </th>
            </tr>
          </thead>
          <tbody>
            {ROWS.map((r, i) => (
              <tr
                key={i}
                className={i % 2 === 0 ? "bg-slate-900/30" : "bg-slate-900/10"}
              >
                <td className="px-2 py-1.5 text-slate-200 whitespace-nowrap border-b border-slate-800/60">
                  {r.des_fund_name}
                </td>
                <td className="px-2 py-1.5 text-right text-slate-300 tabular-nums whitespace-nowrap border-b border-slate-800/60">
                  {formatAum(r.aum_fnd_crncy)}
                </td>
                <td className="px-2 py-1.5 text-slate-300 border-b border-slate-800/60">
                  {r.cod_rtg_}
                </td>
                <td className="px-2 py-1.5 text-slate-300 border-b border-slate-800/60">
                  {r.fund_esg_avg_rtg_msci}
                </td>
                <td className="px-2 py-1.5 text-right text-slate-300 tabular-nums border-b border-slate-800/60">
                  {formatScore(r.environmental_score_portfolio)}
                </td>
                <td className="px-2 py-1.5 text-right text-slate-300 tabular-nums border-b border-slate-800/60">
                  {formatScore(r.social_score_portfolio)}
                </td>
                <td className="px-2 py-1.5 text-right text-slate-300 tabular-nums border-b border-slate-800/60">
                  {formatScore(r.governance_score_portfolio)}
                </td>
                <td className="px-2 py-1.5 text-right text-slate-300 tabular-nums border-b border-slate-800/60">
                  {formatCarbon(r.carbon_intensity_123_corp_portfolio)}
                </td>
                <td className="px-2 py-1.5 text-center text-slate-500 border-b border-slate-800/60">
                  …
                </td>
              </tr>
            ))}
            <tr>
              {HEADERS.map((h) => (
                <td
                  key={h.key as string}
                  className={`px-2 py-1.5 text-slate-500 ${
                    h.align === "right" ? "text-right" : "text-left"
                  }`}
                >
                  …
                </td>
              ))}
              <td className="px-2 py-1.5 text-center text-slate-500">…</td>
            </tr>
          </tbody>
        </table>
      </div>
    </figure>
  );
}
