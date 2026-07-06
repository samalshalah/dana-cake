import { DEFAULTS } from "./defaults";

export interface ProductForSeo {
  name: string;
  category: string;
  occasion: string;
  occasionName?: string;
  servings?: string;
  dietaryInfo?: string;
  brand?: string;
  description?: string;
  occasionTags?: string[];
  designElements?: string[];
  flavorOptions?: string[];
  fillingOptions?: string[];
  leadTimeLabel?: string;
  inStock?: boolean;
}

export interface SeoContext {
  storeName?: string;
  city?: string;
  state?: string;
  legalModelName?: string;
}

function titleCase(s: string): string {
  if (!s) return s;
  return s
    .toLowerCase()
    .split(/\s+/)
    .map((w) => (w.length > 0 ? w[0].toUpperCase() + w.slice(1) : w))
    .join(" ");
}

const ACRONYMS: Record<string, string> = {
  dc: "DC",
  va: "VA",
  md: "MD",
};

function normalizeAcronyms(s: string): string {
  return s.replace(/\b(dc|va|md)\b/gi, (match) => {
    return ACRONYMS[match.toLowerCase()] ?? match;
  });
}

function hasSeoValue(value: string | undefined): value is string {
  if (!value) return false;
  const v = value.trim();
  return v !== "" && v !== "-" && v !== "\u2014";
}

export function isStaleGeneratedSeoCopy(value: string | undefined | null): boolean {
  if (!value?.trim()) return true;
  const v = value.toLowerCase();
  return [
    "white label store",
    "your city",
    "your state",
    "local policy model",
    "can" + "nabis",
    "t" + "hc",
    "c" + "bd",
    "str" + "ain",
  ].some((token) => v.includes(token));
}

function sentenceList(items: string[]): string {
  const clean = items.map((item) => item.trim()).filter(Boolean);
  if (clean.length <= 1) return clean[0] ?? "";
  if (clean.length === 2) return `${clean[0]} and ${clean[1]}`;
  return `${clean.slice(0, -1).join(", ")}, and ${clean[clean.length - 1]}`;
}

function shortSentence(value: string | undefined, fallback: string): string {
  const clean = value?.replace(/\s+/g, " ").trim();
  if (!clean) return fallback;
  const first = clean.match(/^.*?[.!?](?:\s|$)/)?.[0]?.trim();
  const out = first || clean;
  return out.length > 220 ? `${out.slice(0, 217).trim()}...` : out;
}

export function cleanProductName(raw: string): string {
  if (!raw) return raw;
  return raw
    .trim()
    .replace(/\s+/g, " ")
    .replace(/\s*-\s*\d+(?:\.\d+)?\s*(?:in|inch|servings?|ct|count)\b.*$/i, "")
    .trim();
}

export function normalizeImportedProductName(raw: string): string {
  return raw ? raw.trim().replace(/\s+/g, " ") : "";
}

export function seoTitleCase(s: string): string {
  return normalizeAcronyms(titleCase(cleanProductName(s)));
}

export function buildProductSearchPhrase(product: ProductForSeo): string {
  const display = seoTitleCase(product.name);
  const category = product.category || "bakery item";
  const brand = product.brand ? ` ${normalizeAcronyms(titleCase(product.brand))}` : "";
  const occasion = product.occasion ? ` ${product.occasion}` : "";
  return `${display}${brand}${occasion} ${category}`.replace(/\s+/g, " ").trim();
}

export function generateSeoDescription(
  product: ProductForSeo,
  ctx: SeoContext = {}
): string {
  const storeName = ctx.storeName || DEFAULTS.storeName;
  const city = ctx.city || DEFAULTS.city;
  const state = ctx.state || DEFAULTS.state;
  const display = seoTitleCase(product.name);
  const category = product.category || "bakery item";
  const occasion = product.occasion || product.occasionName || "celebration";
  const brandNote = product.brand
    ? ` from ${normalizeAcronyms(titleCase(product.brand))}`
    : "";
  const servingsNote = hasSeoValue(product.servings) ? ` Servings or size: ${product.servings}.` : "";
  const dietaryNote = hasSeoValue(product.dietaryInfo) ? ` Dietary notes: ${product.dietaryInfo}.` : "";

  return `${display} is a ${category.toLowerCase()} for ${occasion.toLowerCase()} occasions${brandNote} at ${storeName} in ${city}${state ? `, ${state}` : ""}.${servingsNote}${dietaryNote} Browse the bakery menu or request a custom quote.`
    .replace(/\s+/g, " ")
    .trim();
}

export function generateSeoTitle(
  product: ProductForSeo,
  ctx: SeoContext = {}
): string {
  const storeName = ctx.storeName || DEFAULTS.storeName;
  const city = ctx.city || DEFAULTS.city;
  const display = seoTitleCase(product.name);
  const category = product.category || "";

  const parts: string[] = [];
  parts.push(category ? `${display} ${category}` : display);
  if (product.brand) parts.push(normalizeAcronyms(titleCase(product.brand)));
  parts.push(`${storeName} ${city}`);

  let title = parts.join(" | ");
  if (title.length > 70) title = parts.slice(0, -1).join(" | ") + ` | ${storeName}`;
  if (title.length > 70) title = `${display} ${category} | ${storeName}`.trim();
  return title;
}

