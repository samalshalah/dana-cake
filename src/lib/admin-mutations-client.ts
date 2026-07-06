import type {
  BakeryImportRowInput,
  BakeryProductInput,
} from "@/lib/product-storage-compat";
import type { InquiryStatus } from "@/lib/inquiry-status";

export type ProductInput = BakeryProductInput;

export interface BlogPostInput {
  id?: number;
  title: string;
  slug?: string;
  excerpt?: string;
  content: string;
  seoTitle?: string;
  seoDescription?: string;
  category?: string;
  tags?: string;
  featuredImageUrl?: string | null;
  published?: boolean;
}

export type ImportRowInput = BakeryImportRowInput;

export interface ImportResult {
  inserted: number;
  updated: number;
  skipped: number;
  errors: { row: number; sku: string; message: string }[];
  brandsCreated: string[];
  categoriesCreated: string[];
}

async function callAdminMutation<T>(action: string, args: unknown[]): Promise<T> {
  const res = await fetch("/api/admin/mutations", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ action, args }),
  });
  if (!res.ok) {
    const data = (await res.json().catch(() => ({}))) as { error?: string };
    throw new Error(data.error || `Admin action failed (HTTP ${res.status})`);
  }
  return (await res.json()) as T;
}

export function upsertProduct(input: ProductInput) {
  return callAdminMutation<{ ok: true }>("upsertProduct", [input]);
}

export function deleteProduct(id: number) {
  return callAdminMutation<{ ok: true }>("deleteProduct", [id]);
}

export function setProductStock(
  id: number,
  patch: { inStock?: boolean; quantity?: number | null }
) {
  return callAdminMutation<{ ok: true }>("setProductStock", [id, patch]);
}

export function adjustProductQuantity(id: number, delta: number) {
  return callAdminMutation<{ ok: true }>("adjustProductQuantity", [id, delta]);
}

export function upsertBrand(input: {
  id?: number;
  name: string;
  description?: string;
  logoUrl?: string | null;
  website?: string;
  featured?: boolean;
}) {
  return callAdminMutation<{ ok: true }>("upsertBrand", [input]);
}

export function deleteBrand(id: number) {
  return callAdminMutation<{ ok: true }>("deleteBrand", [id]);
}

export function upsertCategory(input: {
  id?: number;
  name: string;
  description?: string;
  imageUrl?: string | null;
}) {
  return callAdminMutation<{ ok: true }>("upsertCategory", [input]);
}

export function deleteCategory(id: number) {
  return callAdminMutation<{ ok: true }>("deleteCategory", [id]);
}

export function setOrderStatus(
  id: number,
  status: "pending" | "ready" | "completed" | "cancelled"
) {
  return callAdminMutation<{ ok: true }>("setOrderStatus", [id, status]);
}

export function setCakeInquiryStatus(id: number, status: InquiryStatus) {
  return callAdminMutation<{ ok: true }>("setCakeInquiryStatus", [id, status]);
}

export function setWeddingInquiryStatus(id: number, status: InquiryStatus) {
  return callAdminMutation<{ ok: true }>("setWeddingInquiryStatus", [id, status]);
}

export function bulkDeleteProducts(ids: number[]) {
  return callAdminMutation<{ deleted: number }>("bulkDeleteProducts", [ids]);
}

export function bulkApplyDiscount(
  ids: number[],
  mode: "percent" | "flat" | "clear",
  value?: number
) {
  return callAdminMutation<{ updated: number }>("bulkApplyDiscount", [
    ids,
    mode,
    value,
  ]);
}

export function bulkSetInStock(ids: number[], inStock: boolean) {
  return callAdminMutation<{ updated: number }>("bulkSetInStock", [ids, inStock]);
}

export function bulkSetFeatured(ids: number[], featured: boolean) {
  return callAdminMutation<{ updated: number }>("bulkSetFeatured", [
    ids,
    featured,
  ]);
}

export function bulkRegenerateDescriptions(ids: number[]) {
  return callAdminMutation<{ updated: number }>("bulkRegenerateDescriptions", [
    ids,
  ]);
}

export function previewSeoDescription(input: {
  name: string;
  category: string;
  occasion: string;
  occasionName?: string;
  servings?: string;
  dietaryInfo?: string;
  brand?: string;
}) {
  return callAdminMutation<string>("previewSeoDescription", [input]);
}

export function previewSeoTitle(input: {
  name: string;
  category: string;
  occasion: string;
  servings?: string;
  brand?: string;
}) {
  return callAdminMutation<string>("previewSeoTitle", [input]);
}

export function upsertBlogPost(input: BlogPostInput) {
  return callAdminMutation<{ ok: true }>("upsertBlogPost", [input]);
}

export function deleteBlogPost(id: number) {
  return callAdminMutation<{ ok: true }>("deleteBlogPost", [id]);
}

export function runImport(rows: ImportRowInput[]) {
  return callAdminMutation<ImportResult>("runImport", [rows]);
}
