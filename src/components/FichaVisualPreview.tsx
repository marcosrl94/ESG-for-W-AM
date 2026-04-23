import type { DomainAmbito } from "../lib/credentialMeta";
import { CaseDeliverableGallery } from "./DeliverableInfographics";
import { HelenaDataTablePreview } from "./previews/HelenaDataTablePreview";
import { AlquidNetZeroPreviews } from "./previews/AlquidNetZeroPreviews";
import { PoliticasMarcoISPreview } from "./previews/PoliticasMarcoISPreview";
import { ObjetivosInversionSosteniblePreview } from "./previews/ObjetivosInversionSosteniblePreview";
import { CrisRevenueTransitionPreview } from "./previews/CrisRevenueTransitionPreview";
import { MifidDecisionTreePreview } from "./previews/MifidDecisionTreePreview";

const HELENA_PROJECT = "Helena VDC: sostenibilidad dentro de la plataforma";
const ALQUID_PROJECT = "ALQUID Net Zero";
const POLITICAS_PROJECT = "Políticas de Exclusión y producto sostenible";
const OBJETIVOS_PROJECT = "Objetivos inversión sostenible";
const CRIS_PROJECT = "Sistema Integrado Riesgos Climáticos (CRIS)";
const MIFID_PROJECT = "Implementación MiFID ESG";

export function CredentialVisualPreview({
  domain,
  lens,
  slug,
  project,
}: {
  domain: DomainAmbito;
  lens: string;
  slug: string;
  project?: string;
}) {
  if (project === HELENA_PROJECT) {
    return <HelenaDataTablePreview />;
  }
  if (project === ALQUID_PROJECT) {
    return <AlquidNetZeroPreviews />;
  }
  if (project === POLITICAS_PROJECT) {
    return <PoliticasMarcoISPreview />;
  }
  if (project === OBJETIVOS_PROJECT) {
    return <ObjetivosInversionSosteniblePreview />;
  }
  if (project === CRIS_PROJECT) {
    return <CrisRevenueTransitionPreview />;
  }
  if (project === MIFID_PROJECT) {
    return <MifidDecisionTreePreview />;
  }
  return <CaseDeliverableGallery domain={domain} lens={lens} slug={slug} />;
}
