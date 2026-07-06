import assert from "node:assert/strict";
import { mkdtemp, readFile, stat, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { pathToFileURL } from "node:url";
import test from "node:test";
import ts from "typescript";

async function importTsModule(sourcePath, replacements = []) {
  let source = await readFile(path.resolve(sourcePath), "utf8");
  for (const [from, to] of replacements) source = source.replace(from, to);
  const compiled = ts.transpileModule(source, {
    compilerOptions: {
      module: ts.ModuleKind.ES2022,
      target: ts.ScriptTarget.ES2022,
      verbatimModuleSyntax: true,
    },
  });
  const dir = await mkdtemp(path.join(tmpdir(), "customer-journey-"));
  const compiledPath = path.join(dir, `${path.basename(sourcePath, ".ts")}.mjs`);
  await writeFile(compiledPath, compiled.outputText, "utf8");
  return import(pathToFileURL(compiledPath).href);
}

const galleryMod = await importTsModule("src/lib/gallery-assets.ts");
const statusMod = await importTsModule("src/lib/inquiry-status.ts");

test("gallery assets use optimized local WebP files with usable metadata", async () => {
  assert.equal(galleryMod.GALLERY_IMAGES.length, 20);

  const seen = new Set();
  for (const item of galleryMod.GALLERY_IMAGES) {
    assert.ok(item.slug, "slug is required");
    assert.ok(!seen.has(item.slug), `duplicate slug: ${item.slug}`);
    seen.add(item.slug);
    assert.ok(item.title.length >= 8);
    assert.ok(item.alt.toLowerCase().includes("cake") || item.alt.toLowerCase().includes("cupcake"));
    assert.ok(item.src.startsWith("/images/dana-cake/gallery/"));
    assert.ok(item.src.endsWith(".webp"));
    assert.ok(item.width >= 900);
    assert.ok(item.height >= 650);
    assert.ok(item.occasion);
    assert.ok(item.style);

    const file = path.join("public", item.src);
    const stats = await stat(file);
    assert.ok(stats.size > 10_000, `${item.src} should not be empty`);
    assert.ok(stats.size < 450_000, `${item.src} should be web-optimized`);
  }
});

test("menu feature cards cover the requested bakery product groups", () => {
  assert.deepEqual(
    galleryMod.MENU_FEATURE_CARDS.map((card) => card.title),
    ["Cakes", "Cupcakes", "Desserts", "Cake Pops", "Seasonal Specials"]
  );

  for (const card of galleryMod.MENU_FEATURE_CARDS) {
    assert.ok(card.href.startsWith("/shop"));
    assert.ok(card.imageSrc.startsWith("/images/dana-cake/gallery/"));
    assert.ok(card.description.length >= 40);
  }
});

test("inquiry status options match the bakery workflow", () => {
  assert.deepEqual(statusMod.INQUIRY_STATUSES, [
    "new",
    "reviewing",
    "quoted",
    "deposit_sent",
    "booked",
    "completed",
    "cancelled",
  ]);
  assert.equal(statusMod.inquiryStatusLabel("deposit_sent"), "Deposit sent");
  assert.equal(statusMod.isInquiryStatus("booked"), true);
  assert.equal(statusMod.isInquiryStatus("paid"), false);
});
