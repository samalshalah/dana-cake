/**
 * import-csv.ts — CSV parsing for product imports.
 *
 * Built around a bakery inventory export, with loose column-name detection
 * for common spreadsheet headers.
 *
 * Some exports wrap every cell as `="value"` to preserve leading zeros on
 * SKUs. We strip the leading `=` before unquoting.
 */

import "server-only";
import { normalizeImportedProductName } from "./seo-generator";

export interface ParsedRow {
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
  rawIndex: number;
  warnings: string[];
}

const HEADER_ALIASES: Record<keyof Omit<ParsedRow, "rawIndex" | "warnings">, string[]> = {
  sku: ["sku", "id", "product id"],
  name: ["product", "name", "product name", "online title"],
  category: ["category", "master category"],
  brand: ["brand", "vendor"],
  occasionName: ["occasion", "event", "theme", "style", "design style"],
  price: ["current price", "price", "price (catalog)", "unit price (inventory)"],
  quantity: ["available", "quantity", "qty"],
  servings: ["servings", "serves", "size", "serving size"],
  dietaryInfo: ["dietary", "dietary info", "allergens", "allergen notes"],
  inStock: ["is available online", "is pos available"],
};

function parseLine(line: string): string[] {
  const out: string[] = [];
  let cur = "";
  let inQuotes = false;
  for (let i = 0; i < line.length; i++) {
    const c = line[i];
    if (c === '"') {
      if (inQuotes && line[i + 1] === '"') {
        cur += '"';
        i++;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (c === "," && !inQuotes) {
      out.push(cur);
      cur = "";
    } else {
      cur += c;
    }
  }
  out.push(cur);
  return out;
}

function unwrapCell(raw: string): string {
  let v = raw.trim();
  if (v.startsWith('="') && v.endsWith('"')) v = v.slice(2, -1);
  else if (v.startsWith("=")) v = v.slice(1);
  return v.trim();
}

function findHeaderIndex(headers: string[], aliases: string[]): number {
  const norm = (s: string) => s.toLowerCase().trim();
  const lower = headers.map(norm);
  for (const alias of aliases) {
    const idx = lower.indexOf(norm(alias));
    if (idx >= 0) return idx;
  }
  return -1;
}

export function titleCase(s: string): string {
  if (!s) return s;
  return s
    .toLowerCase()
    .split(/\s+/)
    .map((w) => (w.length > 0 ? w[0].toUpperCase() + w.slice(1) : w))
    .join(" ");
}

export function normalizeCategory(raw: string): string {
  const c = raw.toLowerCase().trim();
  if (c.includes("wedding")) return "Wedding Cakes";
  if (c.includes("custom") || c.includes("cake")) return "Cakes";
  if (c.includes("cupcake")) return "Cupcakes";
  if (c.includes("cookie")) return "Cookies";
  if (c.includes("pastry")) return "Pastries";
  if (c.includes("dessert")) return "Desserts";
  return titleCase(raw);
}

function cleanBakeryField(raw: string): string {
  return raw.replace(/\s+/g, " ").trim();
}

interface ParseResult {
  rows: ParsedRow[];
  errors: { row: number; message: string }[];
  detectedColumns: Partial<Record<keyof ParsedRow, string>>;
}

export function parseInventoryCsv(text: string): ParseResult {
  const lines = text.split(/\r?\n/).filter((l) => l.trim().length > 0);
  if (lines.length < 2) {
    return { rows: [], errors: [{ row: 0, message: "CSV is empty or missing rows" }], detectedColumns: {} };
  }

  const headers = parseLine(lines[0]).map(unwrapCell);
  const colIdx: Record<string, number> = {};
  const detected: Partial<Record<keyof ParsedRow, string>> = {};
  for (const [field, aliases] of Object.entries(HEADER_ALIASES)) {
    const idx = findHeaderIndex(headers, aliases);
    colIdx[field] = idx;
    if (idx >= 0) detected[field as keyof ParsedRow] = headers[idx];
  }

  const errors: { row: number; message: string }[] = [];
  const rows: ParsedRow[] = [];

  for (let i = 1; i < lines.length; i++) {
    const cells = parseLine(lines[i]).map(unwrapCell);
    const get = (field: string): string => {
      const idx = colIdx[field];
      return idx >= 0 ? cells[idx] ?? "" : "";
    };

    const sku = get("sku");
    const name = normalizeImportedProductName(get("name"));
    const rawCategory = get("category");
    const rawBrand = get("brand");
    const occasionName = get("occasionName");
    const priceStr = get("price");
    const qtyStr = get("quantity");
    const servingsRaw = get("servings");
    const dietaryRaw = get("dietaryInfo");
    const inStockRaw = get("inStock");

    const warnings: string[] = [];

    if (!sku) {
      errors.push({ row: i + 1, message: "Missing SKU" });
      continue;
    }
    if (!name) {
      errors.push({ row: i + 1, message: `Row ${i + 1} (SKU ${sku}): missing name` });
      continue;
    }
    const price = Math.round(parseFloat(priceStr) || 0);
    if (price <= 0) {
      errors.push({
        row: i + 1,
        message: `Row ${i + 1} (${name}): no price found; skipped`,
      });
      continue;
    }

    const quantity = parseInt(qtyStr, 10);
    const finalQty = isNaN(quantity) ? 0 : quantity;

    const category = normalizeCategory(rawCategory);
    const servings = cleanBakeryField(servingsRaw);
    if (!servings) {
      warnings.push("Servings or size value missing; left blank");
    }

    const dietaryInfo = cleanBakeryField(dietaryRaw);

    let inStock = finalQty > 0;
    if (inStockRaw) {
      const v = inStockRaw.toLowerCase();
      if (v === "false" || v === "no" || v === "0") inStock = false;
    }

    rows.push({
      sku,
      name,
      category,
      brand: rawBrand,
      occasionName: occasionName || "",
      price,
      quantity: finalQty,
      servings,
      dietaryInfo,
      inStock,
      rawIndex: i + 1,
      warnings,
    });
  }

  return { rows, errors, detectedColumns: detected };
}
