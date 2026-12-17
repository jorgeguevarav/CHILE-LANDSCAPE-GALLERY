import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { CatalogCard } from "@/components/catalog-card";
import { CatalogShell } from "@/components/catalog-shell";
import { getArtworks, getCollection } from "@/lib/catalog";
import { isLocale } from "@/lib/locale";

export const dynamic = "force-dynamic";

export default async function CollectionPage({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();
  const collection = await getCollection(locale, slug);
  if (!collection) notFound();
  const artworks = await getArtworks(locale, slug);
  return (
    <CatalogShell locale={locale} languagePath={`/collections/${slug}`}>
      <div className="catalog-breadcrumb"><Link href={`/${locale}/collections`}>{locale === "en" ? "Collections" : "Colecciones"}</Link><span> / {collection.title}</span></div>
      <Image className="catalog-hero" src={collection.image.url} width={collection.image.width} height={collection.image.height} alt={collection.title} quality={85} sizes="100vw" />
      <section className="catalog-intro">
        <p className="eyebrow">{locale === "en" ? "Collection" : "Colección"}</p>
        <h1>{collection.title}</h1>
        {collection.description && <p>{collection.description}</p>}
      </section>
      <section className="collections" aria-label={locale === "en" ? "Photographs" : "Fotografías"}>
        <div className="grid">
          {artworks.map((item) => <CatalogCard key={item.slug} href={`/${locale}/artwork/${item.slug}`} image={item.image} title={item.title} caption={item.testId} />)}
        </div>
      </section>
    </CatalogShell>
  );
}
