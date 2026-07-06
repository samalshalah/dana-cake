import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const legacyPropertyPatterns = [
  /\bstrain:\s/,
  /\bthc:\s/,
  /\bcbd:\s/,
  /\beffects:\s/,
  /\bterpenes:\s/,
  /\bweight:\s/,
];

test("product schema exposes bakery product fields instead of legacy domain properties", async () => {
  const source = await readFile("src/lib/schema/products.ts", "utf8");
  const mapperSource = await readFile("src/lib/bakery-product.ts", "utf8");

  for (const pattern of legacyPropertyPatterns) {
    assert.doesNotMatch(source, pattern);
  }

  for (const field of [
    "productType",
    "occasion",
    "servingsLabel",
    "leadTimeLabel",
    "flavorOptions",
    "allergens",
    "designElements",
    "occasionTags",
    "inStock",
  ]) {
    assert.match(source, new RegExp(`\\b${field}:`));
  }

  for (const derivedField of [
    "designStyle",
    "servingsMin",
    "servingsMax",
    "leadTimeDays",
    "fillingOptions",
    "seasonal",
    "available",
  ]) {
    assert.match(mapperSource, new RegExp(`\\b${derivedField}:`));
  }
});

test("shop UI exposes bakery filters for style, flavor, budget, and availability", async () => {
  const source = await readFile("src/components/ShopClient.tsx", "utf8");

  for (const label of [
    "Product type",
    "Occasion",
    "Design style",
    "Flavor",
    "Budget",
    "Availability",
  ]) {
    assert.match(source, new RegExp(label));
  }
});
