import { DEFAULTS } from "./defaults";
import type { SiteSettings } from "./types";

export function bakeryPolicyPlace(settings: SiteSettings): string {
  const city = settings.location?.city || settings.seo?.city || DEFAULTS.city;
  const state = settings.location?.state || DEFAULTS.state;
  if (city === DEFAULTS.city && state === DEFAULTS.state) return "local";
  return state ? `${city}, ${state}` : city;
}

export function bakeryPolicyName(settings: SiteSettings): string {
  return `${bakeryPolicyPlace(settings)} bakery pickup and custom order policies`;
}

export function bakeryPolicyFooterText(settings: SiteSettings): string {
  return `Orders follow ${bakeryPolicyName(settings)}`;
}

export function checkoutTermsText(settings: SiteSettings): string {
  const storeName = settings.store?.name || DEFAULTS.storeName;
  return `I agree to follow ${storeName} pickup, delivery, and custom order policies.`;
}
