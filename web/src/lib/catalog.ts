import "server-only";
import { createClient } from "@sanity/client";
import type { Locale } from "./locale";

type Image = { url: string; width: number; height: number };
export type Collection = {
  title: string;
  slug: string;
  description: string | null;
  image: Image;
};
export type Artwork = {
  title: string;
  slug: string;
  testId: string | null;
  story: string | null;
  location: string | null;
  country: string | null;
  year: number | null;
  photographer: string;
  collection: { title: string; slug: string };
  image: Image;
  gallery: Image[];
};

function client() {
  const token = process.env.SANITY_READ_TOKEN;
  if (!token) throw new Error("SANITY_READ_TOKEN is required to read the private catalog.");
  return createClient({
    projectId: "f4xrll3y",
    dataset: "clg-development",
    apiVersion: "2025-02-19",
    perspective: "published",
    token,
    useCdn: false,
  });
}

const imageProjection = `"image": heroImage.asset->{url, "width": metadata.dimensions.width, "height": metadata.dimensions.height}`;
const artworkProjection = `{
  "title": coalesce(title[$locale], title.es, title.en),
  "slug": slug.current, testId,
  "story": coalesce(story[$locale], story.es, story.en),
  "location": coalesce(location[$locale], location.es, location.en),
  "country": coalesce(country[$locale], country.es, country.en),
  year, "photographer": photographer->name,
  "collection": collection->{"title": coalesce(title[$locale], title.es, title.en), "slug": slug.current},
  ${imageProjection},
  "gallery": gallery[].asset->{url, "width": metadata.dimensions.width, "height": metadata.dimensions.height}
}`;
const collectionProjection = `{
  "title": coalesce(title[$locale], title.es, title.en),
  "slug": slug.current,
  "description": coalesce(description[$locale], description.es, description.en),
  ${imageProjection}
}`;

export async function getCollections(locale: Locale) {
  return client().fetch<Collection[]>(`*[_type == "collection" && defined(slug.current) && defined(heroImage.asset)] | order(slug.current) ${collectionProjection}`, { locale });
}

export async function getCollection(locale: Locale, slug: string) {
  return client().fetch<Collection | null>(`*[_type == "collection" && slug.current == $slug && defined(heroImage.asset)][0] ${collectionProjection}`, { locale, slug });
}

export async function getArtworks(locale: Locale, collectionSlug: string) {
  return client().fetch<Artwork[]>(`*[_type == "artwork" && collection->slug.current == $slug && defined(slug.current) && defined(heroImage.asset)] | order(testId, slug.current) ${artworkProjection}`, { locale, slug: collectionSlug });
}

export async function getArtwork(locale: Locale, slug: string) {
  return client().fetch<Artwork | null>(`*[_type == "artwork" && slug.current == $slug && defined(heroImage.asset)][0] ${artworkProjection}`, { locale, slug });
}
