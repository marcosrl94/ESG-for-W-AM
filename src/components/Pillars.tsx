import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "./ui/accordion";
import { LineChart, Leaf, Building2, BarChart3, CheckCircle2, ExternalLink, Briefcase } from "lucide-react";
import {
  pillarsSectionLead,
  pillarExecutiveSubtitle,
  pillarUseCaseBullets,
} from "../data/pillarUseCases";

export function Pillars() {
  return (
    <section id="pilares" className="scroll-mt-24 py-20 bg-slate-900 border-t border-slate-800">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-white mb-4">Los pilares sobre los que trabajamos</h2>
          <p className="text-lg text-slate-400 max-w-3xl mx-auto leading-relaxed">{pillarsSectionLead}</p>
          <p className="text-sm text-slate-500 max-w-2xl mx-auto mt-4 leading-relaxed">
            La sección «Nuestros casos de éxito» recoge un catálogo detallado de referencias; aquí sintetizamos patrones de uso y capacidades por pilar.
          </p>
        </div>

        <Tabs defaultValue="finance" className="w-full max-w-5xl mx-auto">
          <TabsList className="grid w-full grid-cols-1 md:grid-cols-3 h-auto gap-2 bg-transparent">
            <TabsTrigger value="finance" className="data-[state=active]:bg-slate-800 data-[state=active]:text-amber-500 data-[state=active]:border-amber-500 py-3 rounded-lg border border-slate-700 bg-slate-800/50 text-slate-300 hover:text-white transition-all">
              <LineChart className="w-4 h-4 mr-2" />
              Sustainable Finance
            </TabsTrigger>
            <TabsTrigger value="netzero" className="data-[state=active]:bg-slate-800 data-[state=active]:text-amber-500 data-[state=active]:border-amber-500 py-3 rounded-lg border border-slate-700 bg-slate-800/50 text-slate-300 hover:text-white transition-all">
              <Leaf className="w-4 h-4 mr-2" />
              Net Zero & ESG Risks
            </TabsTrigger>
            <TabsTrigger value="corporates" className="data-[state=active]:bg-slate-800 data-[state=active]:text-amber-500 data-[state=active]:border-amber-500 py-3 rounded-lg border border-slate-700 bg-slate-800/50 text-slate-300 hover:text-white transition-all">
              <Building2 className="w-4 h-4 mr-2" />
              Reporting & Corporates
            </TabsTrigger>
          </TabsList>
          
          <div className="mt-8">
            {/* SUSTAINABLE FINANCE */}
            <TabsContent value="finance" className="mt-0 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <Card className="border-slate-700 shadow-xl overflow-hidden bg-slate-800">
                <CardHeader className="bg-slate-800/50 border-b border-slate-700 pb-8">
                  <CardTitle className="text-2xl text-white">Sustainable Finance</CardTitle>
                  <p className="text-slate-400 mt-2 leading-relaxed">{pillarExecutiveSubtitle.finance}</p>
                </CardHeader>
                <CardContent className="p-0">
                  <div className="p-6 bg-slate-800">
                    <div className="mb-8 rounded-xl border border-slate-700/90 bg-slate-900/40 p-5 sm:p-6">
                      <h3 className="text-sm font-semibold uppercase tracking-wider text-amber-500/90 mb-3 flex items-center gap-2">
                        <Briefcase className="h-4 w-4" aria-hidden />
                        Casos de uso representativos
                      </h3>
                      <ul className="space-y-2.5 text-slate-300 text-sm leading-relaxed">
                        {pillarUseCaseBullets.finance.map((line, idx) => (
                          <li key={idx} className="flex gap-2.5">
                            <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-amber-500/90" aria-hidden />
                            <span>{line}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <h3 className="text-lg font-bold text-white mb-4">Capacidades en profundidad</h3>
                    <Accordion className="w-full">
                      <AccordionItem value="item-1" className="border-slate-700">
                        <AccordionTrigger className="text-slate-200 hover:text-amber-500">Marcos de Finanzas Sostenibles & Transición</AccordionTrigger>
                        <AccordionContent className="text-slate-400 space-y-4 pt-2 pb-4">
                          <p>
                            Definimos y operacionalizamos marcos de financiación sostenible y de transición alineados con ICMA y LMA, con traducción a supervisión, taxonomías y procesos por país y unidad de negocio —incluida la documentación operativa (p. ej. manuales de incorporación, árboles de decisión y repositorios de evidencias).
                          </p>
                          <ul className="space-y-3 mt-4">
                            <li className="flex items-start gap-2">
                              <CheckCircle2 className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                              <div>
                                <strong className="text-slate-200">Sustainable &amp; transition frameworks:</strong> Evolución del estándar de actividades sostenibles con Actos Delegados y taxonomías comparables; marcos de <em>transition finance</em> para sectores intensivos y sendas Net Zero 2030/2050.
                              </div>
                            </li>
                            <li className="flex items-start gap-2">
                              <CheckCircle2 className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                              <div>
                                <strong className="text-slate-200">Taxonomías y validación:</strong> Homogeneización de criterios de validación y marcaje entre geografías; integración de mejores prácticas de <em>peers</em> y preparación de evidencias para métricas de cartera (p. ej. GAR) y controles internos.
                              </div>
                            </li>
                            <li className="flex items-start gap-2">
                              <CheckCircle2 className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                              <div>
                                <strong className="text-slate-200">Due diligence y DNSH:</strong> Criterios técnicos, MSS y DNSH en guías y sistemas; apoyo en evaluación de operaciones sujetas a requisitos regulatorios de infraestructura o salvaguardas ambientales.
                              </div>
                            </li>
                            <li className="flex items-start gap-2">
                              <CheckCircle2 className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                              <div>
                                <strong className="text-slate-200">Innovación operativa:</strong> Acompañamiento para convertir marcos y estándares en reglas explotables por herramientas internas (p. ej. motores de decisión, chatbots de política) manteniendo trazabilidad y control.
                              </div>
                            </li>
                          </ul>
                        </AccordionContent>
                      </AccordionItem>
                      <AccordionItem value="item-2" className="border-slate-700">
                        <AccordionTrigger className="text-slate-200 hover:text-amber-500">Sustainable Lending</AccordionTrigger>
                        <AccordionContent className="text-slate-400 space-y-4 pt-2 pb-4">
                          <p>
                            Integramos criterios ESG en originación, estructuración y post-cierre: desde el <em>pitch</em> y la documentación de mercado hasta paneles de validación, reporting y seguimiento de KPIs contractuales.
                          </p>
                          <ul className="space-y-3 mt-4">
                            <li className="flex items-start gap-2">
                              <CheckCircle2 className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                              <div>
                                <strong className="text-slate-200">Elegibilidad y fondos:</strong> Programas con FEI y marcos internos: criterios de elegibilidad, evidencias, reporting periódico y resolución de casos con negocio y riesgos.
                              </div>
                            </li>
                            <li className="flex items-start gap-2">
                              <CheckCircle2 className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                              <div>
                                <strong className="text-slate-200">Banca transaccional y SCF:</strong> Financiación de cadena de suministro y productos transaccionales con criterios ESG, coherencia fiscal y desembolso alineado con política de sostenibilidad.
                              </div>
                            </li>
                            <li className="flex items-start gap-2">
                              <CheckCircle2 className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                              <div>
                                <strong className="text-slate-200">Marcaje y sistemas:</strong> Reglas de marcaje para instrumentos verdes, sociales y vinculados; integración en herramientas de booking y exportación a reporting y colateral cuando aplica.
                              </div>
                            </li>
                            <li className="flex items-start gap-2">
                              <CheckCircle2 className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                              <div>
                                <strong className="text-slate-200">Mercados de carbono:</strong> Diseño de ofertas para cubrir compromisos regulatorios o voluntarios (p. ej. EU ETS), combinando riesgo, cobertura y soluciones de inversión cuando el cliente lo requiere.
                              </div>
                            </li>
                          </ul>
                        </AccordionContent>
                      </AccordionItem>
                      <AccordionItem value="item-3" className="border-slate-700">
                        <AccordionTrigger className="text-slate-200 hover:text-amber-500">Sustainable Investing</AccordionTrigger>
                        <AccordionContent className="text-slate-400 space-y-4 pt-2 pb-4">
                          <p>
                            Llevamos política, datos y distribución al mismo plano: marco de inversión sostenible, artículo 8/9, idoneidad MiFID y arquitectura de datos en gestoras y bancos de inversión.
                          </p>
                          <ul className="space-y-3 mt-4">
                            <li className="flex items-start gap-2">
                              <CheckCircle2 className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                              <div>
                                <strong className="text-slate-200">Marco y exclusión:</strong> Políticas de exclusión, guías de producto sostenible (p. ej. Unit Linked) y alineamiento con SFDR, MiFID II/IDD y expectativas del grupo.
                              </div>
                            </li>
                            <li className="flex items-start gap-2">
                              <CheckCircle2 className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                              <div>
                                <strong className="text-slate-200">Preferencias e idoneidad:</strong> Cuestionarios, <em>target market</em>, pruebas de idoneidad y herramientas de simulación para asesoramiento y gestión discrecional.
                              </div>
                            </li>
                            <li className="flex items-start gap-2">
                              <CheckCircle2 className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                              <div>
                                <strong className="text-slate-200">Datos, PIAS y carteras:</strong> Evaluación de proveedores, cobertura de datos, integración de principales incidencias adversas (PIAs) y reporting para IICs y carteras modelo.
                              </div>
                            </li>
                            <li className="flex items-start gap-2">
                              <CheckCircle2 className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                              <div>
                                <strong className="text-slate-200">Estrategias e índices ESG:</strong> Diseño de líneas de inversión con criterios ODS, transición y gobierno corporativo, articuladas con metodologías de selección y control de exposiciones.
                              </div>
                            </li>
                          </ul>
                        </AccordionContent>
                      </AccordionItem>
                    </Accordion>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* NET ZERO */}
            <TabsContent value="netzero" className="mt-0 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <Card className="border-slate-700 shadow-xl overflow-hidden bg-slate-800">
                <CardHeader className="bg-slate-800/50 border-b border-slate-700 pb-8">
                  <CardTitle className="text-2xl text-white">Net Zero & ESG Risks</CardTitle>
                  <p className="text-slate-400 mt-2 leading-relaxed">{pillarExecutiveSubtitle.netzero}</p>
                </CardHeader>
                <CardContent className="p-0">
                  <div className="p-6 bg-slate-800">
                    <div className="mb-8 rounded-xl border border-slate-700/90 bg-slate-900/40 p-5 sm:p-6">
                      <h3 className="text-sm font-semibold uppercase tracking-wider text-amber-500/90 mb-3 flex items-center gap-2">
                        <Briefcase className="h-4 w-4" aria-hidden />
                        Casos de uso representativos
                      </h3>
                      <ul className="space-y-2.5 text-slate-300 text-sm leading-relaxed">
                        {pillarUseCaseBullets.netzero.map((line, idx) => (
                          <li key={idx} className="flex gap-2.5">
                            <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-amber-500/90" aria-hidden />
                            <span>{line}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <h3 className="text-lg font-bold text-white mb-4">Capacidades en profundidad</h3>
                    <Accordion className="w-full mb-8">
                      <AccordionItem value="item-1" className="border-slate-700">
                        <AccordionTrigger className="text-slate-200 hover:text-amber-500">Carbon Accounting</AccordionTrigger>
                        <AccordionContent className="text-slate-400 space-y-4 pt-2 pb-4">
                          <p>
                            Construimos perimetros y metodologías auditables de emisiones financiadas y las conectamos con presupuestos, reporting de cartera y decisiones de ALM —incluida la proyección bajo escenarios climáticos de referencia.
                          </p>
                          <ul className="space-y-3 mt-4">
                            <li className="flex items-start gap-2">
                              <CheckCircle2 className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                              <div>
                                <strong className="text-slate-200">Cálculo y factores:</strong> Actualización de factores (PCAF, bases input-output, bases sectoriales) y ampliación de cobertura a nuevas clases de activos y geografías.
                              </div>
                            </li>
                            <li className="flex items-start gap-2">
                              <CheckCircle2 className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                              <div>
                                <strong className="text-slate-200">Proyección de métricas:</strong> Modelos financieros y climáticos para intensidades y emisiones absolutas; escenarios NGFS y sensibilidades acordes a vuestro marco de gobierno.
                              </div>
                            </li>
                            <li className="flex items-start gap-2">
                              <CheckCircle2 className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                              <div>
                                <strong className="text-slate-200">ALQUID Net Zero:</strong> Automatización del cálculo, seguimiento y simulación sobre el balance, con trazabilidad desde datos fuente hasta reporting ejecutivo.
                              </div>
                            </li>
                            <li className="flex items-start gap-2">
                              <CheckCircle2 className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                              <div>
                                <strong className="text-slate-200">Reporting y negocio CIB:</strong> KPIs de movilización de capital sostenible, presupuestos por geografía/producto y material para foros de dirección ESG cuando el mandato lo incluye.
                              </div>
                            </li>
                          </ul>
                        </AccordionContent>
                      </AccordionItem>
                      <AccordionItem value="item-2" className="border-slate-700">
                        <AccordionTrigger className="text-slate-200 hover:text-amber-500">Portfolio Alignment</AccordionTrigger>
                        <AccordionContent className="text-slate-400 space-y-4 pt-2 pb-4">
                          <p>
                            Alineamos origen de negocio y objetivos climáticos: benchmarks sectoriales, sendas de referencia y herramientas para decidir qué operaciones aceleran o frenan la convergencia con Net Zero.
                          </p>
                          <ul className="space-y-3 mt-4">
                            <li className="flex items-start gap-2">
                              <CheckCircle2 className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                              <div>
                                <strong className="text-slate-200">Objetivos y sendas:</strong> Intensidades, benchmarks y trayectorias de reducción conectadas con apetito sectorial y política de originación.
                              </div>
                            </li>
                            <li className="flex items-start gap-2">
                              <CheckCircle2 className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                              <div>
                                <strong className="text-slate-200">Transition planning:</strong> Planes que integran riesgo, capital interno de carbono y gobierno de límites por sector o exposición.
                              </div>
                            </li>
                            <li className="flex items-start gap-2">
                              <CheckCircle2 className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                              <div>
                                <strong className="text-slate-200">What-if y calculadoras de origen:</strong> Simulación del impacto marginal de nuevas operaciones en métricas de alineación (por sector, subactividad o corredor).
                              </div>
                            </li>
                            <li className="flex items-start gap-2">
                              <CheckCircle2 className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                              <div>
                                <strong className="text-slate-200">PACTA y enfoques comparables:</strong> Implementación y mejora de procesos de alineación sectorial con metodologías reconocidas por mercado y reguladores.
                              </div>
                            </li>
                          </ul>
                        </AccordionContent>
                      </AccordionItem>
                      <AccordionItem value="item-3" className="border-slate-700">
                        <AccordionTrigger className="text-slate-200 hover:text-amber-500">Risk Management & TNFD</AccordionTrigger>
                        <AccordionContent className="text-slate-400 space-y-4 pt-2 pb-4">
                          <p>
                            Incorporamos el clima y la naturaleza en la práctica de riesgos: escenarios, valoraciones ajustadas, integración en provisiones/capital cuando aplica y definición de casos de uso para herramientas y comités.
                          </p>
                          <ul className="space-y-3 mt-4">
                            <li className="flex items-start gap-2">
                              <CheckCircle2 className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                              <div>
                                <strong className="text-slate-200">Modelos e integración en el marco de riesgos:</strong> Escenarios de transición y físico, puentes hacia modelos de impago o spread y diseño de capa de explotación para riesgos y negocio.
                              </div>
                            </li>
                            <li className="flex items-start gap-2">
                              <CheckCircle2 className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                              <div>
                                <strong className="text-slate-200">Valoración y parámetros climáticos:</strong> Soporte para valoraciones y parámetros ajustados al clima, interpretación de resultados y gobierno de supuestos.
                              </div>
                            </li>
                            <li className="flex items-start gap-2">
                              <CheckCircle2 className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                              <div>
                                <strong className="text-slate-200">Casos de uso y adopción:</strong> Definición funcional de casos de uso ligados a la herramienta, materiales de referencia para práctica de riesgos y métricas de seguimiento.
                              </div>
                            </li>
                            <li className="flex items-start gap-2">
                              <CheckCircle2 className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                              <div>
                                <strong className="text-slate-200">TNFD y capital natural:</strong> Materialidad, LEAP, exposición hídrica y riesgos de biodiversidad en cartera conectados con datos y reporting.
                              </div>
                            </li>
                            <li className="flex items-start gap-2">
                              <CheckCircle2 className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                              <div>
                                <strong className="text-slate-200">Clasificación de transición:</strong> Modelos que ordenan contrapartidas por perfil de riesgo de transición y oportunidades comerciales asociadas.
                              </div>
                            </li>
                          </ul>
                        </AccordionContent>
                      </AccordionItem>
                    </Accordion>

                    {/* ALQUID Net Zero Highlight */}
                    <div className="bg-gradient-to-br from-slate-900 to-slate-800 border border-slate-700 rounded-xl p-6 relative overflow-hidden">
                      <div className="absolute top-0 right-0 p-4 opacity-5">
                        <Leaf className="w-32 h-32 text-amber-500" />
                      </div>
                      <div className="relative z-10">
                        <div className="flex items-center gap-3 mb-3">
                          <div className="rounded-lg border border-white/15 bg-white p-2 shadow-sm shadow-black/20 flex items-center justify-center shrink-0">
                            <img
                              src="/logos/alquid-mark.svg"
                              alt="Alquid"
                              className="h-10 w-10 object-contain"
                              width={40}
                              height={40}
                              decoding="async"
                            />
                          </div>
                          <h4 className="text-xl font-bold text-white">Software ALQUID Net Zero</h4>
                        </div>
                        <p className="text-slate-300 mb-6 max-w-3xl leading-relaxed">
                          Plataforma propia para medir, gobernar y proyectar emisiones financiadas: automatización del cálculo con trazabilidad de datos, simulación bajo escenarios climáticos y soporte a planes de transición y reporting interno —reduciendo fricción operativa y tiempo de respuesta ante consejo, riesgos y supervisor.
                        </p>
                        <a 
                          href="https://www.alquid.io/solution/net-zero" 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center rounded-md text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 disabled:pointer-events-none disabled:opacity-50 bg-amber-500 text-slate-900 hover:bg-amber-400 h-11 px-6 py-2 shadow-lg shadow-amber-500/20"
                        >
                          Descubrir ALQUID Net Zero en detalle
                          <ExternalLink className="ml-2 w-4 h-4" />
                        </a>
                      </div>
                    </div>

                    {/* Climate X — partner, riesgo físico (mercado) */}
                    <div className="mt-8">
                      <p className="text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-slate-500 mb-3">
                        Opción para riesgo físico (mercado)
                      </p>
                      <div className="rounded-xl border border-slate-700 bg-slate-900/90 p-5 sm:p-6 ring-1 ring-slate-800/80">
                        <div className="flex flex-col sm:flex-row gap-4 sm:gap-5">
                          <div className="shrink-0 flex justify-center sm:justify-start items-center min-h-[3.5rem]">
                            <img
                              src="/logos/climate-x-wordmark.svg"
                              alt="Climate X"
                              className="h-9 sm:h-10 w-auto max-w-[10.5rem] object-contain object-left"
                              width={200}
                              height={36}
                              decoding="async"
                            />
                          </div>
                          <div className="min-w-0 flex-1 text-center sm:text-left">
                            <a
                              href="https://climate-x.com"
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center justify-center sm:justify-start gap-2 text-lg font-bold text-white hover:text-amber-400 transition-colors focus-visible:outline focus-visible:ring-2 focus-visible:ring-amber-500 rounded-sm"
                            >
                              Climate X
                              <ExternalLink className="w-4 h-4 shrink-0 opacity-80" aria-hidden />
                            </a>
                            <p className="text-slate-400 text-sm leading-relaxed mt-3">
                              <span className="text-slate-300 font-medium">Partner</span> y solución de mercado que
                              distribuimos y comercializamos de forma activa con nuestros clientes. Opción de mercado
                              para la capa de{" "}
                              <strong className="text-slate-300 font-semibold">riesgo físico</strong>: datos y analítica
                              (p. ej. Spectra) con pérdidas esperadas y escenarios por activo o cartera; integrable por
                              API o informes. Complementa el marco conjunto cuando el cliente quiere un estándar de
                              mercado en la parte física y Nfq / INERCO cierran materialidad, transición y reporting.
                            </p>
                            <p className="text-xs text-slate-500 mt-4 font-mono tracking-tight">climate-x.com</p>
                          </div>
                        </div>
                      </div>
                    </div>

                    <aside
                      className="mt-8 rounded-lg border border-dashed border-slate-600/80 bg-slate-950/30 px-4 py-3 text-left"
                      aria-label="Nota sobre capacidades transversales de analytics"
                    >
                      <p className="flex items-start gap-2 text-sm text-slate-500 leading-relaxed">
                        <BarChart3 className="w-4 h-4 text-slate-500 shrink-0 mt-0.5" aria-hidden />
                        <span>
                          <span className="font-medium text-slate-400">Analytics transversal:</span>{" "}
                          Las capacidades Net Zero y de riesgos ESG se ejecutan sobre una base común de datos (adquisición, transformación y almacenamiento), integración analítica (modelado, despliegue y conexión con sistemas core) e IA aplicada a extracción de información, narrativas y modelos complejos.
                        </span>
                      </p>
                    </aside>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* REPORTING & CORPORATES */}
            <TabsContent value="corporates" className="mt-0 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <Card className="border-slate-700 shadow-xl overflow-hidden bg-slate-800">
                <CardHeader className="bg-slate-800/50 border-b border-slate-700 pb-8">
                  <CardTitle className="text-2xl text-white">Reporting & Corporates</CardTitle>
                  <p className="text-slate-400 mt-2 leading-relaxed">{pillarExecutiveSubtitle.corporates}</p>
                </CardHeader>
                <CardContent className="p-0">
                  <div className="p-6 bg-slate-800">
                    <div className="mb-8 rounded-xl border border-slate-700/90 bg-slate-900/40 p-5 sm:p-6">
                      <h3 className="text-sm font-semibold uppercase tracking-wider text-amber-500/90 mb-3 flex items-center gap-2">
                        <Briefcase className="h-4 w-4" aria-hidden />
                        Casos de uso representativos
                      </h3>
                      <ul className="space-y-2.5 text-slate-300 text-sm leading-relaxed">
                        {pillarUseCaseBullets.corporates.map((line, idx) => (
                          <li key={idx} className="flex gap-2.5">
                            <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-amber-500/90" aria-hidden />
                            <span>{line}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <h3 className="text-lg font-bold text-white mb-4">Capacidades en profundidad</h3>
                    <Accordion className="w-full">
                      <AccordionItem value="item-1" className="border-slate-700">
                        <AccordionTrigger className="text-slate-200 hover:text-amber-500">Estrategia ESG y Financiación Sostenible</AccordionTrigger>
                        <AccordionContent className="text-slate-400 space-y-4 pt-2 pb-4">
                          <p>
                            Priorizamos qué importa para el negocio y para el capital: materialidad, marcos de emisión y narrativa coherente con inversores, banca de inversión y supervisión.
                          </p>
                          <ul className="space-y-3 mt-4">
                            <li className="flex items-start gap-2">
                              <CheckCircle2 className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                              <div>
                                <strong className="text-slate-200">Doble materialidad (CSRD / ESRS):</strong> Identificación y gobierno de IROs, calidad de datos y preparación para aseguramiento razonable cuando proceda.
                              </div>
                            </li>
                            <li className="flex items-start gap-2">
                              <CheckCircle2 className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                              <div>
                                <strong className="text-slate-200">Marcos de financiación:</strong> Instrumentos alineados con ICMA y EU Green Bond Standard; gobernanza de <em>use of proceeds</em> y reporting post-emisión.
                              </div>
                            </li>
                            <li className="flex items-start gap-2">
                              <CheckCircle2 className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                              <div>
                                <strong className="text-slate-200">Second Party Opinions (SPO):</strong> Opiniones sobre marcos y operaciones vinculadas; diseño de KPIs verificables y seguimiento anual de cumplimiento.
                              </div>
                            </li>
                            <li className="flex items-start gap-2">
                              <CheckCircle2 className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                              <div>
                                <strong className="text-slate-200"><em>Equity story</em> ESG:</strong> Narrativa para mercado y <em>stakeholders</em> que conecta estrategia, métricas y ambición climática o social.
                              </div>
                            </li>
                          </ul>
                        </AccordionContent>
                      </AccordionItem>
                      <AccordionItem value="item-2" className="border-slate-700">
                        <AccordionTrigger className="text-slate-200 hover:text-amber-500">Riesgos e Impactos ESG</AccordionTrigger>
                        <AccordionContent className="text-slate-400 space-y-4 pt-2 pb-4">
                          <p>
                            Traducimos exposición en activos, cadena de valor y dependencias naturales en cifras y decisiones: desde el diagnóstico hasta el coste económico y el plan de mitigación.
                          </p>
                          <ul className="space-y-3 mt-4">
                            <li className="flex items-start gap-2">
                              <CheckCircle2 className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                              <div>
                                <strong className="text-slate-200">Riesgos físicos y de transición:</strong> Geolocalización de activos, escenarios sectoriales y coherencia con estrategia de descarbonización y escenarios regulatorios.
                              </div>
                            </li>
                            <li className="flex items-start gap-2">
                              <CheckCircle2 className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                              <div>
                                <strong className="text-slate-200">Cadena de valor y derechos humanos:</strong> Evaluación de riesgos sociales, operativos y de suministro con enfoque en materialidad para el negocio y reporting.
                              </div>
                            </li>
                            <li className="flex items-start gap-2">
                              <CheckCircle2 className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                              <div>
                                <strong className="text-slate-200">Monetización y capital natural:</strong> Cuantificación económica de impactos, huella, agua/biodiversidad y dimensiones de accesibilidad (p. ej. marcos tipo Ley 11/2023).
                              </div>
                            </li>
                            <li className="flex items-start gap-2">
                              <CheckCircle2 className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                              <div>
                                <strong className="text-slate-200">Datos no estructurados e IA:</strong> Extracción y enriquecimiento desde fuentes públicas y documentales (OCR, NLP, automatización) para alimentar métricas y controles.
                              </div>
                            </li>
                          </ul>
                        </AccordionContent>
                      </AccordionItem>
                      <AccordionItem value="item-3" className="border-slate-700">
                        <AccordionTrigger className="text-slate-200 hover:text-amber-500">Reporting y Posicionamiento ESG</AccordionTrigger>
                        <AccordionContent className="text-slate-400 space-y-4 pt-2 pb-4">
                          <p>
                            Unificamos narrativa, datos y controles: desde la memoria y los anexos regulatorios hasta los ejercicios de supervisión y la respuesta a agencias de calificación.
                          </p>
                          <ul className="space-y-3 mt-4">
                            <li className="flex items-start gap-2">
                              <CheckCircle2 className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                              <div>
                                <strong className="text-slate-200">EINF, CSRD y aseguramiento:</strong> Memoria de sostenibilidad, gaps de información, auditoría interna/externa y coordinación con finanzas y operaciones.
                              </div>
                            </li>
                            <li className="flex items-start gap-2">
                              <CheckCircle2 className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                              <div>
                                <strong className="text-slate-200">Stress climático y supervisión:</strong> Modelos y plantillas (p. ej. ejercicios tipo EBA), validaciones, trazabilidad y enlaces con gestión de riesgos y consejo.
                              </div>
                            </li>
                            <li className="flex items-start gap-2">
                              <CheckCircle2 className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                              <div>
                                <strong className="text-slate-200">Taxonomía de la UE:</strong> Contribución sustancial, DNSH y alineamiento en divulgación; coherencia con actividades reportadas y con financiación sostenible.
                              </div>
                            </li>
                            <li className="flex items-start gap-2">
                              <CheckCircle2 className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                              <div>
                                <strong className="text-slate-200">TCFD, TNFD y mercado:</strong> Clima y naturaleza en reporting; preparación de respuestas a índices y ratings ESG con datos auditables.
                              </div>
                            </li>
                          </ul>
                        </AccordionContent>
                      </AccordionItem>
                    </Accordion>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </div>
        </Tabs>
      </div>
    </section>
  );
}