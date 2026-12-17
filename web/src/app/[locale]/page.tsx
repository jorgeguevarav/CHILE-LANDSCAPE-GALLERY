import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import hero from "../../../public/images/test/TEST-001.jpg";
import patagonia from "../../../public/images/test/TEST-005.jpg";
import atacama from "../../../public/images/test/TEST-010.jpg";
import andes from "../../../public/images/test/TEST-011.jpg";
import antarctica from "../../../public/images/test/TEST-022.webp";
import { homeContent } from "@/lib/home-content";
import { isLocale } from "@/lib/locale";

const collectionImages = [
  { key: "patagonia", id: "TEST-005", image: patagonia },
  { key: "andes", id: "TEST-011", image: andes },
  { key: "atacama", id: "TEST-010", image: atacama },
  { key: "antarctica", id: "TEST-022", image: antarctica },
] as const;

export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const text = homeContent[locale];
  const otherLocale = locale === "en" ? "es" : "en";

  return (
    <div className="site">
      <a className="skip-link" href="#main">{text.skip}</a>
      <div className="preview-notice">{text.preview}</div>
      <header className="header">
        <div className="brand">
          <span className="brand-mark">CLG</span>
          <span>CHILE<br />LANDSCAPE GALLERY</span>
        </div>
        <nav className="nav" aria-label={text.navLabel}>
          <Link href={`/${locale}/collections`}><span className="nav-number">01</span>{text.navCollections}</Link>
          <a href="#vision"><span className="nav-number">02</span>{text.navVision}</a>
          <span className="nav-label"><span className="nav-number">03</span>{text.navContactPreview}</span>
          <Link className="language" href={`/${otherLocale}`} hrefLang={otherLocale} lang={otherLocale} aria-label={text.languageLabel}>
            {otherLocale.toUpperCase()} ↗
          </Link>
        </nav>
      </header>
      <main id="main">
        <figure>
          <div className="photo">
            <Image className="hero-image" src={hero} alt={text.heroAlt} sizes="100vw" quality={85} preload />
            <span className="signature" aria-hidden="true">Test Signature</span>
          </div>
          <figcaption className="image-caption">
            <span>PATAGONIA · TEST-001</span>
            <span>{text.heroCaption}</span>
          </figcaption>
        </figure>
        <section className="intro">
          <div>
            <p className="eyebrow">{text.introEyebrow}</p>
            <h1>{text.introHeading[0]}<br />{text.introHeading[1]}</h1>
          </div>
          <div>
            <p>{text.introText}</p>
            <Link className="cta" href={`/${locale}/collections`}>{text.explore.toUpperCase()} →</Link>
          </div>
        </section>
        <section className="collections" id="collections">
          <div className="section-heading">
            <div><p className="eyebrow">{text.collectionsEyebrow}</p><h2>{text.collectionsHeading}</h2></div>
            <p>{text.collectionsText}</p>
          </div>
          <div className="grid">
            {collectionImages.map(({ key, id, image }) => (
              <figure className="collection" key={key}>
                <Link className="catalog-card" href={`/${locale}/collections/${key}`}>
                <div className="photo">
                  <Image src={image} alt={text.collections[key].alt} sizes="(max-width: 750px) 88vw, 43vw" quality={85} />
                  <span className="signature" aria-hidden="true">Test Signature</span>
                </div>
                <figcaption><h3>{text.collections[key].title}</h3><small>{id}</small></figcaption>
                </Link>
              </figure>
            ))}
          </div>
        </section>
        <section className="statement" id="vision">
          <div><p className="eyebrow">{text.visionEyebrow}</p><h2>{text.visionHeading[0]}<br />{text.visionHeading[1]}</h2></div>
          <div><p>{text.visionText}</p></div>
        </section>
      </main>
      <footer className="footer"><span>CHILE LANDSCAPE GALLERY</span><span>{text.footer}</span></footer>
    </div>
  );
}
