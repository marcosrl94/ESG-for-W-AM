import { useState, useRef, useEffect, useCallback } from "react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Send, Bot, User, Loader2, AlertCircle } from "lucide-react";
import { GoogleGenAI } from "@google/genai";
import Markdown from "react-markdown";

/** Modelo estable en API Gemini (Developer). */
const GEMINI_MODEL = "gemini-2.5-flash";

function getGeminiApiKey(): string | undefined {
  const viteGemini = import.meta.env.VITE_GEMINI_API_KEY;
  if (typeof viteGemini === "string" && viteGemini.trim().length > 0) return viteGemini.trim();
  const viteGoogle = import.meta.env.VITE_GOOGLE_API_KEY;
  if (typeof viteGoogle === "string" && viteGoogle.trim().length > 0) return viteGoogle.trim();
  const fromDefine = process.env.GEMINI_API_KEY;
  if (typeof fromDefine === "string" && fromDefine.length > 0 && fromDefine !== "undefined") {
    return fromDefine.trim();
  }
  const fromGoogleDefine = process.env.GOOGLE_API_KEY;
  if (typeof fromGoogleDefine === "string" && fromGoogleDefine.length > 0 && fromGoogleDefine !== "undefined") {
    return fromGoogleDefine.trim();
  }
  return undefined;
}

const CONTACT_SYSTEM = `Eres el asistente de primer contacto de Nfq Advisory (ESG). Tu función NO es cerrar casos ni dar asesoramiento vinculante.
- Ayuda al usuario a concretar su necesidad (sector, tipo de entidad, plazos, regulación mencionada).
- Indica qué línea de expertos encaja mejor: Sustainable Finance, Net Zero & ESG Risks, Reporting & Corporates, o combinación; menciona si hace falta apoyo transversal en datos/analytics/IA.
- Para seguimiento humano, remite siempre al formulario de contacto de la página: no cites direcciones de correo concretas ni prometas quién responderá.
- Sé breve, profesional y en español. Usa Markdown cuando ayude (listas cortas).`;

const DEFAULT_SYSTEM = `Eres un asesor experto de la empresa 'ESG Nfq'. Tu objetivo es ayudar a los usuarios a entender la propuesta de valor de la empresa. Los pilares de servicio son: Sustainable Finance, Net Zero & ESG Risks y Reporting & Corporates; las capacidades de datos, analytics e IA son transversales a esos pilares. Responde de manera profesional, clara y concisa. Usa formato Markdown para estructurar tus respuestas.`;

type Message = {
  id: string;
  role: "user" | "model";
  content: string;
};

type ChatbotProps = {
  variant?: "default" | "contact";
};

type ChatSession = {
  sendMessage: (p: { message: string }) => Promise<{ text?: string }>;
};

