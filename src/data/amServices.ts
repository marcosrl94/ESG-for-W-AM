/**
 * Servicios — Asset Management y sostenibilidad.
 * La UI principal de pilares vive en `ServiciosPillarOfferCard` (`PillarOffer.tsx`).
 */

export const amServicesSectionLead =
  "Gestoras y plataformas: inversión responsable (RI), registro y reporting SFDR (marco vigente; arts. 8 y 9, PAIs, EET), MiFID II/IDD, datos hasta maestro de instrumentos, stewardship y reconciliación folleto–cartera–sistemas, con foco en información defendible ante la evolución normativa.";

export type AmServiceCard = {
  title: string;
  body: string;
};

/** Las seis líneas de trabajo (referencia de contenido; la presentación es por pilar en Nuestros servicios). */
export const AM_SERVICE_CARDS: AmServiceCard[] = [
  {
    title: "Modelo y producto — inversión sostenible",
    body:
      "RACI y flujos entre RI, gestión, producto, compliance y operaciones para que cartera, clasificación SFDR y reporting tiren del mismo maestro y del mismo comité.",
  },
  {
    title: "Gobierno de producto y claims",
    body:
      "Marcaje y documentación precontractual (Anexo II, SFDR vigente) alineados con exclusiones y benchmark; trazabilidad a composición de cartera y preparación a nuevas categorías de producto donde aplique; historial de cambios y evidencias para comité, compliance y red B2B2C.",
  },
  {
    title: "Datos ESG, clima y alineación de cartera",
    body:
      "PAIs, taxonomía y datos de emisor alineados con posición por ISIN; linaje hasta maestro; GHG (p. ej. PCAF); portfolio alignment y trayectorias Net Zero (descarbonización, escenarios) con expectativas de reporting climático y de producto coherentes con el mandato.",
  },
  {
    title: "MiFID, SFDR, EET y reporting de producto",
    body:
      "Preferencias e idoneidad (MiFID II/IDD) conectadas a PAIs, periodic disclosure y EET; mismas cifras en CRM, OMS y plantillas a cliente/distribuidor.",
  },
  {
    title: "Stewardship y active ownership",
    body:
      "Política de voto, instrucciones al proxy y log de engagement; exclusiones por controversia con trazabilidad a posición y mandato para depositario y cliente.",
  },
  {
    title: "Private markets ESG",
    body:
      "DDQ, covenants y seguimiento de participadas ligados a salidas recurrentes a LPs: plantillas por deal/hold/exit y KPIs comparables entre vehículos.",
  },
];
