import { readFileSync } from "node:fs";
import test from "node:test";
import assert from "node:assert/strict";

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");

test("cart and order creation use the sale-aware unit price helper", () => {
  const productCard = read("src/components/ProductCard.tsx");
  const addToCartButton = read("src/components/AddToCartButton.tsx");
  const orderRoute = read("src/app/api/orders/route.ts");

  assert.match(productCard, /getUnitPrice\(product\)/);
  assert.match(addToCartButton, /getUnitPrice\(product\)/);
  assert.match(orderRoute, /getUnitPrice\(product\)/);
  assert.match(orderRoute, /getUnitPrice\(p\)/);

  assert.doesNotMatch(productCard, /price:\s*product\.price/);
  assert.doesNotMatch(addToCartButton, /price:\s*product\.price/);
  assert.doesNotMatch(orderRoute, /lineTotal:\s*product\.price\s*\*/);
  assert.doesNotMatch(orderRoute, /pricePerItem:\s*product\.price/);
  assert.doesNotMatch(orderRoute, /price:\s*p\.price,\s*quantity/);
});
