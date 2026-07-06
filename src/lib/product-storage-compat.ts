export interface BakeryProductInput {
  id?: number;
  name: string;
  category: string;
  brandId?: number | null;
  occasion: string;
  servings: string;
  dietaryInfo?: string;
  price: number;
  salePrice?: number | null;
  imageType?: string;
  imageUrl?: string | null;
  description: string;
  occasionTags?: string;
  designElements?: string;
  flavors?: string;
  weight?: string;
  featured?: boolean;
  inStock?: boolean;
  sku?: string | null;
  quantity?: number | null;
  lowStockThreshold?: number | null;
}

export interface ProductStorageSource {
  name: string;
  category: string;
  strain: string;
  thc: string;
  cbd?: string | null;
  price: number;
  salePrice?: number | null;
  description?: string | null;
  effects?: string | null;
  terpenes?: string | null;
  flavors?: string | null;
  weight?: string | null;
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
  category: string;
  brandId?: number | null;
  strain: string;
  thc: string;
  cbd?: string;
  price: number;
  salePrice?: number | null;
  imageType?: string;
  imageUrl?: string | null;
  description: string;
  effects?: string;
  terpenes?: string;
  flavors?: string;
  weight?: string;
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
  category: string;
  brandId: number | null;
  strain: string;
  thc: string;
  cbd: string;
  price: number;
  salePrice: number | null;
  imageType: string;
  imageUrl: string | null;
  description: string;
  effects: string;
  terpenes: string;
  flavors: string;
  weight: string;
  featured: boolean;
  inStock: boolean;
  sku: string | null;
  quantity: number | null;
  lowStockThreshold: number | null;
  archivedAt: Date | null;
};

export function productStorageOccasion(
  product: Pick<ProductStorageSource, "strain">
): string {
  return product.strain;
}

export function productStorageServings(
  product: Pick<ProductStorageSource, "thc">
): string {
  return product.thc;
}

export function productStorageDietaryInfo(
  product: Pick<ProductStorageSource, "cbd">
): string | null | undefined {
  return product.cbd;
}

export function productStorageOccasionTags(
  product: Pick<ProductStorageSource, "effects">
): string | null | undefined {
  return product.effects;
}

export function productStorageDesignElements(
  product: Pick<ProductStorageSource, "terpenes">
): string | null | undefined {
  return product.terpenes;
}

export function toProductStorageInput(input: BakeryProductInput): ProductStorageInput {
  const {
    occasion,
    servings,
    dietaryInfo,
    occasionTags,
    designElements,
    ...rest
  } = input;

  return {
    ...rest,
    strain: occasion,
    thc: servings,
    cbd: dietaryInfo ?? "",
    effects: occasionTags,
    terpenes: designElements,
  };
}

export function toProductStorageValues(input: {
  name: string;
  category: string;
  brandId?: number | null;
  occasion: string;
  servings?: string;
  dietaryInfo?: string;
  price: number;
  salePrice?: number | null;
  imageType?: string;
  imageUrl?: string | null;
  description: string;
  occasionTags?: string;
  designElements?: string;
  flavors?: string;
  weight?: string;
  featured?: boolean;
  inStock?: boolean;
  sku?: string | null;
  quantity?: number | null;
  lowStockThreshold?: number | null;
  archivedAt?: Date | null;
}): ProductStorageValues {
  const {
    occasion,
    servings,
    dietaryInfo,
    occasionTags,
    designElements,
    ...rest
  } = input;

  return {
    ...rest,
    strain: occasion,
    thc: servings ?? "",
    cbd: dietaryInfo ?? "",
    effects: occasionTags,
    terpenes: designElements,
  };
}

export function toCompleteProductStorageValues(input: Parameters<
  typeof toProductStorageValues
>[0]): CompleteProductStorageValues {
  const storageValues = toProductStorageValues(input);

  return {
    name: storageValues.name,
    category: storageValues.category,
    brandId: storageValues.brandId ?? null,
    strain: storageValues.strain,
    thc: storageValues.thc,
    cbd: storageValues.cbd ?? "",
    price: storageValues.price,
    salePrice: storageValues.salePrice ?? null,
    imageType: storageValues.imageType ?? "cake",
    imageUrl: storageValues.imageUrl ?? null,
    description: storageValues.description,
    effects: storageValues.effects ?? "[]",
    terpenes: storageValues.terpenes ?? "[]",
    flavors: storageValues.flavors ?? "[]",
    weight: storageValues.weight ?? "",
    featured: storageValues.featured ?? false,
    inStock: storageValues.inStock ?? true,
    sku: storageValues.sku ?? null,
    quantity: storageValues.quantity ?? null,
    lowStockThreshold: storageValues.lowStockThreshold ?? 5,
    archivedAt: storageValues.archivedAt ?? null,
  };
}
