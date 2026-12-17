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
| **Next.js App Router** | Rutas, layouts y renderizado SSR/SSG/ISR |
| **React** | UI components |
| **TypeScript** | Type safety |
| **Tailwind CSS** | Estilos utility-first |

### Backend & CMS

| Tecnología | Propósito |
|------------|-----------|
| **Sanity** | Headless CMS (contenido administrable) |
| **Sanity API** | Acceso a contenido desde Next.js |
| **Sanity Cloud** | Hosting de CMS |

### Infraestructura y servicios externos

| Tecnología | Propósito |
|------------|-----------|
| **SiteGround GrowBig** | Hosting Node.js para la aplicación Next.js |
| **GitHub** | Control de versiones y origen de despliegues |
| **Brevo** | Envío de consultas de contacto y gestión de suscripciones Newsletter |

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
        │  SITEGROUND GROWBIG (Node.js)│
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
                      │
            ┌─────────┴───────────┐
            │                     │
       GROQ/API              HTTPS API
            ↓                     ↓
┌──────────────────────┐  ┌──────────────────────┐
│ SANITY CMS           │  │ BREVO                │
│ Contenido editorial  │  │ Contacto transacc.  │
│ y de galeria         │  │ Newsletter + DOI    │
└──────────────────────┘  └──────────────────────┘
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

## Estrategia de Renderizado - App Router

- Usar el directorio `app/` y layouts compartidos.
- Generar estaticamente las paginas de contenido cuando sea posible; usar `revalidate` para actualizar contenido de Sanity.
- Usar rutas dinamicas por slug para obras, colecciones y articulos; generar rutas conocidas en build cuando convenga.
- Implementar invalidacion por webhook de Sanity mediante Route Handler y revalidacion por path o tag.
- Implementar `app/sitemap.ts` y `app/robots.ts` como metadata routes.

### Route Handlers

```
/api/revalidate → Webhook desde Sanity
/api/contact → Validacion server-side y envio via Brevo
/api/newsletter → Alta Brevo con confirmacion double opt-in
```

### Formularios

- Los formularios llaman rutas server-side de Next.js; el navegador nunca recibe la API key de Brevo.
- Contacto: enviar la consulta al correo de destino mediante el servicio transaccional de Brevo. No agregar automaticamente al remitente a listas de marketing.
- Newsletter: agregar el email a la lista de Brevo mediante double opt-in; confirmar la suscripcion solo despues de la confirmacion del usuario.
- Guardar `BREVO_API_KEY`, `BREVO_CONTACT_LIST_ID`, `BREVO_DOI_TEMPLATE_ID` y `CONTACT_DESTINATION_EMAIL` como variables de entorno privadas en desarrollo y SiteGround.
- Validar datos en servidor, limitar abuso y usar campo honeypot; mostrar errores de envio sin exponer respuestas internas del proveedor.
- Incluir consentimiento explicito, politica de privacidad y opcion de baja en comunicaciones promocionales.

---

## Optimizaciones

### Imágenes

- **Formato:** WebP (con fallback a JPG)
- **Sizes:** Responsivas
- **Lazy Loading:** Enabled
- **Quality:** 85-90% para Fine Art

### Performance

- **Compression:** Verificar compresion HTTP en SiteGround durante la puesta en produccion
- **Caching:** Estrategia agresiva
- **Code Splitting:** Automático con Next.js
- **Bundle Size:** <100KB JS initial

### SEO

- **SSR/SSG/ISR:** Elegir por pagina con App Router; el contenido SEO debe llegar renderizado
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
- [ ] Aplicacion Node.js desplegada desde GitHub en SiteGround GrowBig
- [ ] Variables de entorno configuradas en SiteGround sin exponer secretos
- [ ] Formularios de contacto y Newsletter integrados con Brevo
