import type { SiteSettings } from "./types";
import { DEFAULTS } from "./defaults";

export interface LocalSeoPage {
  slug: string;
  area: string;
  title: string;
  metaDescription: string;
  h1: string;
  intro: string;
  sections: {
    heading: string;
    body: string;
  }[];
}

const AREA_PROFILES = [
  "Leesburg, VA",
  "Ashburn, VA",
  "Loudoun County, VA",
  "Purcellville, VA",
  "Sterling, VA",
  "Reston, VA",
  "Herndon, VA",
  "Fairfax, VA",
  "Middleburg, VA",
  "Northern Virginia",
] as const;

function slugify(value: string): string {
  return value
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function storeName(settings: SiteSettings): string {
  return settings.store?.name || DEFAULTS.storeName;
}

function city(settings: SiteSettings): string {
  return settings.location?.city || settings.seo?.city || DEFAULTS.city;
}

function state(settings: SiteSettings): string {
  return settings.location?.state || DEFAULTS.state;
}

export function getLocalSeoPages(settings: SiteSettings): LocalSeoPage[] {
  const name = storeName(settings);
  const marketCity = city(settings);
  const marketState = state(settings);
  const address = settings.store?.address || settings.location?.address || "";
  const phone = settings.store?.phone || settings.location?.phone || "";
  const market = marketState ? `${marketCity}, ${marketState}` : marketCity;

  return AREA_PROFILES.map((area) => {
    const nearbyPhrase =
      area === `${marketCity}, ${marketState}` || area === marketCity
        ? `in ${market}`
        : `near ${area}`;

    return {
      slug: slugify(area),
      area,
      title: `Custom Cakes ${nearbyPhrase} | ${name}`,
      metaDescription: `Request custom cakes, wedding cakes, birthday cakes, cupcakes, dessert tables, cake pops, and seasonal bakery specials from ${name} ${nearbyPhrase}.`,
      h1:
        area === `${marketCity}, ${marketState}` || area === marketCity
          ? `${name} Custom Cakes in ${market}`
          : `Custom Cakes Near ${area}`,
      intro: `${name} helps customers ${nearbyPhrase} plan custom cakes, wedding cakes, cupcakes, desserts, and celebration sweets. Browse the bakery menu, request a custom quote, or send a wedding inquiry for tasting and event details.`,
      sections: [
        {
          heading: `Custom cakes and birthday cakes ${nearbyPhrase}`,
          body: `${name} supports custom cake requests with event date, guest count, serving size, flavor, filling, budget, and design inspiration fields so the bakery team can quote the right cake for the celebration.`,
        },
        {
          heading: `Wedding cakes and dessert tables ${nearbyPhrase}`,
          body: `Wedding inquiries collect venue details, guest count, tasting interest, dessert preferences, and inspiration links for couples planning wedding cakes, cupcakes, cake pops, chocolate-covered strawberries, and dessert tables.`,
        },
        {
          heading: `Online preorders for simple bakery items`,
          body: `Cupcakes, dessert boxes, cookies, cake pops, chocolate-covered strawberries, and seasonal specials can stay in the simple menu and checkout flow when they do not require a custom quote.`,
        },
        {
          heading: `Visit and pickup details for ${market}`,
          body: `${address ? `${name} is located at ${address}. ` : ""}Pickup, delivery, and lead-time details are confirmed by the bakery team after orders or inquiries are reviewed.${phone ? ` For questions, call ${phone}.` : ""}`,
        },
      ],
    };
  });
}

export function getLocalSeoPageBySlug(
  settings: SiteSettings,
  slug: string
): LocalSeoPage | null {
  return getLocalSeoPages(settings).find((page) => page.slug === slug) ?? null;
}
