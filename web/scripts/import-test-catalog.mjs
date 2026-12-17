import { createReadStream, existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createClient } from "@sanity/client";
import nextEnv from "@next/env";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
nextEnv.loadEnvConfig(root);
const token = process.env.SANITY_IMPORT_TOKEN;
if (!token) throw new Error("SANITY_IMPORT_TOKEN is required in web/.env.local");

const client = createClient({
  projectId: "f4xrll3y",
  dataset: "clg-development",
  apiVersion: "2025-02-19",
  token,
  useCdn: false,
});
const docs = path.resolve(root, "..", "docs");
const rows = JSON.parse(readFileSync(path.join(docs, "Selección de 30 fotografías en JSON.json"), "utf8").replace(/^\uFEFF/, ""));
const collections = {
  Patagonia: { slug: "patagonia", es: "Patagonia", en: "Patagonia", hero: "TEST-005" },
  Andes: { slug: "andes", es: "Los Andes", en: "The Andes", hero: "TEST-011" },
  Atacama: { slug: "atacama", es: "Atacama", en: "Atacama", hero: "TEST-010" },
  Antarctica: { slug: "antarctica", es: "Antártica", en: "Antarctica", hero: "TEST-022" },
};

if (!Array.isArray(rows) || rows.length !== 30 || new Set(rows.map((row) => row.test_id)).size !== 30) {
  throw new Error("The provisional catalog must contain 30 unique records.");
}
for (const row of rows) {
  if (!/^TEST-\d{3}$/.test(row.test_id) || !Object.hasOwn(collections, row.collection) ||
      typeof row.source_title_or_reference !== "string" ||
      !new RegExp(`^${row.test_id}\\.(jpg|webp)$`, "i").test(path.basename(row.local_image_file.replaceAll("\\", "/")))) {
    throw new Error(`Invalid provisional record: ${row.test_id}`);
  }
  const filename = path.basename(row.local_image_file.replaceAll("\\", "/"));
  if (!existsSync(path.join(docs, "fotos-test-v1", filename))) throw new Error(`Missing image: ${filename}`);
}

const existing = await client.fetch('*[_id in $ids]{_id, heroImage}', {
  ids: rows.map((row) => `test-artwork-${row.test_id.toLowerCase()}`),
});
const existingById = new Map(existing.map((doc) => [doc._id, doc]));
const assets = new Map();
for (const row of rows) {
  const id = `test-artwork-${row.test_id.toLowerCase()}`;
  const current = existingById.get(id);
  if (current?.heroImage?.asset?._ref) {
    assets.set(row.test_id, current.heroImage.asset._ref);
    continue;
  }
  if (current) throw new Error(`Existing document ${id} has no image; it will not be overwritten.`);
  const filename = path.basename(row.local_image_file.replaceAll("\\", "/"));
  const asset = await client.assets.upload("image", createReadStream(path.join(docs, "fotos-test-v1", filename)), { filename });
  assets.set(row.test_id, asset._id);
  console.log(`Uploaded ${row.test_id}`);
}
const image = (id) => ({ _type: "image", asset: { _type: "reference", _ref: assets.get(id) } });
await client.createIfNotExists({
  _id: "test-photographer-carlos-guevara-vivanco",
  _type: "photographer",
  name: "Carlos Guevara Vivanco",
});
for (const info of Object.values(collections)) {
  await client.createIfNotExists({
    _id: `test-collection-${info.slug}`,
    _type: "collection",
    title: { es: info.es, en: info.en },
    slug: { _type: "slug", current: info.slug },
    heroImage: image(info.hero),
    description: {
      es: "Colección de prueba; descripción definitiva pendiente.",
      en: "Test collection; final description pending.",
    },
  });
}
for (const row of rows) {
  const info = collections[row.collection];
  await client.createIfNotExists({
    _id: `test-artwork-${row.test_id.toLowerCase()}`,
    _type: "artwork",
    title: { es: row.source_title_or_reference },
    slug: { _type: "slug", current: row.test_id.toLowerCase() },
    photographer: { _type: "reference", _ref: "test-photographer-carlos-guevara-vivanco" },
    collection: { _type: "reference", _ref: `test-collection-${info.slug}` },
    heroImage: image(row.test_id),
    featured: false,
    testId: row.test_id,
  });
}
console.log("Provisional catalog import complete. Existing documents were not overwritten.");
