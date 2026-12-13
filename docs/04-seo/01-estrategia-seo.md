# Estrategia SEO
## MVP v1.0

**Versión:** 1.0  
**Objetivo:** Posicionamiento internacional en términos de fotografía de paisajes chilenos

---

## Objetivos de Posicionamiento

### Keywords Principales

| Keyword | Dificultad | Prioridad | Página Target |
|---------|-----------|-----------|----------------|
| Chile Landscape Photography | Media | Alta | Home |
| Patagonia Photography Prints | Media-Alta | Alta | Patagonia Collection |
| Antarctica Photography | Media | Alta | Antarctica Collection |
| Andes Landscape Photography | Media | Alta | Andes Collection |
| Chilean Landscape Photographer | Baja | Alta | Photographer Page |
| Fine Art Photography Chile | Media | Media | Home |
| Atacama Desert Photography | Media | Media | Atacama Collection |

---

## Entidades SEO Principales

### Autoridades Temáticas

1. **Chile** - País, región geográfica
2. **Patagonia** - Región geográfica, destino turístico
3. **Antarctica** - Destino polar, región geográfica
4. **Andes** - Cordillera, región geográfica
5. **Atacama** - Desierto, región geográfica
6. **Carlos Guevara Vivanco** - Fotógrafo, persona
7. **Fine Art Photography** - Categoría de arte

### Relaciones de Entidades

```
Carlos Guevara Vivanco
  ├─ Chilean Landscape Photographer
  ├─ Founder Photographer (Chile Landscape Gallery)
  ├─ Award-Winning Photographer
  └─ Fotografías de:
       ├─ Patagonia
       ├─ Antarctica
       ├─ Andes
       └─ Atacama

Fine Art Photography
  └─ Chile Landscape Photography
       ├─ Patagonia Photography
       ├─ Antarctica Photography
       ├─ Andes Photography
       └─ Atacama Photography
```

---

## Estrategia de Contenido

### Colecciones como Activos SEO

Cada colección debe ser un activo SEO independiente:

```
/collections/patagonia
  ├─ Title: "Patagonia Photography Prints | Fine Art Landscape Gallery"
  ├─ Description: "Limited edition Patagonia landscape photography prints..."
  ├─ H1: Nombre de colección
  ├─ Contenido editorial
  ├─ 7-8 obras enlazadas
  └─ Structured Data: CollectionPage
```

### Journal como Herramienta de Autoridad

El journal NO es un blog tradicional. Es una herramienta editorial para:

- Capturar tráfico de búsqueda específico
- Construir autoridad en términos relacionados
- Publicar ensayos sobre expediciones
- Narrar historias detrás de las fotografías
- Crear contenido evergreen

#### Artículos Iniciales Propuestos

| Título | Keyword Target | Categoría |
|--------|-----------------|-----------|
| "Patagonia in Extreme Light: A Photographer's Guide" | Patagonia photography | Patagonia |
| "Photographing Antarctica: Challenges and Discoveries" | Antarctica photography | Antarctica |
| "Mountain Light in the Andes: Capturing Altitude" | Andes photography | Andes |
| "The Atacama Desert: Earth's Most Minimal Landscape" | Atacama photography | Atacama |
| "Award-Winning Chilean Landscape Photographer: Story of Carlos" | Carlos Guevara | Awards |

---

## Requisitos SEO Técnicos

### Metadata Dinámica

Todas las páginas deben generar automáticamente:

```html
<title>Patagonia Photography Prints | Fine Art Gallery</title>
<meta name="description" content="...">
<meta property="og:title" content="...">
<meta property="og:description" content="...">
<meta property="og:image" content="...">
<meta name="twitter:card" content="summary_large_image">
```

### Sitemap

**Ruta:** `/sitemap.xml`

**Contenido:**
- Home
- Todas las colecciones
- Todas las obras (30+)
- Página de fotógrafo
- Página de premios
- Todos los artículos
- Páginas estáticas

**Prioridades:**
- Home: 1.0
- Colecciones: 0.9
- Obras: 0.8
- Artículos: 0.7
- Otros: 0.6

### Robots.txt

```
User-agent: *
Allow: /
Disallow: /api/
Sitemap: https://chilelandscapegallery.com/sitemap.xml
```

### Canonical Tags

Todas las páginas deben incluir:

