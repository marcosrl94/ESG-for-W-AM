import { Button } from "./ui/button";
import { ArrowRight } from "lucide-react";

const HERO_COPY = {
  servicios: {
    eyebrow: "NFQ ADVISORY | ASSET MANAGEMENT",
    title: "Sostenibilidad en gestoras,",
    accent: "con reglas en datos y sistemas",
    description:
      "MiFID II/IDD (preferencias e idoneidad), registro y divulgación SFDR en el marco vigente (arts. 8/9, PAIs, periodic disclosure), fichas EET y lectura de la propuesta SFDR 2.0: implantación en maestros de datos, procesos y reporting de fondos y mandatos —con trazabilidad en sistemas, no en documentación aislada.",
    cta: "Ver capacidades en Asset Management",
    secondaryCta: "Ver experiencias representativas",
  },
  equipo: {
    eyebrow: "NFQ ADVISORY | ASSET MANAGEMENT",
    title: "RI, producto y middle office",
    accent: "en el mismo hilo de datos",
    description:
      "Perfiles que integran registro y clasificación de producto (SFDR; marco vigente y preparación ante la evolución del marco normativo), datos de cartera, operaciones y TI: alineación entre compliance, producto y gestión en exclusiones, controles y entregables a distribución.",
    cta: "Ver alcance y relevancia",
    secondaryCta: "Hablar con un experto",
  },
} as const;

type HeroVariant = keyof typeof HERO_COPY;

type HeroProps = {
  variant: HeroVariant;
  onCtaClick?: () => void;
  onSecondaryCtaClick?: () => void;
};

export function Hero({ variant, onCtaClick, onSecondaryCtaClick }: HeroProps) {
  const copy = HERO_COPY[variant];

  return (
    <section className="relative overflow-hidden bg-slate-900 text-white py-24 lg:py-32">
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop')] bg-cover bg-center opacity-10 mix-blend-overlay"></div>
      <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/95 to-slate-800/80"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl">
          <p className="text-sm font-medium uppercase tracking-widest text-amber-500/90 mb-3">{copy.eyebrow}</p>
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
            {onSecondaryCtaClick ? (
              <Button
                type="button"
                size="lg"
                variant="outline"
                className="border-slate-500 text-slate-100 hover:bg-slate-800 hover:text-white"
                onClick={() => onSecondaryCtaClick()}
              >
                {copy.secondaryCta}
              </Button>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
