import { Button } from "./ui/button";
import { ArrowRight } from "lucide-react";

const HERO_COPY = {
  servicios: {
    title: "Nuestros servicios",
    accent: "ESG & Sustainable Finance",
    description:
      "Diseñamos e implementamos mandatos end-to-end para banca, gestoras y grandes corporaciones: política y marcos de financiación sostenible, métricas y riesgo climático, reporting CSRD/EINF y distribución MiFID/SFDR —con datos, modelos e IA como capa transversal.",
    cta: "Descubrir capacidades",
  },
  equipo: {
    title: "Nuestro equipo",
    accent: "Talento senior, visión global",
    description:
      "Profesionales multidisciplinares que unen regulación, riesgo, tecnología y negocio para traducir la sostenibilidad en decisiones ejecutables en la cúpula y en las áreas de origen.",
    cta: "Ver alcance y footprint",
  },
} as const;

type HeroVariant = keyof typeof HERO_COPY;

type HeroProps = {
  variant: HeroVariant;
  onCtaClick?: () => void;
};

export function Hero({ variant, onCtaClick }: HeroProps) {
  const copy = HERO_COPY[variant];

  return (
    <section className="relative overflow-hidden bg-slate-900 text-white py-24 lg:py-32">
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop')] bg-cover bg-center opacity-10 mix-blend-overlay"></div>
      <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/95 to-slate-800/80"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl">
          <p className="text-sm font-medium uppercase tracking-widest text-amber-500/90 mb-3">Nfq Advisory</p>
          <h1 className="text-5xl lg:text-7xl font-bold tracking-tight mb-6">
            {copy.title}
            <span className="block text-amber-500 mt-2 text-4xl lg:text-6xl">{copy.accent}</span>
          </h1>
          <p className="text-xl lg:text-2xl text-slate-300 mb-10 max-w-2xl leading-relaxed">{copy.description}</p>
          <div className="flex flex-wrap gap-4">
            <Button
              type="button"
              size="lg"
              className="bg-amber-500 text-slate-900 hover:bg-amber-400 font-semibold"
              onClick={() => onCtaClick?.()}
            >
              {copy.cta}
              <ArrowRight className="ml-2 w-5 h-5" aria-hidden />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
