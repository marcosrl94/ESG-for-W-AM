import type { DomainAmbito } from "../lib/credentialMeta";
import { CaseDeliverableGallery } from "./DeliverableInfographics";

export function CredentialVisualPreview({
  domain,
  lens,
  slug,
}: {
  domain: DomainAmbito;
  lens: string;
  slug: string;
}) {
  return <CaseDeliverableGallery domain={domain} lens={lens} slug={slug} />;
}
