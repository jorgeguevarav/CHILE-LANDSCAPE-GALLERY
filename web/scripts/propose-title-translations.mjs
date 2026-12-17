import { createClient } from "@sanity/client";
import nextEnv from "@next/env";
import path from "node:path";
import { fileURLToPath } from "node:url";

const proposals = [
  ["TEST-001", "Donde el cielo baja a la piedra", "Where the Sky Meets the Stone"],
  ["TEST-002", "Donde el cielo se derrumba", "Where the Sky Falls"],
  ["TEST-003", "Donde la tierra se levanta", "Where the Earth Rises"],
  ["TEST-004", "Y la luz vino a buscar las montañas", "And the Light Came Looking for the Mountains"],
  ["TEST-005", "Cuando la luz alcanza", "When the Light Reaches"],
  ["TEST-006", "Dos cordilleras", "Two Mountain Ranges"],
  ["TEST-007", "Hielo sobre el hielo", "Ice upon Ice"],
  ["TEST-008", "Cordillera sin nombre", "An Unnamed Mountain Range"],
  ["TEST-009", "Huellas en el desierto", "Traces in the Desert"],
  ["TEST-010", "Las formas del tiempo", "The Shapes of Time"],
  ["TEST-011", "La última luz sobre los Andes", "The Last Light over the Andes"],
  ["TEST-012", "Entre montañas y glaciares", "Between Mountains and Glaciers"],
  ["TEST-013", "Lo que estaba allí", "What Was There"],
  ["TEST-014", "Un registro de febrero de 2011", "A Record from February 2011"],
  ["TEST-015", "La huella de los glaciares", "The Mark of the Glaciers"],
  ["TEST-016", "Los colores de la cordillera de Santiago", "The Colors of Santiago's Mountains"],
  ["TEST-017", "Las grandes cumbres de los Andes centrales", "The Great Peaks of the Central Andes"],
  ["TEST-018", "El gigante de la cordillera de Santiago", "The Giant of Santiago's Mountains"],
  ["TEST-019", "Las grandes paredes de los Andes centrales", "The Great Walls of the Central Andes"],
  ["TEST-020", "Nieves Negras — Volcán San José", "Nieves Negras — San José Volcano"],
  ["TEST-021", "La luz sobre los Andes", "Light over the Andes"],
];

const apply = process.argv.includes("--apply");
if (process.argv.slice(2).some((arg) => arg !== "--apply")) {
  throw new Error("Usage: node scripts/propose-title-translations.mjs [--apply]");
}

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
  perspective: "raw",
});

for (const [testId, sourceTitle, englishTitle] of proposals) {
  const id = `test-artwork-${testId.toLowerCase()}`;
  const [published, draft] = await client.getDocuments([id, `drafts.${id}`]);
  if (!published || published._type !== "artwork" || published.testId !== testId ||
      published.title?.es !== sourceTitle || published.title?.en || draft) {
    console.log(`${testId}: skipped (existing draft, translation, or changed source)`);
    continue;
  }
  if (!apply) {
    console.log(`${testId}: ready`);
    continue;
  }
  const content = { ...published };
  delete content._createdAt;
  delete content._updatedAt;
  delete content._rev;
  const result = await client.createIfNotExists({
    ...content,
    _id: `drafts.${id}`,
    title: { ...content.title, en: englishTitle },
  });
  if (result.title?.es !== sourceTitle || result.title?.en !== englishTitle) {
    throw new Error(`${testId}: draft already exists with different content; no changes made to it.`);
  }
  console.log(`${testId}: draft ready`);
}

console.log(apply ? "Drafts prepared; nothing was published." : "Dry run only; no documents changed.");
