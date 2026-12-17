import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CatalogCard } from "@/components/catalog-card";
import { CatalogShell } from "@/components/catalog-shell";
import { getArtwork, getArtworks } from "@/lib/catalog";
import { isLocale } from "@/lib/locale";

export const dynamic = "force-dynamic";

export default async function ArtworkPage({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();
  const artwork = await getArtwork(locale, slug);
  if (!artwork) notFound();
  const related = (await getArtworks(locale, artwork.collection.slug)).filter((item) => item.slug !== slug).slice(0, 2);
  return (
    <CatalogShell locale={locale} languagePath={`/artwork/${slug}`}>
      <div className="catalog-breadcrumb">
        <Link href={`/${locale}/collections`}>{locale === "en" ? "Collections" : "Colecciones"}</Link>
        <span> / </span><Link href={`/${locale}/collections/${artwork.collection.slug}`}>{artwork.collection.title}</Link><span> / {artwork.title}</span>
      </div>
      <section className="artwork-detail">
        <div className="photo">
          <Image src={artwork.image.url} width={artwork.image.width} height={artwork.image.height} alt={artwork.title} quality={85} sizes="(max-width: 750px) 88vw, 58vw" />
          <span className="signature" aria-hidden="true">Test Signature</span>
        </div>
        <div>
          <p className="eyebrow">{artwork.testId}</p><h1>{artwork.title}</h1>
          {artwork.story && <p className="artwork-story">{artwork.story}</p>}
          <dl className="artwork-metadata">
            <div><dt>{locale === "en" ? "Photographer" : "Fotógrafo"}</dt><dd>{artwork.photographer}</dd></div>
            <div><dt>{locale === "en" ? "Collection" : "Colección"}</dt><dd>{artwork.collection.title}</dd></div>
            {artwork.location && <div><dt>{locale === "en" ? "Location" : "Ubicación"}</dt><dd>{artwork.location}</dd></div>}
            {artwork.country && <div><dt>{locale === "en" ? "Country" : "País"}</dt><dd>{artwork.country}</dd></div>}
            {artwork.year && <div><dt>{locale === "en" ? "Year" : "Año"}</dt><dd>{artwork.year}</dd></div>}
          </dl>
          <p className="artwork-notice">{locale === "en" ? "Test photograph · details are not final." : "Fotografía de prueba · datos no definitivos."}</p>
        </div>
      </section>
      {artwork.gallery?.length > 0 && <section className="collections" aria-label={locale === "en" ? "Additional photographs" : "Fotografías adicionales"}>
        <div className="grid">
          {artwork.gallery.map((image) => <Image key={image.url} src={image.url} width={image.width} height={image.height} alt={artwork.title} quality={85} sizes="(max-width: 750px) 88vw, 43vw" style={{ width: "100%", height: "auto" }} />)}
        </div>
      </section>}
      {related.length > 0 && <section className="collections">
        <div className="section-heading"><h2>{locale === "en" ? "Related photographs" : "Fotografías relacionadas"}</h2></div>
        <div className="grid">{related.map((item) => <CatalogCard key={item.slug} href={`/${locale}/artwork/${item.slug}`} image={item.image} title={item.title} caption={item.testId} />)}</div>
      </section>}
    </CatalogShell>
  );
}
