import { Card, CardContent } from "./ui/card";
import { Users, Globe, Briefcase, Award } from "lucide-react";

export function About() {
  return (
    <section id="equipo-about" className="scroll-mt-24 py-20 bg-slate-900 border-t border-slate-800">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-white mb-4">NFQ · Base para desplegar en gestoras</h2>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto">
            Más de 15 años en proyectos financieros complejos; equipos multidisciplinares y presencia internacional. Tres líneas complementarias —Advisory, Tech &amp; Data y Ops— para llevar SFDR y MiFID desde la política al maestro de datos, la cartera y el reporting, integrados en sistemas y controles, no en documentación desconectada.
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
            Producto, datos y operaciones con el mismo vocabulario que W&amp;AM: registro CNMV, cartera y sistemas.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-slate-800 p-6 rounded-xl shadow-sm border border-slate-700">
              <h4 className="text-xl font-bold text-amber-500 mb-3 border-b border-slate-700 pb-2">SFDR y producto UCITS/mandatos</h4>
              <p className="text-slate-400 text-sm mb-3">
                Registro y clasificación bajo el marco vigente (arts. 8/9, Anexo II, PAIs a nivel producto); coherencia con exclusiones y con KIID/DICI y canal. Horizonte: alinear datos y gobierno con la propuesta SFDR 2.0 (sujeta a trámite en la UE).
              </p>
              <ul className="space-y-1.5 text-sm text-slate-300 font-medium">
                <li>• Clasificación y cambios de política</li>
                <li>• PAIs / PIAs e idoneidad MiFID</li>
                <li>• UCITS, institucional y carteras separadas</li>
              </ul>
            </div>

            <div className="bg-slate-800 p-6 rounded-xl shadow-sm border border-slate-700">
              <h4 className="text-xl font-bold text-amber-500 mb-3 border-b border-slate-700 pb-2">Datos de cartera y reporting</h4>
              <p className="text-slate-400 text-sm mb-3">
                Maestro de instrumentos, performance y capa ESG: mismos números para gestor, risk y cliente.
              </p>
              <ul className="space-y-1.5 text-sm text-slate-300 font-medium">
                <li>• Linaje hasta posición y benchmark</li>
                <li>• Controles y reconciliaciones</li>
                <li>• Salidas a retail, institucional y B2B2C</li>
              </ul>
            </div>

            <div className="bg-slate-800 p-6 rounded-xl shadow-sm border border-slate-700">
              <h4 className="text-xl font-bold text-amber-500 mb-3 border-b border-slate-700 pb-2">Operaciones, TI y private markets</h4>
              <p className="text-slate-400 text-sm mb-3">
                Integración en OMS/PM y herramientas de reporting; DDQ y seguimiento en fondos cerrados sin duplicar Excel.
              </p>
              <ul className="space-y-1.5 text-sm text-slate-300 font-medium">
                <li>• Workflows y hand-offs</li>
                <li>• Pruebas registro vs. datos</li>
                <li>• PE/infra: evidencias a comité y LPs</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
