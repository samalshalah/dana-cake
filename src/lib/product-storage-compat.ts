export interface BakeryProductInput {
  id?: number;
  name: string;
  productType: string;
  brandId?: number | null;
  occasion: string;
  servingsLabel: string;
  allergens?: string;
  price: number;
  salePrice?: number | null;
  imageType?: string;
  imageUrl?: string | null;
  description: string;
  occasionTags?: string;
  designElements?: string;
  flavorOptions?: string;
  fillingOptions?: string;
  leadTimeLabel?: string;
  featured?: boolean;
  inStock?: boolean;
  sku?: string | null;
  quantity?: number | null;
  lowStockThreshold?: number | null;
}

export interface ProductStorageSource {
  name: string;
  productType: string;
  occasion: string;
  servingsLabel: string;
  allergens?: string | null;
  price: number;
  salePrice?: number | null;
  description?: string | null;
  occasionTags?: string | null;
  designElements?: string | null;
  flavorOptions?: string | null;
  leadTimeLabel?: string | null;
  inStock?: boolean | null;
  featured?: boolean | null;
}

export interface BakeryImportRowInput {
  sku: string;
  name: string;
  category: string;
  brand: string;
  occasionName: string;
  price: number;
  quantity: number;
  servings: string;
  dietaryInfo: string;
  inStock: boolean;
  occasion: string;
  skip?: boolean;
  description?: string;
}

export interface ProductStorageInput {
  id?: number;
  name: string;
  productType: string;
  brandId?: number | null;
  occasion: string;
  servingsLabel: string;
  allergens?: string;
  price: number;
  salePrice?: number | null;
  imageType?: string;
  imageUrl?: string | null;
  description: string;
  occasionTags?: string;
  designElements?: string;
  flavorOptions?: string;
  leadTimeLabel?: string;
  featured?: boolean;
  inStock?: boolean;
  sku?: string | null;
  quantity?: number | null;
  lowStockThreshold?: number | null;
}

export type ProductStorageValues = Omit<ProductStorageInput, "id"> & {
  archivedAt?: Date | null;
};

export type CompleteProductStorageValues = {
  name: string;
  productType: string;
  brandId: number | null;
  occasion: string;
  servingsLabel: string;
  allergens: string;
  price: number;
  salePrice: number | null;
  imageType: string;
  imageUrl: string | null;
  description: string;
  occasionTags: string;
  designElements: string;
  flavorOptions: string;
  leadTimeLabel: string;
  featured: boolean;
  inStock: boolean;
  sku: string | null;
  quantity: number | null;
  lowStockThreshold: number | null;
  archivedAt: Date | null;
};

function parseList(value: string | undefined): string[] {
  if (!value) return [];
  try {
    const parsed = JSON.parse(value);
    if (Array.isArray(parsed)) {
      return parsed.filter((item): item is string => typeof item === "string");
    }
  } catch {
    // Keep delimiter parsing for admin-entered values.
  }
  return value
    .split(/[,;|]/)
    .map((item) => item.trim())
    .filter(Boolean);
}

function mergeFlavorAndFillingOptions(input: BakeryProductInput): string {
  const flavors = parseList(input.flavorOptions);
  const fillings = parseList(input.fillingOptions);
  return JSON.stringify({ flavors, fillings });
}

export function toProductStorageInput(input: BakeryProductInput): ProductStorageInput {
  const { flavorOptions, fillingOptions, ...rest } = input;

  return {
    ...rest,
    flavorOptions: mergeFlavorAndFillingOptions({
      ...input,
      flavorOptions,
      fillingOptions,
    }),
  };
}

export function toProductStorageValues(input: {
  name: string;
  productType: string;
  brandId?: number | null;
  occasion: string;
  servingsLabel?: string;
  allergens?: string;
  price: number;
  salePrice?: number | null;
  imageType?: string;
  imageUrl?: string | null;
  description: string;
  occasionTags?: string;
  designElements?: string;
  flavorOptions?: string;
  fillingOptions?: string;
  leadTimeLabel?: string;
  featured?: boolean;
  inStock?: boolean;
  sku?: string | null;
  quantity?: number | null;
  lowStockThreshold?: number | null;
  archivedAt?: Date | null;
}): ProductStorageValues {
  const { flavorOptions, fillingOptions, ...rest } = input;

  return {
    ...rest,
    servingsLabel: input.servingsLabel ?? "",
    allergens: input.allergens ?? "",
    flavorOptions: mergeFlavorAndFillingOptions({
      name: input.name,
      productType: input.productType,
      occasion: input.occasion,
      servingsLabel: input.servingsLabel ?? "",
      allergens: input.allergens,
      price: input.price,
      description: input.description,
      flavorOptions,
      fillingOptions,
    }),
    leadTimeLabel: input.leadTimeLabel ?? "",
  };
}

export function toCompleteProductStorageValues(input: Parameters<
  typeof toProductStorageValues
>[0]): CompleteProductStorageValues {
  const storageValues = toProductStorageValues(input);

  return {
    name: storageValues.name,
    productType: storageValues.productType,
    brandId: storageValues.brandId ?? null,
    occasion: storageValues.occasion,
    servingsLabel: storageValues.servingsLabel,
    allergens: storageValues.allergens ?? "",
    price: storageValues.price,
    salePrice: storageValues.salePrice ?? null,
    imageType: storageValues.imageType ?? "cake",
    imageUrl: storageValues.imageUrl ?? null,
    description: storageValues.description,
    occasionTags: storageValues.occasionTags ?? "[]",
    designElements: storageValues.designElements ?? "[]",
    flavorOptions: storageValues.flavorOptions ?? "[]",
    leadTimeLabel: storageValues.leadTimeLabel ?? "",
    featured: storageValues.featured ?? false,
    inStock: storageValues.inStock ?? true,
    sku: storageValues.sku ?? null,
    quantity: storageValues.quantity ?? null,
    lowStockThreshold: storageValues.lowStockThreshold ?? 5,
    archivedAt: storageValues.archivedAt ?? null,
  };
}

