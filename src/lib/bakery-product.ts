import type { ProductStorageSource } from "./product-storage-compat";

export type BakeryProductSource = ProductStorageSource;

export interface BakeryProduct {
  name: string;
  productType: string;
  occasion: string;
  designStyle: string;
  description: string;
  basePrice: number;
  startingPrice: number;
  servingsLabel: string;
  servingsMin: number | null;
  servingsMax: number | null;
  leadTimeLabel: string;
  leadTimeDays: number | null;
  allergensLabel: string;
  dietaryInfo: string;
  available: boolean;
  featured: boolean;
  seasonal: boolean;
  orderMode: "cart" | "inquiry";
  occasionTags: string[];
  designElements: string[];
  tags: string[];
  flavorOptions: string[];
  fillingOptions: string[];
  allergens: string[];
}

const QUOTE_ONLY_TERMS = ["custom", "wedding"];

function clean(value: string | null | undefined): string {
  return value?.trim() ?? "";
}

function parseListField(value: string | null | undefined): string[] {
  const raw = clean(value);
  if (!raw) return [];

  try {
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return parsed
        .filter((item): item is string => typeof item === "string")
        .map((item) => item.trim())
        .filter(Boolean);
    }
  } catch {
    // Fall through to delimiter parsing.
  }

  return raw
    .split(/[,;|]/)
    .map((item) => item.trim())
    .filter(Boolean);
}

function parseFlavorBundle(value: string | null | undefined): {
  flavorOptions: string[];
  fillingOptions: string[];
} {
  const raw = clean(value);
  if (!raw) return { flavorOptions: [], fillingOptions: [] };

  try {
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return {
        flavorOptions: parsed.filter((item): item is string => typeof item === "string"),
        fillingOptions: [],
      };
    }
    if (parsed && typeof parsed === "object") {
      const data = parsed as { flavors?: unknown; fillings?: unknown };
      return {
        flavorOptions: Array.isArray(data.flavors)
          ? data.flavors.filter((item): item is string => typeof item === "string")
          : [],
        fillingOptions: Array.isArray(data.fillings)
          ? data.fillings.filter((item): item is string => typeof item === "string")
          : [],
      };
    }
  } catch {
    // Fall through to delimiter parsing.
  }

  return { flavorOptions: parseListField(raw), fillingOptions: [] };
}

function parseServingsRange(label: string): {
  servingsMin: number | null;
  servingsMax: number | null;
} {
  const numbers = label.match(/\d+/g)?.map((value) => parseInt(value, 10)) ?? [];
  if (numbers.length === 0) return { servingsMin: null, servingsMax: null };
  if (numbers.length === 1) return { servingsMin: numbers[0], servingsMax: numbers[0] };
  return {
    servingsMin: Math.min(numbers[0], numbers[1]),
    servingsMax: Math.max(numbers[0], numbers[1]),
  };
}

function parseLeadTimeDays(label: string): number | null {
  const match = label.match(/\d+/);
  return match ? parseInt(match[0], 10) : null;
}

function isSeasonalProduct(product: Pick<BakeryProductSource, "name" | "productType" | "occasion">, tags: string[]): boolean {
  const haystack = `${product.name} ${product.productType} ${product.occasion} ${tags.join(" ")}`.toLowerCase();
  return /\b(seasonal|holiday|christmas|valentine|easter|fall|spring|summer|winter)\b/.test(haystack);
}

export function getUnitPrice(
  product: Pick<BakeryProductSource, "price" | "salePrice">
): number {
  return product.salePrice ?? product.price;
}

export function isQuoteOnlyProduct(
  product:
    | Pick<BakeryProductSource, "name" | "productType" | "occasion">
    | Pick<BakeryProduct, "name" | "productType" | "occasion">
): boolean {
  const haystack = `${product.name} ${product.productType} ${product.occasion}`.toLowerCase();
  return QUOTE_ONLY_TERMS.some((term) => haystack.includes(term));
}

export function toBakeryProduct(product: BakeryProductSource): BakeryProduct {
  const { flavorOptions, fillingOptions } = parseFlavorBundle(product.flavorOptions);
  const designElements = parseListField(product.designElements);
  const occasionTags = parseListField(product.occasionTags);
  const allergens = parseListField(product.allergens);
  const occasion = clean(product.occasion) || "Everyday";
  const servingsLabel = clean(product.servingsLabel);
  const leadTimeLabel = clean(product.leadTimeLabel);
  const { servingsMin, servingsMax } = parseServingsRange(servingsLabel);
  const tags = [...new Set([...occasionTags, ...designElements])];

  return {
    name: product.name,
    productType: product.productType,
    occasion,
    designStyle: designElements[0] ?? occasion ?? "Bakery design",
    description: clean(product.description),
    basePrice: product.price,
    startingPrice: getUnitPrice(product),
    servingsLabel,
    servingsMin,
    servingsMax,
    leadTimeLabel,
    leadTimeDays: parseLeadTimeDays(leadTimeLabel),
    allergensLabel: clean(product.allergens),
    dietaryInfo: clean(product.allergens),
    available: product.inStock !== false,
    featured: product.featured === true,
    seasonal: isSeasonalProduct(product, tags),
    orderMode: isQuoteOnlyProduct(product) ? "inquiry" : "cart",
    occasionTags,
    designElements,
    tags,
    flavorOptions,
    fillingOptions,
    allergens,
  };
}

