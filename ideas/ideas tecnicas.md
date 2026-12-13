# CHILE LANDSCAPE GALLERY
# Decisiones Técnicas Consolidadas
## Versión 1.0

Estado: Aprobado para discusión técnica

Objetivo:

Concentrar todas las decisiones técnicas acordadas hasta la fecha para servir como referencia durante el diseño, desarrollo e implementación del MVP.

---

# 1. PRINCIPIOS TÉCNICOS

## 1.1 Alcance

La primera versión debe resolver:

- Presentación de marca.
- Colecciones.
- Obras.
- Fotógrafo.
- Premios.
- Journal.
- Hospitality.
- Licensing.

---

## 1.2 Simplificación

No implementar funcionalidades que no generen valor inmediato.

Evitar:

- sobreingeniería
- módulos especulativos
- funcionalidades futuras

---

## 1.3 Prioridad

Prioridad absoluta:

SEO

Contenido

Performance

Experiencia visual

---

# 2. STACK TECNOLÓGICO

## Frontend

Next.js

React

TypeScript

Tailwind CSS

---

## CMS

Sanity

---

## Hosting

Vercel

---

## Base de Datos

No implementar base de datos propia en MVP.

Sanity actuará como repositorio principal de contenido.

---

# 3. ARQUITECTURA GENERAL

## Modelo

Headless CMS

Sanity

↓

API Content

↓

Next.js

↓

Vercel

↓

Usuario Final

---

## Objetivo

Separar completamente:

contenido

presentación

SEO

---

# 4. NAVEGACIÓN DEL SITIO

## Home

/

---

## Collections

/collections

---

## Collection Detail

/collections/patagonia

/collections/andes

/collections/antarctica

/collections/atacama

---

## Artworks

/artwork/[slug]

---

## Photographer

/photographers/carlos-guevara-vivanco

---

## Awards

/awards

---

## Hospitality

/hospitality

---

## Licensing

/licensing

---

## Journal

/journal

/journal/[slug]

---

## About

/about

---

## Contact

/contact

---

# 5. CONTENIDO MVP

## Fotógrafos

1

Carlos Guevara Vivanco

---

## Colecciones

4

Patagonia

Andes

Antarctica

Atacama

---

## Obras

30

---

## Artículos

5-10

---

## Premios

Listado completo disponible.

---

# 6. SANITY CMS

## Schemas Iniciales

### photographer

Información del autor.

---

### collection

Patagonia

Andes

Antarctica

Atacama

---

### artwork

Obra individual.

---

### award

Premios y reconocimientos.

---

### article

Journal.

---

### page

Páginas informativas.

---

### settings

Configuración global.

---

# 7. MODELO DE DATOS

## Photographer

```text
name
slug
portrait
shortBio
fullBio
socialLinks
```

---

## Collection

```text
title
slug
heroImage
description
seoTitle
seoDescription
```

---

## Artwork

```text
title
slug
photographer
collection
story
location
country
year
heroImage
gallery
featured
```

---

## Award

```text
title
organization
year
category
result
externalLink
```

---

## Article

```text
title
slug
excerpt
heroImage
body
publishedAt
```

---

## Page

```text
title
slug
content
seo
```

---

# 8. COMPONENTES REACT

## Layout

Navbar

Footer

---

## Hero

Hero Principal

Hero Collection

Hero Article

---

## Cards

CollectionCard

ArtworkCard

AwardCard

ArticleCard

---

## Content

GalleryGrid

ArticleContent

ArtworkDetail

PhotographerProfile

---

## Forms

ContactForm

NewsletterForm

---

## Shared

Breadcrumbs

CTASection

---

# 9. ESTRATEGIA SEO

## Objetivo

Posicionar:

- Chile Landscape Photography
- Patagonia Photography Prints
- Antarctica Photography
- Andes Landscape Photography
- Atacama Photography
- Chilean Landscape Photographer

---

## Entidades SEO

Chile

Patagonia

Antarctica

Andes

Atacama

Carlos Guevara Vivanco

Fine Art Photography

---

## Colecciones SEO

Patagonia

Andes

Antarctica

Atacama

---

## Entidad de Autoridad

Carlos Guevara Vivanco

↓

Chilean Landscape Photographer

↓

Patagonia

↓

Antarctica

↓

Fine Art Photography

---

# 10. REQUISITOS SEO TÉCNICOS

## URLs

Basadas en slug.

Ejemplo:

```text
/artwork/morning-light-over-torres-del-paine
```

---

## Metadata Dinámica

Todas las páginas deben generar:

Title

Description

Open Graph

Twitter Card

Canonical

---

## Sitemap

Obligatorio

```text
/sitemap.xml
```

---

## Robots

Obligatorio

```text
/robots.txt
```

---

## Breadcrumbs

Obligatorios.

---

## Structured Data

### Home

Organization

WebSite

---

### Photographer

Person

---

### Artwork

CreativeWork

ImageObject

VisualArtwork

---

### Article

Article

---

### Collection

CollectionPage

BreadcrumbList

---

## Alt Text

Obligatorio para todas las imágenes.

---

## SSR

Todo el contenido SEO debe renderizarse Server Side.

---

## Lighthouse

Desktop >= 90

Mobile >= 85

---

# 11. REQUERIMIENTOS POR PÁGINA

## Home

Hero

Colecciones

Fotógrafo fundador

Premios

Obras destacadas

Hospitality CTA

Journal

Newsletter

---

## Collection

Hero

Descripción

Galería

CTA

---

## Artwork

Imagen principal

Información

Historia

Colección

Ubicación

Obras relacionadas

---

## Photographer

Biografía

Premios

Proyectos

Obras

---

## Hospitality

Presentación

Formulario

CTA

---

## Licensing

Información

Formulario

---

## Journal

Listado de artículos

---

# 12. FUNCIONALIDADES FUERA DE ALCANCE

No desarrollar:

Login

Wishlist

Marketplace

Pagos online

Checkout

CRM

Multi fotógrafo

IA

Portal de coleccionistas

Sistema de usuarios

---

# 13. DESPLIEGUE

## Desarrollo

Local

Next.js

Sanity

---

## Producción

Vercel

---

## Contenido

Sanity Cloud

---

# 14. CRITERIOS DE ACEPTACIÓN

El MVP estará terminado cuando:

✅ Home publicada

✅ 4 colecciones publicadas

✅ 30 obras publicadas

✅ Página del fotógrafo publicada

✅ Premios publicados

✅ Journal operativo

✅ Hospitality operativo

✅ Licensing operativo

✅ Contacto operativo

✅ Sitemap operativo

✅ Robots operativo

✅ Structured Data implementado

✅ Metadata dinámica implementada

✅ Todo el contenido administrable desde Sanity

✅ Deploy en Vercel funcionando

---

# 15. PREGUNTAS ABIERTAS PARA IMPLEMENTACIÓN

1. Estrategia definitiva de imágenes Fine Art.

2. Estructura final de carpetas Next.js.

3. Estrategia SSR vs ISR.

4. Configuración definitiva de metadatos desde Sanity.

5. Gestión de imágenes originales y derivadas.

6. Integración de formularios de contacto.

---

# 16. ESTADO ACTUAL

La versión actual del proyecto se considera suficientemente definida para:

- análisis técnico
- diseño UX/UI
- diseño visual
- definición de schemas Sanity
- creación de arquitectura Next.js
- planificación de desarrollo

No se requieren nuevas decisiones estratégicas para comenzar el diseño e implementación del MVP.