```html
<link rel="canonical" href="https://chilelandscapegallery.com/collections/patagonia" />
```

### Breadcrumbs

Implementar breadcrumbs visibles y en Structured Data:

```
Home > Collections > Patagonia > Artwork Title
```

---

## Structured Data

### Home - Organization & Website

```json
{
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "Chile Landscape Gallery",
  "url": "https://chilelandscapegallery.com",
  "description": "Fine Art Photography Gallery specialized in Chilean landscapes",
  "image": "og-image.jpg",
  "founder": {
    "@type": "Person",
    "name": "Carlos Guevara Vivanco"
  }
}
```

### Photographer - Person

```json
{
  "@context": "https://schema.org",
  "@type": "Person",
  "name": "Carlos Guevara Vivanco",
  "url": "https://chilelandscapegallery.com/photographers/carlos-guevara-vivanco",
  "image": "portrait.jpg",
  "jobTitle": "Award-Winning Chilean Landscape Photographer",
  "award": ["London Photography Awards", "New York Photography Awards"]
}
```

### Artwork - CreativeWork, ImageObject, VisualArtwork

```json
{
  "@context": "https://schema.org",
  "@type": ["CreativeWork", "VisualArtwork"],
  "name": "Morning Light Over Torres del Paine",
  "creator": {
    "@type": "Person",
    "name": "Carlos Guevara Vivanco"
  },
  "image": {
    "@type": "ImageObject",
    "url": "image.jpg",
    "height": 1200,
    "width": 1600
  },
  "locationCreated": {
    "@type": "Place",
    "name": "Patagonia, Chile"
  },
  "dateCreated": "2023-06-15",
  "isPartOf": {
    "@type": "Collection",
    "name": "Patagonia"
  }
}
```

### Article - Article

```json
{
  "@context": "https://schema.org",
  "@type": "Article",
  "headline": "Patagonia in Extreme Light: A Photographer's Guide",
  "image": "hero.jpg",
  "datePublished": "2024-01-15",
  "author": {
    "@type": "Person",
    "name": "Carlos Guevara Vivanco"
  }
}
```

### Collection - CollectionPage

```json
{
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  "name": "Patagonia Collection",
  "description": "Limited edition fine art photography prints from Patagonia",
  "url": "https://chilelandscapegallery.com/collections/patagonia"
}
```

---

## Optimizaciones de Imágenes

### Alt Text Strategy

Todos los alt text deben ser descriptivos y contener keywords cuando sea natural:

```
❌ Malo: "Patagonia photo"
✅ Bueno: "Torres del Paine mountain landscape at sunrise with dramatic clouds, Patagonia"
```

### Atributos de Imagen

```html
<img 
  src="image.webp"
  alt="Torres del Paine mountain landscape at sunrise"
  title="Morning Light Over Torres del Paine"
  loading="lazy"
  width="1600"
  height="1200"
/>
```

---

## Performance SEO

### Objetivos Lighthouse

- **Desktop:** ≥ 90
- **Mobile:** ≥ 85

### Optimizaciones Prioritarias

1. Lazy loading de imágenes
2. Formato WebP con fallback
3. Compresión de imágenes
4. Code splitting
5. CSS crítico inline
6. Minificación de assets

---

## Link Building Strategy

### Internal Links

- Obras relacionadas en collection pages
- Cross-linking entre artículos y colecciones
- Enlaces de fotografías en página del fotógrafo
- Breadcrumbs como enlaces internos

### External Links (Futuro)

- Menciones en publicaciones de fotografía
- Partnerships con galerías
- Prensa y medios especializados

---

## Multilingüe (Roadmap)

MVP = Inglés únicamente

Futuro:
- Español (para público latinoamericano)
- Francés / Alemán (Europa)

**Implementación:**
- Usar `hreflang` tags
- URLs con prefijo de idioma: `/en/`, `/es/`
- Sitemap separado por idioma

---

## Métricas de Éxito SEO

- [ ] Indexación de todas las páginas en Google
- [ ] Posicionamiento en 3 keywords principales en top 10
- [ ] 500+ visitas mensuales orgánicas en mes 3
- [ ] Mejora de autoridad de dominio (DA 20+)
- [ ] CTR ≥ 4% en resultados de búsqueda
- [ ] Tiempo en página ≥ 2 minutos
- [ ] Bounce rate ≤ 50%
