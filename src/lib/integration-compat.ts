import type { SiteSettings } from "./types";

type Integrations = NonNullable<SiteSettings["integrations"]>;

export function externalMenuUrl(integrations: Integrations): string {
  return integrations.weedmaps_url ?? "";
}

export function withExternalMenuUrl(
  integrations: Integrations,
  value: string
): Integrations {
  return { ...integrations, weedmaps_url: value };
}

export function externalReviewUrl(integrations: Integrations): string {
  return integrations.leafly_url ?? "";
}

export function withExternalReviewUrl(
  integrations: Integrations,
  value: string
): Integrations {
  return { ...integrations, leafly_url: value };
}
