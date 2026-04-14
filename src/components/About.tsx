import { Card, CardContent } from "./ui/card";
import { Users, Globe, Briefcase, Award } from "lucide-react";

export function About() {
  return (
    <section id="equipo-about" className="scroll-mt-24 py-20 bg-slate-900 border-t border-slate-800">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-white mb-4">NFQ · Base para desplegar en gestoras</h2>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto">
            Transformamos la complejidad normativa en eficiencia operativa. Con más de 15 años de especialización en servicios financieros, integramos criterios ESG en toda la cadena de valor: desde la definición de políticas y el cumplimiento de SFDR y MiFID II hasta la integración en el maestro de datos y en los motores de cartera. Más allá de la documentación, implementamos soluciones tecnológicas y operativas que conectan la sostenibilidad con el modelo de negocio de la gestora.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          <Card className="border-slate-800 shadow-lg bg-slate-800/50">
            <CardContent className="p-6 text-center">
              <div className="mx-auto w-12 h-12 bg-amber-500/10 text-amber-500 rounded-full flex items-center justify-center mb-4">
                <Users className="w-6 h-6" />
              </div>
              <h3 className="text-3xl font-bold text-white mb-2">{">"} 2.000</h3>
              <p className="text-slate-400 font-medium">Equivalentes a tiempo completo (FTE) en base recurrente</p>
            </CardContent>
          </Card>

          <Card className="border-slate-800 shadow-lg bg-slate-800/50">
            <CardContent className="p-6 text-center">
              <div className="mx-auto w-12 h-12 bg-amber-500/10 text-amber-500 rounded-full flex items-center justify-center mb-4">
                <Globe className="w-6 h-6" />
              </div>
              <h3 className="text-3xl font-bold text-white mb-2">8+20</h3>
              <p className="text-slate-400 font-medium">Geografías onshore, nearshore y offshore</p>
            </CardContent>
          </Card>

          <Card className="border-slate-800 shadow-lg bg-slate-800/50">
            <CardContent className="p-6 text-center">
              <div className="mx-auto w-12 h-12 bg-amber-500/10 text-amber-500 rounded-full flex items-center justify-center mb-4">
                <Briefcase className="w-6 h-6" />
              </div>
              <h3 className="text-3xl font-bold text-white mb-2">150+</h3>
              <p className="text-slate-400 font-medium">Clientes activos</p>
            </CardContent>
          </Card>

          <Card className="border-slate-800 shadow-lg bg-slate-800/50">
            <CardContent className="p-6 text-center">
              <div className="mx-auto w-12 h-12 bg-amber-500/10 text-amber-500 rounded-full flex items-center justify-center mb-4">
                <Award className="w-6 h-6" />
              </div>
              <h3 className="text-3xl font-bold text-white mb-2">15 años</h3>
              <p className="text-slate-400 font-medium">De experiencia</p>
            </CardContent>
          </Card>
        </div>

        <div className="bg-slate-800/30 rounded-2xl p-8 lg:p-12 border border-slate-800">
          <h3 className="text-2xl font-bold text-white mb-3 text-center">Qué aportamos en una gestora</h3>
          <p className="text-slate-400 text-center max-w-xl mx-auto mb-10 text-sm leading-relaxed">
            Producto, datos y operaciones alineados con el registro ante la CNMV, la cartera y los sistemas de gestión.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-slate-800 p-6 rounded-xl shadow-sm border border-slate-700">
              <h4 className="text-xl font-bold text-amber-500 mb-3 border-b border-slate-700 pb-2">SFDR y Estrategia de producto</h4>
              <p className="text-slate-400 text-sm mb-3">
                Alineación entre la ambición estratégica de la entidad, la oferta de productos y la documentación regulatoria asociada:
              </p>
              <ul className="space-y-2 text-sm text-slate-300 font-medium leading-relaxed">
                <li>
                  ● <strong className="text-slate-200 font-semibold">Registro y clasificación:</strong> Categorización conforme al marco vigente (arts. 8 y 9) con coherencia entre exclusiones, documentación precontractual (KIID/DICI) y canal de distribución.
                </li>
                <li>
                  ● <strong className="text-slate-200 font-semibold">Preparación SFDR 2.0:</strong> Estructuras de gobierno y de datos ante la evolución normativa; integración de métricas de incidencias adversas (PIA) y pruebas de idoneidad MiFID con automatización donde proceda.
                </li>
                <li>
                  ● <strong className="text-slate-200 font-semibold">Estrategia de inversión:</strong> Acompañamiento en el diseño de productos, mandatos y carteras separadas con criterios de sostenibilidad integrados en vehículos diversos (p. ej. gestión discrecional, coinversión, IIC, unit-linked).
                </li>
              </ul>
            </div>

            <div className="bg-slate-800 p-6 rounded-xl shadow-sm border border-slate-700">
              <h4 className="text-xl font-bold text-amber-500 mb-3 border-b border-slate-700 pb-2">Datos y Reporting</h4>
              <p className="text-slate-400 text-sm mb-3">
                Maestros coherentes de instrumentos, rentabilidades y capa ESG, con trazabilidad desde la captura del dato hasta la explotación y el reporting.
              </p>
              <ul className="space-y-2 text-sm text-slate-300 font-medium leading-relaxed">
                <li>
                  ● <strong className="text-slate-200 font-semibold">Trazabilidad y linaje:</strong> Arquitectura de datos con linaje desde la posición hasta cartera y reporting.
                </li>
                <li>
                  ● <strong className="text-slate-200 font-semibold">Controles y reconciliaciones:</strong> Motores de validación ex ante y ex post para alinear el dato reportado con el dato gestionado.
                </li>
                <li>
                  ● <strong className="text-slate-200 font-semibold">Salidas multicanal:</strong> Generación automatizada de informes y plantillas (incl. EET) para distribución retail, institucional y modelos B2B2C, con una única fuente de verdad.
                </li>
              </ul>
            </div>

            <div className="bg-slate-800 p-6 rounded-xl shadow-sm border border-slate-700">
              <h4 className="text-xl font-bold text-amber-500 mb-3 border-b border-slate-700 pb-2">Operaciones, TI y private markets</h4>
              <p className="text-slate-400 text-sm mb-3">
                Integración de métricas ESG en sistemas de gestión y herramientas de reporting, con seguimiento de fondos alternativos y activos no cotizados.
              </p>
              <ul className="space-y-2 text-sm text-slate-300 font-medium leading-relaxed">
                <li>● Optimización de flujos de trabajo y menor dependencia de hojas de cálculo manuales</li>
                <li>● Pruebas de consistencia entre registro legal y datos operativos</li>
                <li>● Cuestionarios de diligencia debida (DDQ) para evidencias que soporten categorización y reporting</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
