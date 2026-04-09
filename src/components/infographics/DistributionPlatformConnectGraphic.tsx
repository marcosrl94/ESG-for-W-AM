/**
 * Infografía genérica: capa de conectividad entre gestores y red de distribución,
 * con módulo de construcción de cartera ESG (referencia de arquetipo, sin marca).
 */
export function DistributionPlatformConnectGraphic() {
  return (
    <figure
      className="mt-4 overflow-hidden rounded-xl border border-slate-700/70 bg-gradient-to-br from-slate-900/90 via-slate-950 to-slate-900 p-3 sm:p-4 ring-1 ring-white/[0.04]"
      aria-label="Esquema: gestores, capa Connect, red de distribución y constructor de cartera ESG"
    >
      <svg viewBox="0 0 440 200" className="w-full h-auto max-h-[14rem] text-slate-300" role="img" aria-hidden>
        <defs>
          <linearGradient id="hubGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="rgb(245 158 11 / 0.25)" />
            <stop offset="100%" stopColor="rgb(15 23 42 / 0.9)" />
          </linearGradient>
        </defs>

        {/* Gestores */}
        <rect x="8" y="68" width="88" height="64" rx="10" fill="rgb(30 41 59 / 0.85)" stroke="rgb(71 85 105 / 0.9)" strokeWidth="1" />
        <text x="52" y="92" textAnchor="middle" fill="rgb(251 191 36)" fontSize="10" fontWeight="600">
          Gestores
        </text>
        <text x="52" y="108" textAnchor="middle" fill="rgb(148 163 184)" fontSize="8">
          AM · datos fondo
        </text>
        <text x="52" y="122" textAnchor="middle" fill="rgb(148 163 184)" fontSize="8">
          reglas ESG
        </text>

        {/* Líneas a hub */}
        <path
          d="M96 100 H 130"
          fill="none"
          stroke="rgb(245 158 11 / 0.45)"
          strokeWidth="1.5"
          strokeDasharray="3 2"
        />

        {/* Hub Connect */}
        <rect x="132" y="52" width="116" height="96" rx="14" fill="url(#hubGrad)" stroke="rgb(245 158 11 / 0.35)" strokeWidth="1.25" />
        <text x="190" y="78" textAnchor="middle" fill="rgb(251 191 36)" fontSize="11" fontWeight="700">
          Capa Connect
        </text>
        <text x="190" y="94" textAnchor="middle" fill="rgb(148 163 184)" fontSize="8">
          conectividad · catálogo
        </text>
        <circle cx="190" cy="118" r="18" fill="rgb(15 23 42 / 0.95)" stroke="rgb(245 158 11 / 0.4)" strokeWidth="1" />
        <text x="190" y="122" textAnchor="middle" fill="rgb(226 232 240)" fontSize="9" fontWeight="600">
          ESG
        </text>

        {/* A distribución */}
        <path
          d="M248 100 H 282"
          fill="none"
          stroke="rgb(245 158 11 / 0.45)"
          strokeWidth="1.5"
          strokeDasharray="3 2"
        />

        {/* Red distribución */}
        <rect x="284" y="68" width="88" height="64" rx="10" fill="rgb(30 41 59 / 0.85)" stroke="rgb(71 85 105 / 0.9)" strokeWidth="1" />
        <text x="328" y="92" textAnchor="middle" fill="rgb(251 191 36)" fontSize="10" fontWeight="600">
          Distribución
        </text>
        <text x="328" y="108" textAnchor="middle" fill="rgb(148 163 184)" fontSize="8">
          redes · asesoramiento
        </text>
        <text x="328" y="122" textAnchor="middle" fill="rgb(148 163 184)" fontSize="8">
          oficinas
        </text>

        {/* Carrera ESG builder - bajo el hub */}
        <path
          d="M190 148 V 162"
          fill="none"
          stroke="rgb(52 211 153 / 0.5)"
          strokeWidth="1.5"
        />
        <rect x="118" y="164" width="144" height="32" rx="8" fill="rgb(15 23 42 / 0.95)" stroke="rgb(52 211 153 / 0.35)" strokeWidth="1" />
        <text x="190" y="183" textAnchor="middle" fill="rgb(52 211 153 / 0.95)" fontSize="9" fontWeight="600">
          Constructor cartera ESG
        </text>
        <text x="190" y="194" textAnchor="middle" fill="rgb(148 163 184)" fontSize="7">
          propuestas · transición · misma trazabilidad
        </text>
      </svg>
      <figcaption className="mt-2 text-center text-[10px] text-slate-500 leading-snug">
        Arquetipo de arquitectura en plataforma de distribución: referencia interna, sin identificación de cliente.
      </figcaption>
    </figure>
  );
}
