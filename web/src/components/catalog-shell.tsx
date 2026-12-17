import Link from "next/link";
import type { ReactNode } from "react";
import type { Locale } from "@/lib/locale";
import { homeContent } from "@/lib/home-content";

export function CatalogShell({ locale, languagePath, children }: { locale: Locale; languagePath: string; children: ReactNode }) {
  const text = homeContent[locale];
  const other = locale === "en" ? "es" : "en";
  return (
    <div className="site">
      <a className="skip-link" href="#main">{text.skip}</a>
      <div className="preview-notice">{text.preview}</div>
      <header className="header">
        <Link className="brand brand-link" href={`/${locale}`}>
          <span className="brand-mark">CLG</span><span>CHILE<br />LANDSCAPE GALLERY</span>
        </Link>
        <nav className="nav" aria-label={text.navLabel}>
          <Link href={`/${locale}/collections`}><span className="nav-number">01</span>{text.navCollections}</Link>
          <Link href={`/${locale}#vision`}><span className="nav-number">02</span>{text.navVision}</Link>
          <span className="nav-label"><span className="nav-number">03</span>{text.navContactPreview}</span>
          <Link className="language" href={`/${other}${languagePath}`} hrefLang={other} lang={other} aria-label={text.languageLabel}>{other.toUpperCase()} ↗</Link>
        </nav>
      </header>
      <main id="main">{children}</main>
      <footer className="footer"><span>CHILE LANDSCAPE GALLERY</span><span>{text.footer}</span></footer>
    </div>
  );
}
