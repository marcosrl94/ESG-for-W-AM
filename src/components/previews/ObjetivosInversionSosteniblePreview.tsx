function CellIcon({ ok }: { ok: boolean | null }) {
  if (ok == null) {
    return <span className="text-slate-500">…</span>;
  }
  return ok ? (
    <span className="text-emerald-300 font-semibold">✓</span>
  ) : (
    <span className="text-slate-600 font-semibold">×</span>
  );
}

type Row = {
  product: string;
  banco1: boolean;
  banco2: boolean;
  banco3: boolean;
};

const ROWS: Row[] = [
  { product: "Fondos", banco1: true, banco2: true, banco3: true },
  { product: "Carteras de gestión discrecional (GDC)", banco1: true, banco2: true, banco3: true },
  { product: "Unit Linked", banco1: true, banco2: false, banco3: false },
  { product: "Activos no cotizados", banco1: true, banco2: false, banco3: false },
  { product: "Bonos y Acciones", banco1: true, banco2: true, banco3: false },
];

export function ObjetivosInversionSosteniblePreview() {
  return (
    <figure className="overflow-hidden rounded-xl border border-slate-600/90 bg-slate-900/50 shadow-lg shadow-black/15 ring-1 ring-white/5">
      <figcaption className="border-b border-slate-700/80 bg-slate-800/90 px-2.5 py-1.5">
        <span className="text-[9px] font-semibold uppercase tracking-wider text-amber-500/90">Preview</span>
        <p className="text-[11px] text-slate-300 mt-0.5 leading-snug">Benchmark Inversión Sostenible — por producto</p>
      </figcaption>

      <div className="p-2.5 sm:p-3">
        <div className="rounded-md border border-slate-700/70 bg-[#091a34] p-2.5">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[30rem] text-[11px] leading-tight">
              <thead>
                <tr className="text-slate-300">
                  <th className="px-2 py-2 text-left font-semibold">Producto</th>
                  <th className="px-2 py-2 text-center font-semibold whitespace-nowrap">Banco 1</th>
                  <th className="px-2 py-2 text-center font-semibold whitespace-nowrap">Banco 2</th>
                  <th className="px-2 py-2 text-center font-semibold whitespace-nowrap">Banco 3</th>
                  <th className="px-2 py-2 text-center font-semibold text-slate-500 whitespace-nowrap">…</th>
                </tr>
              </thead>
              <tbody>
                {ROWS.map((r, i) => (
                  <tr key={r.product} className={i % 2 === 0 ? "bg-slate-950/20" : "bg-slate-950/10"}>
                    <td className="px-2 py-2 text-slate-200 whitespace-nowrap border-t border-slate-700/50">
                      {r.product}
                    </td>
                    <td className="px-2 py-2 text-center border-t border-slate-700/50">
                      <CellIcon ok={r.banco1} />
                    </td>
                    <td className="px-2 py-2 text-center border-t border-slate-700/50">
                      <CellIcon ok={r.banco2} />
                    </td>
                    <td className="px-2 py-2 text-center border-t border-slate-700/50">
                      <CellIcon ok={r.banco3} />
                    </td>
                    <td className="px-2 py-2 text-center border-t border-slate-700/50">
                      <CellIcon ok={null} />
                    </td>
                  </tr>
                ))}

                {/* indicate more rows */}
                <tr className="bg-slate-950/10">
                  <td className="px-2 py-2 text-slate-500 border-t border-slate-700/50">…</td>
                  <td className="px-2 py-2 text-center text-slate-500 border-t border-slate-700/50">…</td>
                  <td className="px-2 py-2 text-center text-slate-500 border-t border-slate-700/50">…</td>
                  <td className="px-2 py-2 text-center text-slate-500 border-t border-slate-700/50">…</td>
                  <td className="px-2 py-2 text-center text-slate-500 border-t border-slate-700/50">…</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </figure>
  );
}

