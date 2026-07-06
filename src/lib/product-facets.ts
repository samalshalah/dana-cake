import type { Product } from "./data";
import { toBakeryProduct } from "./bakery-product";

export const OCCASION_TYPES = [
  "All",
  "Birthday",
  "Wedding",
  "Baby Shower",
  "Graduation",
  "Holiday",
  "Everyday",
] as const;
export type OccasionFilter = (typeof OCCASION_TYPES)[number];

export const FEELINGS = [
  "Birthday",
  "Wedding",
  "Elegant",
  "Whimsical",
  "Seasonal",
  "Dessert Table",
] as const;

const TAG_ALIASES: Record<string, (typeof FEELINGS)[number]> = {
  birthday: "Birthday",
  party: "Birthday",
  wedding: "Wedding",
  bridal: "Wedding",
  elegant: "Elegant",
  classic: "Elegant",
  formal: "Elegant",
  whimsical: "Whimsical",
  playful: "Whimsical",
  character: "Whimsical",
  seasonal: "Seasonal",
  holiday: "Seasonal",
  christmas: "Seasonal",
  fall: "Seasonal",
  spring: "Seasonal",
  dessert: "Dessert Table",
  table: "Dessert Table",
  shower: "Dessert Table",
};

function canonicalTag(value: string): (typeof FEELINGS)[number] | null {
  const key = value.toLowerCase().replace(/[^a-z]+/g, " ").trim();
  if (!key) return null;
  if ((FEELINGS as readonly string[]).includes(value)) {
    return value as (typeof FEELINGS)[number];
  }

  for (const part of key.split(/\s+/)) {
    const found = TAG_ALIASES[part];
    if (found) return found;
  }
  return TAG_ALIASES[key] ?? null;
}

export function getProductFeelings(product: Product): string[] {
  const bakeryProduct = toBakeryProduct(product);
  const out = new Set<string>();
  for (const tag of bakeryProduct.occasionTags) {
    const found = canonicalTag(tag);
    if (found) out.add(found);
  }

  const text = `${product.name} ${product.description} ${bakeryProduct.occasion} ${bakeryProduct.productType}`.toLowerCase();
  for (const [alias, tag] of Object.entries(TAG_ALIASES)) {
    if (new RegExp(`\\b${alias}\\b`, "i").test(text)) out.add(tag);
  }

  if (/wedding/i.test(bakeryProduct.occasion) || /wedding/i.test(bakeryProduct.productType)) {
    out.add("Wedding");
    out.add("Elegant");
  } else if (/birthday|party/i.test(bakeryProduct.occasion) || /birthday|party/i.test(bakeryProduct.productType)) {
    out.add("Birthday");
  } else if (/seasonal|holiday/i.test(bakeryProduct.occasion) || /seasonal|holiday/i.test(bakeryProduct.productType)) {
    out.add("Seasonal");
  }

  return FEELINGS.filter((tag) => out.has(tag));
}

export function getAvailableFeelings(products: Product[]): string[] {
  const counts = new Map<string, number>();
  for (const product of products) {
    for (const tag of getProductFeelings(product)) {
      counts.set(tag, (counts.get(tag) ?? 0) + 1);
    }
  }
  return FEELINGS.filter((tag) => (counts.get(tag) ?? 0) > 0);
}

export function getAvailableOccasions(products: Product[]): string[] {
  const present = new Set(
    products.map((product) => toBakeryProduct(product).occasion).filter(Boolean)
  );
  return OCCASION_TYPES.filter((occasion) => occasion !== "All" && present.has(occasion));
}
