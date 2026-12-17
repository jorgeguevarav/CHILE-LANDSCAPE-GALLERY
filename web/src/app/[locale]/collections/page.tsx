import { notFound } from "next/navigation";
import { CatalogCard } from "@/components/catalog-card";
import { CatalogShell } from "@/components/catalog-shell";
import { getCollections } from "@/lib/catalog";
import { isLocale } from "@/lib/locale";

export const dynamic = "force-dynamic";

export default async function CollectionsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const collections = await getCollections(locale);
  return (
    <CatalogShell locale={locale} languagePath="/collections">
      <section className="catalog-intro">
        <p className="eyebrow">{locale === "en" ? "Landscapes / Collections" : "Paisajes / Colecciones"}</p>
        <h1>{locale === "en" ? "Places that stay with us." : "Lugares que permanecen."}</h1>
        <p>{locale === "en" ? "Four territories, one photographic vision." : "Cuatro territorios, una mirada fotográfica."}</p>
      </section>
      <section className="collections" aria-label={locale === "en" ? "Collections" : "Colecciones"}>
        <div className="grid">
          {collections.map((item) => <CatalogCard key={item.slug} href={`/${locale}/collections/${item.slug}`} image={item.image} title={item.title} />)}
        </div>
      </section>
    </CatalogShell>
  );
}
