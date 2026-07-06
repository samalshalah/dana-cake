import assert from "node:assert/strict";
import { mkdtemp, readFile, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { pathToFileURL } from "node:url";
import test from "node:test";
import ts from "typescript";

async function importBakeryProductModule() {
  const sourcePath = path.resolve("src/lib/bakery-product.ts");
  const compatSourcePath = path.resolve("src/lib/product-storage-compat.ts");
  const source = await readFile(sourcePath, "utf8");
  const compatSource = await readFile(compatSourcePath, "utf8");
  const compiled = ts.transpileModule(source, {
    compilerOptions: {
      module: ts.ModuleKind.ES2022,
      target: ts.ScriptTarget.ES2022,
      verbatimModuleSyntax: true,
    },
  });
  const compatCompiled = ts.transpileModule(compatSource, {
    compilerOptions: {
      module: ts.ModuleKind.ES2022,
      target: ts.ScriptTarget.ES2022,
      verbatimModuleSyntax: true,
    },
  });
  const dir = await mkdtemp(path.join(tmpdir(), "bakery-product-"));
  const compiledPath = path.join(dir, "bakery-product.mjs");
  const compatCompiledPath = path.join(dir, "product-storage-compat.mjs");
  const compiledOutput = compiled.outputText.replace(
    /from "\.\/product-storage-compat";/g,
    'from "./product-storage-compat.mjs";'
  );
  await writeFile(compatCompiledPath, compatCompiled.outputText, "utf8");
  await writeFile(compiledPath, compiledOutput, "utf8");
  return import(pathToFileURL(compiledPath).href);
}

const mod = await importBakeryProductModule();

const weddingCake = {
  id: 44,
  name: "Pressed Floral Wedding Cake",
  productType: "Wedding Cakes",
  occasion: "Wedding",
  servingsLabel: "Serves 80-120",
  allergens: "Contains wheat, dairy, eggs",
  price: 850,
  salePrice: 725,
  imageType: "cake",
  imageUrl: null,
  description: "A romantic tiered cake design.",
  occasionTags: '["Wedding","Elegant reception"]',
  designElements: '["Pressed florals","Buttercream texture"]',
  flavorOptions: JSON.stringify({
    flavors: ["Vanilla bean"],
    fillings: ["Lemon curd"],
  }),
  leadTimeLabel: "Lead time: 21 days",
  featured: true,
  inStock: true,
};

test("uses sale price as the actual unit price when present", () => {
  assert.equal(mod.getUnitPrice(weddingCake), 725);
  assert.equal(mod.getUnitPrice({ ...weddingCake, salePrice: null }), 850);
  assert.equal(mod.getUnitPrice({ ...weddingCake, salePrice: undefined }), 850);
});

test("maps legacy product columns into bakery product semantics", () => {
  const mapped = mod.toBakeryProduct(weddingCake);

  assert.equal(mapped.productType, "Wedding Cakes");
  assert.equal(mapped.occasion, "Wedding");
  assert.equal(mapped.servingsLabel, "Serves 80-120");
  assert.equal(mapped.dietaryInfo, "Contains wheat, dairy, eggs");
  assert.equal(mapped.orderMode, "inquiry");
  assert.deepEqual(mapped.occasionTags, ["Wedding", "Elegant reception"]);
  assert.deepEqual(mapped.designElements, ["Pressed florals", "Buttercream texture"]);
  assert.deepEqual(mapped.flavorOptions, ["Vanilla bean"]);
  assert.deepEqual(mapped.fillingOptions, ["Lemon curd"]);
  assert.equal(mapped.leadTimeLabel, "Lead time: 21 days");
});

test("keeps simple preorder bakery products in the cart flow", () => {
  const mapped = mod.toBakeryProduct({
    ...weddingCake,
    productType: "Cupcakes",
    occasion: "Birthday",
    name: "Vanilla Cupcake Box",
  });

  assert.equal(mapped.orderMode, "cart");
  assert.equal(mod.isQuoteOnlyProduct(mapped), false);
});
