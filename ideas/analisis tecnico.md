# CHILE LANDSCAPE GALLERY
# Product Requirements Document (PRD)
## MVP v1.0

Versión: 1.0

Estado: Borrador Inicial

---

# TABLA DE CONTENIDOS

1. Resumen del Proyecto
2. Objetivos del MVP
3. Alcance del MVP
4. Tecnología Objetivo
5. Contenido Inicial
6. Arquitectura de Navegación
7. Requerimientos por Página
8. Estrategia SEO
9. Requisitos SEO Técnicos
10. Modelo de Datos
11. Sanity CMS
12. Componentes UI
13. Funcionalidades Fuera de Alcance
14. Preguntas para el Desarrollador IA
15. Criterios de Éxito

---

# 1. RESUMEN DEL PROYECTO

Chile Landscape Gallery es una galería digital especializada en fotografía Fine Art de paisajes de Chile.

La primera versión estará basada exclusivamente en la obra de Carlos Guevara Vivanco.

El proyecto combina:

- Galería Fine Art
- Plataforma editorial
- Captación comercial Hospitality
- Posicionamiento SEO internacional

No se construirá como ecommerce tradicional.

---

# 2. OBJETIVOS DEL MVP

Permitir:

- Presentar la marca
- Mostrar colecciones
- Mostrar obras
- Mostrar fotógrafo
- Mostrar premios
- Publicar artículos
- Captar leads comerciales

---

# 3. ALCANCE DEL MVP

Incluye:

✅ Home

✅ Collections

✅ Collection Detail

✅ Artwork Detail

✅ Photographer

✅ Awards

✅ Journal

✅ Hospitality

✅ Licensing

✅ Contact

No incluye:

❌ Marketplace

❌ Multi fotógrafo

❌ Pagos online

❌ Checkout

❌ Login

❌ Favoritos

❌ CRM

❌ Inteligencia Artificial

---

# 4. TECNOLOGÍA OBJETIVO

Frontend

- Next.js
- React
- TypeScript

CMS

- Sanity

Hosting

- Vercel

---

# 5. CONTENIDO INICIAL

Fotógrafos

1

Carlos Guevara Vivanco

---

Colecciones

- Patagonia
- Andes
- Antarctica
- Atacama

---

Obras

30

---

Artículos

5 a 10

---

Premios

Todos los reconocimientos relevantes disponibles.

---

# 6. ARQUITECTURA DE NAVEGACIÓN

/

/collections

/collections/patagonia

/collections/andes

/collections/antarctica

/collections/atacama

/artwork/[slug]

/photographers/carlos-guevara-vivanco

/awards

/hospitality

/licensing

/journal

/journal/[slug]

/about

/contact

---

# 7. REQUERIMIENTOS POR PÁGINA

## Home

Debe contener:

- Hero principal
- Colecciones destacadas
- Fotógrafo fundador
- Premios
- Obras destacadas
- Hospitality CTA
- Journal
- Newsletter

---

## Collection Detail

Debe contener:

- Hero
- Texto introductorio
- Obras
- CTA

---

## Artwork Detail

Debe contener:

- Imagen principal
- Título
- Autor
- Colección
- Ubicación
- Historia
- Información de edición
- Obras relacionadas

---

## Photographer

Debe contener:

- Biografía
- Premios
- Proyectos
- Obras destacadas

---

## Journal

Modo revista.

---

## Hospitality

Página de captación B2B.

---

# 8. ESTRATEGIA SEO

Objetivo de posicionamiento:

- Chile Landscape Photography
- Patagonia Photography Prints
- Antarctica Photography
- Andes Landscape Photography
- Chilean Landscape Photographer

---

Entidades SEO principales:

- Chile
- Patagonia
- Antarctica
- Andes
- Atacama
- Fine Art Photography
- Carlos Guevara Vivanco

---

Colecciones SEO prioritarias:

- Patagonia
- Andes
- Antarctica
- Atacama

---

# 9. REQUISITOS SEO TÉCNICOS

## URLs

Todas las URLs deben usar slug.

Ejemplo:

/artwork/morning-light-over-torres-del-paine

---

## Metadata

Todas las páginas deben generar:

- Title
- Meta Description
- Open Graph
- Twitter Card
- Canonical

---

## Sitemap

Obligatorio.

Ruta:

/sitemap.xml

---

## Robots

Obligatorio.

Ruta:

/robots.txt

---

## Breadcrumbs

Obligatorio.

---

## Structured Data

Home

- Organization
- Website

Photographer

- Person

Artwork

- VisualArtwork
- CreativeWork
- ImageObject

Article

- Article

Collections

- CollectionPage

---

## Imágenes

Toda imagen debe poseer:

- Alt Text
- Title
- Caption

---

## SSR

Todo contenido SEO debe renderizarse Server Side.

---

## Performance

Objetivos:

Desktop ≥ 90

Mobile ≥ 85

Lighthouse

---

# 10. MODELO DE DATOS

## Photographer

name

slug

portrait

shortBio

fullBio

socialLinks

---

## Collection

title

slug

heroImage

description

seoTitle

seoDescription

---

## Artwork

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

---

## Award

title

organization

year

category

result

externalLink

---

## Article

title

slug

excerpt

heroImage

body

publishedAt

---

## Page

title

slug

content

seo

---

# 11. SANITY CMS

Schemas requeridos:

- photographer
- collection
- artwork
- award
- article
- page
- settings

Objetivo:

Todo el contenido debe ser administrable desde Sanity.

---

# 12. COMPONENTES UI

Navbar

Footer

Hero

CollectionCard

ArtworkCard

AwardCard

ArticleCard

GalleryGrid

ContactForm

NewsletterForm

CTASection

---

# 13. FUNCIONALIDADES FUERA DE ALCANCE

- Ecommerce completo
- Pasarela de pagos
- Marketplace
- Multi autor
- IA
- Perfil de usuario
- Wishlist
- CRM

---

# 14. PREGUNTAS PARA EL DESARROLLADOR IA

1. ¿Qué estructura de carpetas propone para Next.js?

2. ¿Qué estrategia utilizar para metadata desde Sanity?

3. ¿Qué estrategia utilizar para generación de sitemap?

4. ¿Qué estrategia SSR / ISR recomienda?

5. ¿Qué estructura propone para imágenes Fine Art?

6. ¿Qué mejoras sugeriría manteniendo el alcance del MVP?

---

# 15. CRITERIOS DE ÉXITO

El MVP se considerará terminado cuando:

✅ Home operativa

✅ Collections operativas

✅ 30 obras publicadas

✅ Photographer Page operativa

✅ Awards Page operativa

✅ Journal operativo

✅ Hospitality operativo

✅ Contact operativo

✅ Sitemap funcional

✅ Robots funcional

✅ Metadata dinámica

✅ Structured Data implementado

✅ Todo el contenido administrable desde Sanity

✅ Lighthouse Desktop ≥ 90

✅ Lighthouse Mobile ≥ 85

✅ Deploy funcional en Vercel