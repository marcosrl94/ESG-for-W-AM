import { useCallback, useEffect, useRef, useState } from "react";
import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { Pillars } from "./components/Pillars";
import { CasosDeExito } from "./components/CasosDeExito";
import { ContactoExpertos } from "./components/ContactoExpertos";
import { Button } from "./components/ui/button";
import { Menu, X } from "lucide-react";
import { parseCasosHash } from "./lib/casosHash";

type MainTab = "equipo" | "servicios" | "casos" | "contacto";

function initialTabFromHash(): MainTab {
  if (typeof window === "undefined") return "servicios";
  return parseCasosHash().kind !== "none" ? "casos" : "servicios";
}

export default function App() {
  const [activeTab, setActiveTab] = useState<MainTab>(initialTabFromHash);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pendingPilaresScroll = useRef(false);

  const scrollPilaresIntoView = useCallback(() => {
    requestAnimationFrame(() => {
      document.getElementById("pilares")?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }, []);

  const goToServiciosPilares = useCallback(() => {
    if (activeTab === "servicios") {
      scrollPilaresIntoView();
      return;
    }
    pendingPilaresScroll.current = true;
    setActiveTab("servicios");
  }, [activeTab, scrollPilaresIntoView]);

  const scrollEquipoAbout = useCallback(() => {
    requestAnimationFrame(() => {
      document.getElementById("equipo-about")?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }, []);

  useEffect(() => {
    if (activeTab !== "servicios" || !pendingPilaresScroll.current) return;
    pendingPilaresScroll.current = false;
    scrollPilaresIntoView();
  }, [activeTab, scrollPilaresIntoView]);

  /** Enlaces compartidos `#caso/...`: al cambiar el hash, mostrar la pestaña correcta. */
  useEffect(() => {
    const onHashChange = () => {
      if (parseCasosHash().kind !== "none") setActiveTab("casos");
    };
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  const navItems = [
    { id: "equipo", label: "Nuestro equipo" },
    { id: "servicios", label: "Nuestros servicios" },
    { id: "casos", label: "Nuestros casos de éxito" },
    { id: "contacto", label: "Contacto expertos" },
  ] as const;

  return (
    <div className="min-h-screen bg-slate-900 text-slate-50 font-sans selection:bg-amber-500/30 selection:text-white">
      <header className="sticky top-0 z-50 w-full border-b border-slate-800 bg-slate-900/80 backdrop-blur-md">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <button
            type="button"
            className="flex items-center gap-3 min-w-0 cursor-pointer text-left rounded-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500"
            onClick={() => setActiveTab("servicios")}
          >
            <div className="shrink-0 rounded-lg bg-white px-2 py-1.5 shadow-sm shadow-black/20 ring-1 ring-slate-200/90 sm:rounded-xl sm:px-2.5 sm:py-2">
              <img
                src="/nfq-logo.png"
                alt="nfq — Beyond Consulting"
                className="h-7 w-auto max-w-[min(220px,48vw)] object-contain object-left sm:h-9"
                width={938}
                height={499}
                decoding="async"
              />
            </div>
            <span className="font-medium text-sm sm:text-lg tracking-tight text-slate-400 border-l border-slate-700 pl-3 shrink-0 hidden sm:inline">
              ESG Advisory
            </span>
          </button>
          
          <nav className="hidden md:flex items-center gap-6">
            {navItems.map((item) => (
              <button 
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`text-sm font-medium transition-colors hover:text-amber-500 ${activeTab === item.id ? "text-amber-500 border-b-2 border-amber-500 py-5" : "text-slate-400 py-5"}`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="md:hidden">
            <Button variant="ghost" size="icon" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="text-slate-300 hover:text-white hover:bg-slate-800">
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden absolute top-16 left-0 w-full bg-slate-900 border-b border-slate-800 shadow-lg py-4 px-4 flex flex-col gap-4">
            {navItems.map((item) => (
              <button 
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  setIsMobileMenuOpen(false);
                }}
                className={`text-left text-sm font-medium transition-colors hover:text-amber-500 ${activeTab === item.id ? "text-amber-500" : "text-slate-400"}`}
              >
                {item.label}
              </button>
            ))}
          </div>
        )}
      </header>

      <main>
        {activeTab === "equipo" && (
          <div className="animate-in fade-in duration-500">
            <Hero variant="equipo" onCtaClick={scrollEquipoAbout} />
            <About />
          </div>
        )}
        
        {activeTab === "servicios" && (
          <div className="animate-in fade-in duration-500">
            <Hero variant="servicios" onCtaClick={goToServiciosPilares} />
            <Pillars />
          </div>
        )}

        {activeTab === "casos" && (
          <div className="animate-in fade-in duration-500">
            <CasosDeExito />
          </div>
        )}

        {activeTab === "contacto" && (
          <div className="animate-in fade-in duration-500">
            <ContactoExpertos />
          </div>
        )}
      </main>

      <footer className="bg-slate-950 text-slate-400 py-12 border-t border-slate-800">
        <div className="container mx-auto px-4">
          <div className="grid gap-10 md:grid-cols-2 md:gap-12 md:items-center mb-10">
            <div className="flex justify-center md:justify-start px-2">
              <div className="rounded-2xl bg-white px-6 py-4 sm:px-8 sm:py-5 shadow-md shadow-black/25 ring-1 ring-slate-200/80">
                <img
                  src="/nfq-logo.png"
                  alt="nfq — Beyond Consulting"
                  className="h-[4.25rem] w-auto max-w-[min(100%,20rem)] object-contain object-center sm:h-[5rem]"
                  width={938}
                  height={499}
                  decoding="async"
                />
              </div>
            </div>

            <div className="flex flex-col items-center gap-5 sm:flex-row sm:items-start sm:gap-6 md:justify-self-end max-w-xl mx-auto md:max-w-none w-full md:pr-2">
              <img
                src="/martin-sanz.png"
                alt="Retrato de Martín Sanz, socio"
                className="w-28 h-28 sm:w-32 sm:h-32 shrink-0 rounded-xl object-cover object-top shadow-lg ring-1 ring-slate-700"
                width={256}
                height={256}
                decoding="async"
              />
              <figure className="min-w-0 text-center sm:text-left">
                <blockquote className="border-l-2 border-amber-500/50 pl-4 text-left">
                  <p className="text-base sm:text-lg leading-relaxed italic text-slate-300">
                    «El valor está en cerrar la brecha entre lo que exige el marco normativo y lo que el balance puede sostener: traducir datos, riesgo y producto en reglas claras para conceder, invertir y reportar con criterio.»
                  </p>
                </blockquote>
                <figcaption className="mt-4 pl-4 text-left text-sm">
                  <span className="font-semibold text-slate-300">Martín Sanz</span>
                  <span className="block text-slate-500 font-normal mt-0.5">Socio · Nfq Advisory</span>
                </figcaption>
              </figure>
            </div>
          </div>

          <div className="border-t border-slate-800 pt-8 text-center">
            <p className="mb-6 max-w-md mx-auto">
              Acompañamos a nuestros clientes en la transición hacia modelos financieros sostenibles, conectando regulación, producto e impacto.
            </p>
            <p className="text-sm text-slate-500">
              © 2026 Nfq. Todos los derechos reservados.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
