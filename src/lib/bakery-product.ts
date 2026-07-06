import {
  productStorageDesignElements,
  productStorageDietaryInfo,
  productStorageOccasion,
  productStorageOccasionTags,
  productStorageServings,
  type ProductStorageSource,
} from "./product-storage-compat";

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
  leadTimeLabel: string;
  dietaryInfo: string;
  available: boolean;
  featured: boolean;
  orderMode: "cart" | "inquiry";
  occasionTags: string[];
  designElements: string[];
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

export function getUnitPrice(
  product: Pick<BakeryProductSource, "price" | "salePrice">
): number {
  return product.salePrice ?? product.price;
}

export function isQuoteOnlyProduct(
  product:
    | Pick<BakeryProductSource, "name" | "category"> &
        Parameters<typeof productStorageOccasion>[0]
    | Pick<BakeryProduct, "name" | "productType" | "occasion">
): boolean {
  const productType = "productType" in product ? product.productType : product.category;
  const occasion = "occasion" in product ? product.occasion : productStorageOccasion(product);
  const haystack = `${product.name} ${productType} ${occasion}`.toLowerCase();
  return QUOTE_ONLY_TERMS.some((term) => haystack.includes(term));
}

export function toBakeryProduct(product: BakeryProductSource): BakeryProduct {
  const flavorOptions = parseListField(product.flavors);
  const designElements = parseListField(productStorageDesignElements(product));
  const occasionTags = parseListField(productStorageOccasionTags(product));
  const dietaryInfo = productStorageDietaryInfo(product);
  const occasion = productStorageOccasion(product);
  const allergens = parseListField(dietaryInfo);

  return {
    name: product.name,
    productType: product.category,
    occasion: clean(occasion) || "Everyday",
    designStyle: designElements[0] ?? clean(occasion) ?? "Bakery design",
    description: clean(product.description),
    basePrice: product.price,
    startingPrice: getUnitPrice(product),
    servingsLabel: clean(productStorageServings(product)),
    leadTimeLabel: clean(product.weight),
    dietaryInfo: clean(dietaryInfo),
    available: product.inStock !== false,
    featured: product.featured === true,
    orderMode: isQuoteOnlyProduct(product) ? "inquiry" : "cart",
    occasionTags,
    designElements,
    flavorOptions,
    fillingOptions: flavorOptions,
    allergens,
  };
}
