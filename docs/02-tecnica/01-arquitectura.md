# Arquitectura Técnica
## MVP v1.0

**Versión:** 1.0  
**Estado:** Aprobado para Desarrollo  
**Objetivo:** Separar contenido, presentación y SEO

---

## Stack Tecnológico

### Frontend

| Tecnología | Propósito |
|------------|-----------|
| **Next.js** | Framework React con SSR/SSG |
| **React** | UI components |
| **TypeScript** | Type safety |
| **Tailwind CSS** | Estilos utility-first |

### Backend & CMS

| Tecnología | Propósito |
|------------|-----------|
| **Sanity** | Headless CMS (contenido administrable) |
| **Sanity API** | Acceso a contenido desde Next.js |
| **Sanity Cloud** | Hosting de CMS |

### Hosting & Deployment

| Tecnología | Propósito |
|------------|-----------|
| **Vercel** | Hosting de aplicación Next.js |
| **Vercel Analytics** | Monitoreo de performance |

---

## Arquitectura General

```
┌─────────────────────────────────────────────────────┐
│                   USUARIO FINAL                     │
│            (Navegador / Mobile Browser)             │
└──────────────────────┬──────────────────────────────┘
                       │ HTTP/HTTPS
                       ↓
        ┌──────────────────────────────┐
        │      VERCEL (Hosting)        │
        │                              │
        │  ┌──────────────────────┐   │
        │  │   Next.js App        │   │
        │  │  (SSR/ISR/Static)    │   │
        │  │                      │   │
        │  │ • Pages              │   │
        │  │ • API Routes         │   │
        │  │ • Sitemap Generation │   │
        │  └──────────┬───────────┘   │
        │             │                 │
        └─────────────┼─────────────────┘
                      │ API Calls
                      ↓
        ┌──────────────────────────────┐
        │   SANITY CMS (Content API)   │
        │                              │
        │ • Photographers              │
        │ • Collections                │
        │ • Artworks                   │
        │ • Awards                     │
        │ • Articles                   │
        │ • Pages                      │
        │ • Settings                   │
        └──────────────────────────────┘
```

---

## Modelo de Datos

### Photographer

```
{
  _type: "photographer"
  name: string
  slug: string
  portrait: Image
  shortBio: string
  fullBio: text
  socialLinks: []
}
```

### Collection

```
{
  _type: "collection"
  title: string
  slug: string
  heroImage: Image
  description: text
  seoTitle: string
  seoDescription: string
}
```

### Artwork

```
{
  _type: "artwork"
  title: string
  slug: string
  photographer: ref → Photographer
  collection: ref → Collection
  story: text
  location: string
  country: string
  year: number
  heroImage: Image
  gallery: [Image]
  featured: boolean
}
```

### Award

```
{
  _type: "award"
  title: string
  organization: string
  year: number
  category: string
  result: string
  externalLink: url
}
```

### Article

```
{
  _type: "article"
  title: string
  slug: string
  excerpt: string
  heroImage: Image
  body: richText
  publishedAt: date
  category: string
  author: ref → Photographer
}
```

### Page

```
{
  _type: "page"
  title: string
  slug: string
  content: richText
  seo: {
    title: string
    description: string
  }
}
```

### Settings

```
{
  _type: "settings"
  siteName: string
  siteDescription: string
  defaultOgImage: Image
  contactEmail: string
}
```

---

## Rutas y Navegación

### Estructura de URLs

| Ruta | Tipo | Parámetro |
|------|------|-----------|
| `/` | Home | - |
| `/collections` | Collection List | - |
| `/collections/:slug` | Collection Detail | slug |
| `/artwork/:slug` | Artwork Detail | slug |
| `/photographers/:slug` | Photographer Profile | slug |
| `/awards` | Awards List | - |
| `/hospitality` | Hospitality Landing | - |
| `/licensing` | Licensing Info | - |
| `/journal` | Journal/Blog List | - |
| `/journal/:slug` | Article Detail | slug |
| `/about` | About Page | - |
| `/contact` | Contact Form | - |

---

## Estrategia de Renderizado

### Pages Dinámicas (SSG con Revalidación)

```
getStaticProps() → Builds at build time
revalidate: 3600 → Revalidación cada hora

Aplicable a:
- Home
- Collections
- Artworks
- Photographers
- Articles
```

### Pages Dinámicas (ISR)

```
fallback: 'blocking' → Renderiza on-demand
Aplicable a:
- Nuevos artículos
- Nuevas obras
```

### API Routes

```
/api/revalidate → Webhook desde Sanity
/api/sitemap → Generación de sitemap.xml
```

---

## Optimizaciones

### Imágenes

- **Formato:** WebP (con fallback a JPG)
- **Sizes:** Responsivas
- **Lazy Loading:** Enabled
- **Quality:** 85-90% para Fine Art

### Performance

- **Compression:** Gzip automático en Vercel
- **Caching:** Estrategia agresiva
- **Code Splitting:** Automático con Next.js
- **Bundle Size:** <100KB JS initial

### SEO

- **SSR:** Todo contenido SEO renderizado server-side
- **Metadata:** Generada dinámicamente desde Sanity
- **Structured Data:** JSON-LD inyectado en head
- **Sitemap:** Generado dinámicamente
- **Robots.txt:** Configurado

---

## Validaciones Técnicas

### Criterios de Éxito

- [ ] Home operativa
- [ ] Collections dinámicas desde Sanity
- [ ] Artworks con galería completa
- [ ] Photographer profile desde Sanity
- [ ] Awards listado
- [ ] Journal funcional
- [ ] Sitemap.xml generado
- [ ] Robots.txt configurado
- [ ] Metadata dinámica en todas las páginas
- [ ] Structured Data válido (JSON-LD)
- [ ] Lighthouse Desktop ≥ 90
- [ ] Lighthouse Mobile ≥ 85
- [ ] Deploy en Vercel funcionando
- [ ] Preview en Vercel funcionando
