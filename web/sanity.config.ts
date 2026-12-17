"use client";

import { defineConfig, defineField, defineType } from "sanity";
import { structureTool } from "sanity/structure";

const localizedString = defineType({
  name: "localizedString",
  title: "Texto bilingüe",
  type: "object",
  fields: [
    defineField({ name: "es", title: "Español", type: "string" }),
    defineField({ name: "en", title: "English", type: "string" }),
  ],
});

const localizedText = defineType({
  name: "localizedText",
  title: "Texto largo bilingüe",
  type: "object",
  fields: [
    defineField({ name: "es", title: "Español", type: "text" }),
    defineField({ name: "en", title: "English", type: "text" }),
  ],
});

const photographer = defineType({
  name: "photographer",
  title: "Fotógrafos",
  type: "document",
  fields: [
    defineField({ name: "name", title: "Nombre", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "slug", title: "Slug", type: "slug", options: { source: "name" } }),
    defineField({ name: "portrait", title: "Retrato", type: "image" }),
    defineField({ name: "shortBio", title: "Biografía breve", type: "localizedText" }),
    defineField({ name: "fullBio", title: "Biografía", type: "localizedText" }),
  ],
});

const collection = defineType({
  name: "collection",
  title: "Colecciones",
  type: "document",
  fields: [
    defineField({ name: "title", title: "Título", type: "localizedString", validation: (rule) => rule.required() }),
    defineField({ name: "slug", title: "Slug", type: "slug", options: { source: "title.es" }, validation: (rule) => rule.required() }),
    defineField({ name: "heroImage", title: "Imagen principal", type: "image", validation: (rule) => rule.required() }),
    defineField({ name: "description", title: "Descripción", type: "localizedText" }),
    defineField({ name: "seoTitle", title: "Título SEO", type: "localizedString" }),
    defineField({ name: "seoDescription", title: "Descripción SEO", type: "localizedText" }),
  ],
  preview: { select: { title: "title.es", subtitle: "slug.current", media: "heroImage" } },
});

const artwork = defineType({
  name: "artwork",
  title: "Obras",
  type: "document",
  fields: [
    defineField({ name: "title", title: "Título", type: "localizedString", validation: (rule) => rule.required() }),
    defineField({ name: "slug", title: "Slug", type: "slug", options: { source: "title.es" }, validation: (rule) => rule.required() }),
    defineField({ name: "photographer", title: "Fotógrafo", type: "reference", to: [{ type: "photographer" }], validation: (rule) => rule.required() }),
    defineField({ name: "collection", title: "Colección", type: "reference", to: [{ type: "collection" }], validation: (rule) => rule.required() }),
    defineField({ name: "story", title: "Historia", type: "localizedText" }),
    defineField({ name: "location", title: "Ubicación", type: "localizedString" }),
    defineField({ name: "country", title: "País", type: "localizedString" }),
    defineField({ name: "year", title: "Año", type: "number", validation: (rule) => rule.integer() }),
    defineField({ name: "heroImage", title: "Imagen principal", type: "image", validation: (rule) => rule.required() }),
    defineField({ name: "gallery", title: "Galería", type: "array", of: [{ type: "image" }] }),
    defineField({ name: "featured", title: "Destacada", type: "boolean", initialValue: false }),
    defineField({ name: "testId", title: "Identificador de prueba", type: "string", readOnly: true }),
  ],
  preview: { select: { title: "title.es", subtitle: "testId", media: "heroImage" } },
});

export default defineConfig({
  name: "chile-landscape-gallery",
  title: "Chile Landscape Gallery · Desarrollo",
  projectId: "f4xrll3y",
  dataset: "clg-development",
  basePath: "/studio",
  plugins: [structureTool()],
  schema: { types: [localizedString, localizedText, photographer, collection, artwork] },
});
