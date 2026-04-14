import { ServiciosPillarOfferCard } from "./PillarOffer";

export function Pillars() {
  return (
    <section id="pilares" className="scroll-mt-24 py-20 bg-slate-900 border-t border-slate-800">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center mb-10 max-w-3xl mx-auto">
          <p className="text-[0.65rem] font-semibold uppercase tracking-[0.22em] text-amber-500/90 mb-3">
            Nuestros servicios
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 tracking-tight">
            Pilares, casos de uso y capacidades
          </h2>
          <p className="text-lg text-slate-400 leading-relaxed">
            En NFQ Advisory abordamos tres pilares complementarios —producto, divulgación e impacto— con equipos
            especializados en cada dimensión. La visión global sitúa el conjunto de capacidades; cada pestaña desarrolla
            el detalle y la propuesta de valor para su gestora.
          </p>
        </div>

        <ServiciosPillarOfferCard />
      </div>
    </section>
  );
}
