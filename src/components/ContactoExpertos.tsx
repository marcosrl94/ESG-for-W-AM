import { useState, FormEvent } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Label } from "./ui/label";
import { Chatbot } from "./tools/Chatbot";
import { Send } from "lucide-react";

/** Destinatarios del mailto (no mostrar en UI; el usuario no ve direcciones concretas). */
const MAILTO_RECIPIENTS = "martin.sanz@nfq.es,marcos.rodriguez@nfq.es";

const AREAS = [
  { value: "operating-model", label: "Modelo y producto y registro SFDR (marco vigente; Anexo II)" },
  { value: "datos-reporting", label: "Datos y regulación: cartera, PAIs, EET y MiFID II/IDD" },
  { value: "stewardship-private", label: "Cartera y clima: stewardship, voto y private markets ESG" },
  { value: "varias", label: "Varias áreas / priorización pendiente" },
] as const;

export function ContactoExpertos() {
  const [nombre, setNombre] = useState("");
  const [email, setEmail] = useState("");
  const [empresa, setEmpresa] = useState("");
  const [telefono, setTelefono] = useState("");
  const [area, setArea] = useState<string>(AREAS[0].value);
  const [mensaje, setMensaje] = useState("");
  const [sentHint, setSentHint] = useState(false);

  const buildMailto = () => {
    const areaLabel = AREAS.find((a) => a.value === area)?.label ?? area;
    const subject = encodeURIComponent(`Consulta ESG AM — ${empresa || "Sin empresa"} — ${areaLabel}`);
    const body = encodeURIComponent(
      [
        `Nombre: ${nombre}`,
        `Correo: ${email}`,
        `Empresa: ${empresa || "—"}`,
        `Teléfono: ${telefono || "—"}`,
        `Área de interés: ${areaLabel}`,
        "",
        "Mensaje:",
        mensaje || "—",
      ].join("\n")
    );
    return `mailto:${MAILTO_RECIPIENTS}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!nombre.trim() || !email.trim() || !mensaje.trim()) return;
    window.location.href = buildMailto();
    setSentHint(true);
  };

  return (
    <section className="py-12 md:py-16 min-h-[calc(100vh-4rem)]">
      <div className="container mx-auto px-4 max-w-6xl">
        <header className="mb-10 max-w-3xl">
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-3">Contacto con expertos</h1>
          <p className="text-lg text-slate-400 leading-relaxed">
            Para reforzar la capacidad operativa o la arquitectura de datos de su gestora, puede contactar con nuestro
            equipo y valorar soluciones que alineen la estrategia con los sistemas y los procesos de inversión.
          </p>
        </header>

        <div className="grid gap-8 lg:grid-cols-2 lg:gap-10 items-start">
          <div>
            <Card className="border-slate-700 bg-slate-800 shadow-xl">
              <CardHeader className="border-b border-slate-700">
                <CardTitle className="text-xl text-white">Solicitud de contacto</CardTitle>
                <CardDescription className="text-slate-400">
                  El envío abre su cliente de correo con el mensaje estructurado para el equipo.
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-6">
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="contact-nombre" className="text-slate-300">
                        Nombre y apellidos <span className="text-amber-500">*</span>
                      </Label>
                      <Input
                        id="contact-nombre"
                        required
                        value={nombre}
                        onChange={(e) => setNombre(e.target.value)}
                        className="bg-slate-900 border-slate-600 text-white"
                        autoComplete="name"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="contact-email" className="text-slate-300">
                        Correo corporativo <span className="text-amber-500">*</span>
                      </Label>
                      <Input
                        id="contact-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="bg-slate-900 border-slate-600 text-white"
                        autoComplete="email"
                      />
                    </div>
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="contact-empresa" className="text-slate-300">
                        Empresa / entidad
                      </Label>
                      <Input
                        id="contact-empresa"
                        value={empresa}
                        onChange={(e) => setEmpresa(e.target.value)}
                        className="bg-slate-900 border-slate-600 text-white"
                        autoComplete="organization"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="contact-tel" className="text-slate-300">
                        Teléfono (opcional)
                      </Label>
                      <Input
                        id="contact-tel"
                        type="tel"
                        value={telefono}
                        onChange={(e) => setTelefono(e.target.value)}
                        className="bg-slate-900 border-slate-600 text-white"
                        autoComplete="tel"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="contact-area" className="text-slate-300">
                      Área que mejor encaja con su caso
                    </Label>
                    <select
                      id="contact-area"
                      value={area}
                      onChange={(e) => setArea(e.target.value)}
                      className="flex h-9 w-full rounded-lg border border-slate-600 bg-slate-900 px-2.5 py-2 text-sm text-white outline-none focus-visible:border-amber-500 focus-visible:ring-2 focus-visible:ring-amber-500/30"
                    >
                      {AREAS.map((a) => (
                        <option key={a.value} value={a.value}>
                          {a.label}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="contact-msg" className="text-slate-300">
                      Describa su necesidad <span className="text-amber-500">*</span>
                    </Label>
                    <Textarea
                      id="contact-msg"
                      required
                      rows={5}
                      value={mensaje}
                      onChange={(e) => setMensaje(e.target.value)}
                      placeholder="Contexto, plazos, regulación aplicable, tamaño de cartera o corporativo, etc."
                      className="bg-slate-900 border-slate-600 text-white placeholder:text-slate-500 min-h-32"
                    />
                  </div>
                  {sentHint && (
                    <p className="text-sm text-amber-500/90" role="status">
                      Si no se abrió el correo, compruebe que tenga un cliente de correo configurado y vuelva a pulsar
                      enviar, o copie el borrador desde su aplicación de correo.
                    </p>
                  )}
                  <Button type="submit" className="w-full sm:w-auto bg-amber-500 text-slate-900 hover:bg-amber-400">
                    <Send className="w-4 h-4 mr-2" />
                    Abrir correo y enviar solicitud
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>

          <div>
            <Card className="border-slate-700 bg-slate-800 shadow-xl lg:sticky lg:top-24">
              <CardHeader className="border-b border-slate-700">
                <CardTitle className="text-xl text-white">Asistente para orientación</CardTitle>
                <CardDescription className="text-slate-400">
                  Orientación de primer nivel; el formulario recoge el alcance detallado.
                </CardDescription>
              </CardHeader>
              <CardContent className="p-4 sm:p-6">
                <div className="rounded-xl border border-slate-700 bg-slate-900/60 p-4 min-h-[420px] flex flex-col">
                  <Chatbot variant="contact" />
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