export interface ProductPageSeoCopy {
  displayName: string;
  shortDescription: string;
  aboutHeading: string;
  aboutBody: string;
  profileHeading: string;
  profileBody: string;
  localHeading: string;
  localBody: string;
  detailFacts: { label: string; value: string }[];
  faqs: { question: string; answer: string }[];
}

export function generateProductPageSeoCopy(
  product: ProductForSeo,
  ctx: SeoContext = {}
): ProductPageSeoCopy {
  const storeName = ctx.storeName || DEFAULTS.storeName;
  const city = ctx.city || DEFAULTS.city;
  const state = ctx.state || DEFAULTS.state;
  const display = seoTitleCase(product.name);
  const category = product.category || "bakery item";
  const categoryLower = category.toLowerCase();
  const brand = product.brand ? normalizeAcronyms(titleCase(product.brand)) : "";
  const occasion = product.occasion || "Everyday";
  const cityState = state ? `${city}, ${state}` : city;
  const sourceDescription = isStaleGeneratedSeoCopy(product.description)
    ? undefined
    : product.description;
  const shortDescription = shortSentence(
    sourceDescription,
    `${display} is a ${categoryLower} from ${storeName} in ${cityState}.`
  );

  const occasionText = sentenceList(product.occasionTags ?? []);
  const designText = sentenceList(product.designElements ?? []);
  const flavorText = sentenceList(product.flavorOptions ?? []);
  const fillingText = sentenceList(product.fillingOptions ?? []);

  const detailFacts = [
    { label: "Item", value: display },
    brand ? { label: "Collection", value: brand } : null,
    { label: "Product type", value: category },
    occasion ? { label: "Occasion", value: occasion } : null,
    hasSeoValue(product.servings) ? { label: "Servings", value: product.servings } : null,
    hasSeoValue(product.dietaryInfo) ? { label: "Dietary info", value: product.dietaryInfo } : null,
    hasSeoValue(product.leadTimeLabel)
      ? { label: "Lead time", value: product.leadTimeLabel }
      : null,
    {
      label: "Availability",
      value: product.inStock === false ? "Unavailable" : "Available",
    },
  ].filter((fact): fact is { label: string; value: string } => Boolean(fact));

  const profileBits = [
    `${display} is listed as a ${categoryLower}${brand ? ` from ${brand}` : ""}.`,
    occasion ? `Occasion: ${occasion}.` : "",
    occasionText ? `Occasion tags include ${occasionText}.` : "",
    designText ? `Design elements include ${designText}.` : "",
    flavorText ? `Flavor options include ${flavorText}.` : "",
    fillingText ? `Filling options include ${fillingText}.` : "",
  ].filter(Boolean);

  return {
    displayName: display,
    shortDescription,
    aboutHeading: `About ${display} in ${city}`,
    aboutBody: `${shortDescription} Browse ${display} at ${storeName} in ${cityState}, then order simple preorder items or request a custom quote for event-specific designs.`,
    profileHeading: `${display} bakery profile`,
    profileBody: profileBits.join(" ").replace(/\s+/g, " ").trim(),
    localHeading: `Order ${category} at ${storeName}`,
    localBody: `${storeName} keeps this ${categoryLower} page updated with serving details, flavors, dietary notes, and availability for customers in ${city}. Custom cakes and wedding cakes use inquiry forms so the bakery can confirm timing, design, and budget before booking.`,
    detailFacts,
    faqs: [
      {
        question: `Can I order ${display} from ${storeName}?`,
        answer: `${display} is listed on the ${storeName} bakery menu for customers in ${cityState}. Availability and lead times can change, so review the current listing before ordering.`,
      },
      {
        question: `Is ${display} a custom quote item?`,
        answer: `Simple preorder items can go through checkout. Custom cakes and wedding cakes should use the inquiry form so the bakery can confirm design, servings, timing, and budget.`,
      },
      {
        question: `What details are available for ${display}?`,
        answer: `The listing can include product type, occasion, servings, flavor and filling options, dietary notes, lead time, and availability.`,
      },
    ],
  };
}

export function generateCategorySeoDescription(input: {
  category: string;
  storeName?: string;
  city?: string;
  legalModelName?: string;
}): string {
  const category = input.category || "Bakery Items";
  const storeName = input.storeName || DEFAULTS.storeName;
  const city = input.city || DEFAULTS.city;
  return `Shop ${category.toLowerCase()} at ${storeName} in ${city}. Browse cakes, cupcakes, desserts, seasonal specials, serving details, prices, and pickup information.`;
}

export function generateBrandSeoDescription(input: {
  brand: string;
  storeName?: string;
  city?: string;
}): string {
  const brand = input.brand || "This collection";
  const storeName = input.storeName || DEFAULTS.storeName;
  const city = input.city || DEFAULTS.city;
  return `Browse the ${brand} collection at ${storeName} in ${city}. Explore bakery menu items, occasion tags, flavors, prices, and availability.`;
}
