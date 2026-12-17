import Image from "next/image";
import Link from "next/link";

export function CatalogCard({ href, image, title, caption }: {
  href: string;
  image: { url: string; width: number; height: number };
  title: string;
  caption?: string | null;
}) {
  return (
    <figure className="collection">
      <Link href={href} className="catalog-card" prefetch={false}>
        <div className="photo">
          <Image src={image.url} width={image.width} height={image.height} alt={title} quality={85} sizes="(max-width: 750px) 88vw, 43vw" />
          <span className="signature" aria-hidden="true">Test Signature</span>
        </div>
        <figcaption><h3>{title}</h3>{caption && <small>{caption}</small>}</figcaption>
      </Link>
    </figure>
  );
}