export function Chatbot({ variant = "default" }: ChatbotProps) {
  const isContact = variant === "contact";
  const welcomeDefault =
    "¡Hola! Soy tu asesor virtual de ESG Nfq. ¿En qué puedo ayudarte hoy sobre nuestra propuesta de valor en finanzas sostenibles, Net Zero y riesgos ESG, o Reporting & Corporates?";
  const welcomeContact =
    "Hola. Cuéntame en unas frases tu caso (entidad, urgencia y tema: por ejemplo taxonomía, cartera, memorias CSRD, riesgo climático…). Te orientaré sobre qué línea de servicio encaja mejor. Para que un experto retome tu caso con detalle, completa el **formulario de contacto** de esta página: tu mensaje llegará a quien corresponda.";

  const [messages, setMessages] = useState<Message[]>([
    { id: "1", role: "model", content: isContact ? welcomeContact : welcomeDefault },
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const [chatSession, setChatSession] = useState<ChatSession | null>(null);
  const [initError, setInitError] = useState<string | null>(null);

  const scrollToBottom = useCallback(() => {
    const el = scrollRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, []);

  useEffect(() => {
    setInitError(null);
    const apiKey = getGeminiApiKey();
    if (!apiKey) {
      setChatSession(null);
      return;
    }
    try {
      const ai = new GoogleGenAI({ apiKey });
      const chat = ai.chats.create({
        model: GEMINI_MODEL,
        config: {
          systemInstruction: isContact ? CONTACT_SYSTEM : DEFAULT_SYSTEM,
        },
      });
      setChatSession(chat);
    } catch (e) {
      console.error("Failed to initialize chat:", e);
      setChatSession(null);
      setInitError("No se pudo iniciar el asistente. Comprueba la clave de API y recarga la página.");
    }
  }, [isContact]);

  useEffect(() => {
    setMessages([
      {
        id: "1",
        role: "model",
        content: isContact ? welcomeContact : welcomeDefault,
      },
    ]);
    setInput("");
    setInitError(null);
  }, [isContact]);

  useEffect(() => {
    requestAnimationFrame(scrollToBottom);
  }, [messages, isLoading, scrollToBottom]);

  const apiKeyMissing = getGeminiApiKey() === undefined;

  const handleSend = async () => {
    const trimmed = input.trim();
    if (!trimmed || isLoading) return;

    setInput("");
    setMessages((prev) => [...prev, { id: Date.now().toString(), role: "user", content: trimmed }]);
    setIsLoading(true);

    if (!chatSession) {
      setMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          role: "model",
          content:
            "El asistente no está disponible: falta configurar la clave de API de Gemini (`VITE_GEMINI_API_KEY` o `GEMINI_API_KEY` en `.env.local`). Mientras tanto, usa el **formulario de contacto** de esta página.",
        },
      ]);
      setIsLoading(false);
      return;
    }

    try {
      const response = await chatSession.sendMessage({ message: trimmed });
      const text = response.text?.trim();
      setMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          role: "model",
          content:
            text && text.length > 0
              ? text
              : "No he obtenido texto en la respuesta (p. ej. filtro de seguridad o respuesta vacía). Reformula la pregunta o añade más contexto.",
        },
      ]);
    } catch (error) {
      console.error("Chat error:", error);
      const raw = error instanceof Error ? error.message : String(error);
      const blocked =
        /API_KEY_SERVICE_BLOCKED|PERMISSION_DENIED|403|blocked/i.test(raw) ||
        raw.includes("generativelanguage.googleapis.com");
      const friendly = blocked
        ? [
            "**La API de Gemini está bloqueada para esta clave** (Google devuelve `API_KEY_SERVICE_BLOCKED` o permiso denegado). Suele deberse a la configuración en Google Cloud / IA, no al código de la web.",
            "",
            "**Qué revisar:**",
            "1. Crea o usa una clave desde **[Google AI Studio](https://aistudio.google.com/apikey)** (recomendado para Gemini) y pégala en `VITE_GEMINI_API_KEY` en `.env.local`.",
            "2. Si usas clave de **Google Cloud Console**: en *APIs y servicios* → *Biblioteca*, activa **Generative Language API**. En *Credenciales*, edita la clave y en *Restricciones de API* permite esa API (o quita restricciones para probar).",
            "3. Comprueba **políticas de organización** del proyecto: a veces bloquean `generativelanguage.googleapis.com`.",
            "4. **Facturación**: algunos proyectos exigen cuenta de facturación activa en GCP.",
            "",
            "Mientras lo solucionas, puedes usar el **formulario de contacto** de esta página.",
          ].join("\n")
        : `No pude completar la respuesta. ${raw.slice(0, 280)}${raw.length > 280 ? "…" : ""}\n\nRevisa la clave, el modelo **${GEMINI_MODEL}** y vuelve a intentar, o usa el formulario de contacto.`;
      setMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          role: "model",
          content: friendly,
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key !== "Enter" || e.shiftKey) return;
    e.preventDefault();
    void handleSend();
  };

  return (
    <div className="flex flex-col h-full min-h-[360px] max-h-[520px]">
      <div className="mb-3 shrink-0">
        <h3 className="text-lg font-bold text-white">
          {isContact ? "Orientación previa al contacto" : "Asesor ESG Nfq"}
        </h3>
        <p className="text-xs text-slate-500 leading-snug">
          {isContact
            ? "Sugerencias sobre el tipo de experto; la respuesta definitiva la dará el equipo."
            : "Resuelve dudas sobre servicios y capacidades."}
        </p>
      </div>

      {apiKeyMissing && (
        <div className="mb-3 flex gap-2 rounded-lg border border-amber-500/35 bg-amber-500/10 px-3 py-2 text-xs text-amber-200/95">
          <AlertCircle className="h-4 w-4 shrink-0 mt-0.5 text-amber-500" aria-hidden />
          <p>
            Añade <code className="rounded bg-slate-900/80 px-1 py-0.5 text-[0.65rem]">VITE_GEMINI_API_KEY</code> o{" "}
            <code className="rounded bg-slate-900/80 px-1 py-0.5 text-[0.65rem]">GEMINI_API_KEY</code> en{" "}
            <code className="rounded bg-slate-900/80 px-1 py-0.5 text-[0.65rem]">.env.local</code> y reinicia{" "}
            <code className="rounded bg-slate-900/80 px-1 py-0.5 text-[0.65rem]">npm run dev</code>.
          </p>
        </div>
      )}

      {initError && (
        <div className="mb-3 flex gap-2 rounded-lg border border-red-500/35 bg-red-500/10 px-3 py-2 text-xs text-red-200/95">
          <AlertCircle className="h-4 w-4 shrink-0 mt-0.5 text-red-400" aria-hidden />
          <p>{initError}</p>
        </div>
      )}

      <div
        ref={scrollRef}
        className="flex-1 min-h-0 overflow-y-auto overflow-x-hidden pr-2 mb-3 scroll-smooth"
        role="log"
        aria-live="polite"
        aria-relevant="additions"
      >
        <div className="space-y-3">
          {messages.map((msg) => (
            <div key={msg.id} className={`flex gap-2 ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
              {msg.role === "model" && (
                <div className="w-7 h-7 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center shrink-0">
                  <Bot className="w-4 h-4 text-amber-500" aria-hidden />
                </div>
              )}
              <div
                className={`max-w-[88%] rounded-xl p-3 text-sm ${
                  msg.role === "user"
                    ? "bg-amber-500 text-slate-900 rounded-tr-sm"
                    : "bg-slate-800 border border-slate-700 text-slate-200 rounded-tl-sm"
                }`}
              >
                {msg.role === "user" ? (
                  <p>{msg.content}</p>
                ) : (
                  <div className="prose prose-sm prose-invert max-w-none prose-p:leading-relaxed prose-pre:bg-slate-900 prose-pre:text-slate-300">
                    <Markdown>{msg.content}</Markdown>
                  </div>
                )}
              </div>
              {msg.role === "user" && (
                <div className="w-7 h-7 rounded-full bg-slate-700 flex items-center justify-center shrink-0">
                  <User className="w-4 h-4 text-slate-300" aria-hidden />
                </div>
              )}
            </div>
          ))}
          {isLoading && (
            <div className="flex gap-2 justify-start">
              <div className="w-7 h-7 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center shrink-0">
                <Bot className="w-4 h-4 text-amber-500" aria-hidden />
              </div>
              <div className="bg-slate-800 border border-slate-700 rounded-xl rounded-tl-sm p-3 flex items-center gap-2">
                <Loader2 className="w-4 h-4 animate-spin text-amber-500" aria-hidden />
                <span className="text-xs text-slate-400">Escribiendo…</span>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="flex gap-2 pt-3 border-t border-slate-700 shrink-0">
        <Input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={onKeyDown}
          placeholder={isContact ? "Describe tu caso o duda…" : "Escribe tu pregunta…"}
          className="flex-1 bg-slate-800 border-slate-700 text-white placeholder:text-slate-500 focus-visible:ring-amber-500 text-sm h-9"
          disabled={isLoading}
          autoComplete="off"
          name="chat-assistant-input"
        />
        <Button
          type="button"
          onClick={() => void handleSend()}
          disabled={isLoading || !input.trim()}
          className="bg-amber-500 text-slate-900 hover:bg-amber-600 shrink-0"
          size="sm"
        >
          <Send className="w-4 h-4" />
        </Button>
      </div>
    </div>
  );
}
