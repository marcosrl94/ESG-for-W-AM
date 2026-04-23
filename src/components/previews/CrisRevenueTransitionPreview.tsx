export function CrisRevenueTransitionPreview() {
  return (
    <figure className="overflow-hidden rounded-xl border border-slate-600/90 bg-slate-900/50 shadow-lg shadow-black/15 ring-1 ring-white/5">
      <figcaption className="border-b border-slate-700/80 bg-slate-800/90 px-2.5 py-1.5">
        <span className="text-[9px] font-semibold uppercase tracking-wider text-amber-500/90">Preview</span>
        <p className="text-[11px] text-slate-300 mt-0.5 leading-snug">
          Análisis Revenue Cliente — Riesgo de Transición
        </p>
      </figcaption>

      <div className="p-2.5 sm:p-3">
        <div className="rounded-md border border-slate-700/70 bg-[#091a34] p-2.5">
          <svg viewBox="0 0 920 360" className="w-full h-auto text-slate-300" aria-hidden>
            {/* Left block: revenue share + business segments */}
            <g transform="translate(10,38)">
              {/* Company label (solo texto) */}
              <text
                x="56"
                y="141"
                textAnchor="middle"
                className="fill-slate-200 text-[24px] font-sans"
                fontWeight="700"
                transform="rotate(-90 56 141)"
              >
                Company X
              </text>

              {/* Revenue share bar (stacked) — verde h=54, ámbar h=104, rojo h=70 */}
              <g transform="translate(118,20)">
                {/* 23% green */}
                <rect x="0" y="0" width="38" height="54" rx="6" fill="#22c55e" opacity="0.85" />
                <text x="19" y="32" textAnchor="middle" className="fill-slate-950 text-[14px] font-sans" fontWeight="800">
                  23%
                </text>
                {/* 49% amber */}
                <rect x="0" y="60" width="38" height="104" rx="6" fill="#f59e0b" opacity="0.9" />
                <text x="19" y="116" textAnchor="middle" className="fill-slate-950 text-[14px] font-sans" fontWeight="800">
                  49%
                </text>
                {/* 28% red */}
                <rect x="0" y="170" width="38" height="70" rx="6" fill="#ef4444" opacity="0.85" />
                <text x="19" y="210" textAnchor="middle" className="fill-slate-950 text-[14px] font-sans" fontWeight="800">
                  28%
                </text>
              </g>

              {/* Business segment boxes */}
              <g transform="translate(168,20)">
                {/* Telecom (23%) */}
                <rect x="0" y="0" width="172" height="54" rx="6" className="fill-emerald-500/15 stroke-emerald-500/35" />
                <text x="86" y="34" textAnchor="middle" className="fill-emerald-200 text-[18px] font-sans" fontWeight="700">
                  Telecom
                </text>
                {/* Solar (49%) */}
                <rect x="0" y="60" width="172" height="104" rx="6" className="fill-amber-500/15 stroke-amber-500/35" />
                <text x="86" y="120" textAnchor="middle" className="fill-amber-200 text-[18px] font-sans" fontWeight="700">
                  Solar PV
                </text>
                {/* Cement (28%) */}
                <rect x="0" y="170" width="172" height="70" rx="6" className="fill-rose-500/15 stroke-rose-500/35" />
                <text x="86" y="212" textAnchor="middle" className="fill-rose-200 text-[18px] font-sans" fontWeight="700">
                  Cement
                </text>
              </g>

              {/* Segment type labels */}
              <g transform="translate(350,20)">
                <rect x="0" y="0" width="158" height="54" rx="6" className="fill-emerald-500/10 stroke-emerald-500/30" />
                <text x="79" y="24" textAnchor="middle" className="fill-emerald-200 text-[17px] font-sans" fontWeight="700">
                  Non-Transition-
                </text>
                <text x="79" y="44" textAnchor="middle" className="fill-emerald-200 text-[17px] font-sans" fontWeight="700">
                  Linked Segment
                </text>

                <rect x="0" y="60" width="158" height="104" rx="6" className="fill-amber-500/10 stroke-amber-500/30" />
                <text x="79" y="116" textAnchor="middle" className="fill-amber-200 text-[17px] font-sans" fontWeight="700">
                  Transition-Linked
                </text>
                <text x="79" y="138" textAnchor="middle" className="fill-amber-200 text-[17px] font-sans" fontWeight="700">
                  Segment
                </text>

                <rect x="0" y="170" width="158" height="70" rx="6" className="fill-rose-500/10 stroke-rose-500/30" />
                <text x="79" y="198" textAnchor="middle" className="fill-rose-200 text-[17px] font-sans" fontWeight="700">
                  <tspan x="79" dy="0">Transition-Linked</tspan>
                  <tspan x="79" dy="20">Segment</tspan>
                </text>
              </g>

            </g>

            {/* Right: solo gráfico rojo (downside demand) saliendo de Transition-Linked Segment */}
            <g>
              {/* connector from Transition-Linked Segment box (col segment type) */}
              <path
                d="M 518 228 C 560 228, 560 210, 590 210"
                stroke="#ef4444"
                strokeWidth="2"
                fill="none"
                opacity="0.85"
              />
              <circle cx="590" cy="210" r="3" fill="#ef4444" />

              <g transform="translate(600,120)">
                <rect x="0" y="0" width="310" height="190" rx="12" className="fill-slate-950/20 stroke-rose-500/35" />
                <text x="14" y="28" className="fill-slate-200 text-[20px] font-sans" fontWeight="900">
                  Downside demand
                </text>
                <text x="14" y="52" className="fill-slate-300 text-[16px] font-sans" fontWeight="700">
                  <tspan x="14" dy="0">Expected to decrease</tspan>
                  <tspan x="14" dy="18">with decarbonisation</tspan>
                </text>

                {/* axes */}
                <line x1="22" y1="166" x2="292" y2="166" stroke="#334155" strokeWidth="1.2" />
                <line x1="22" y1="94" x2="22" y2="166" stroke="#334155" strokeWidth="1.2" />

                {/* red trajectories */}
                <path
                  d="M 30 114 L 102 126 L 176 138 L 248 150 L 288 158"
                  stroke="#ef4444"
                  strokeWidth="3"
                  fill="none"
                  opacity="0.95"
                />
                <path
                  d="M 30 122 L 102 144 L 176 156 L 248 164 L 288 166"
                  stroke="#ef4444"
                  strokeWidth="3"
                  fill="none"
                  opacity="0.55"
                  strokeDasharray="6 5"
                />
              </g>
            </g>
          </svg>
        </div>
      </div>
    </figure>
  );
}

