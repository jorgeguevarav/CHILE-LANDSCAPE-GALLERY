# Archivos Fuente - Referencia Histórica
## Consolidación de Documentos Originales

**Propósito:** Este archivo consolida los documentos originales del proyecto para referencia histórica. La documentación actual y definitiva se encuentra en la estructura EFS.

> **Nota de vigencia:** Este archivo conserva decisiones de la primera version de la documentacion. Las referencias a Vercel son historicas y quedan reemplazadas por la decision vigente: SiteGround GrowBig. La integracion de formularios y Newsletter vigente es Brevo. Consultar [Arquitectura tecnica](../02-tecnica/01-arquitectura.md).

---

## Archivos Fuente Procesados

Los siguientes archivos originales han sido integrados y reorganizados en la estructura EFS:

### 1. idea inicial.md
**Contenido integrado en:**
- `docs/00-fundacional/01-proyecto.md` - Definición del proyecto
- `docs/01-estrategia/01-marca.md` - Estrategia de marca
- `docs/03-contenido/01-catalogo.md` - Contenido y catálogo

**Temas clave extraídos:**
- Origen de la discusión
- Alternativas evaluadas (marca, posicionamiento, rol de Chile)
- Acuerdos preliminares
- Decisiones sobre colecciones y volumen

---

### 2. analisis tecnico.md
**Contenido integrado en:**
- `docs/02-tecnica/01-arquitectura.md` - Stack tecnológico
- `docs/02-tecnica/02-sanity-schema.md` - Schemas de datos

**Temas clave extraídos:**
- Decisiones técnicas consolidadas
- Stack tecnológico (Next.js, React, TypeScript, Sanity, Vercel)
- Modelo de datos (Photographer, Collection, Artwork, Award, Article, Page, Settings)
- Arquitectura Headless CMS
- Criterios de éxito técnicos

---

### 3. estrategia seo.md
**Contenido integrado en:**
- `docs/04-seo/01-estrategia-seo.md` - Estrategia SEO completa

**Temas clave extraídos:**
- Objetivos de posicionamiento
- Entidades SEO principales (Chile, Patagonia, Antarctica, Andes, Atacama, Carlos Guevara)
- Colecciones como activos SEO
- Journal como herramienta editorial
- Requisitos SEO técnicos
- Structured Data (Organization, Person, CreativeWork, Article, CollectionPage)
- Performance y Lighthouse (90+ desktop, 85+ mobile)

---

### 4. ideas tecnicas.md
**Contenido integrado en:**
- `docs/02-tecnica/01-arquitectura.md` - Principios técnicos
- `docs/02-tecnica/02-sanity-schema.md` - Especificaciones de CMS

**Temas clave extraídos:**
- Principios de alcance y simplificación
- Prioridades (SEO, contenido, performance, experiencia visual)
- Arquitectura general (Headless CMS)
- Navegación del sitio
- Contenido MVP
- Schemas de Sanity
- Modelos de datos
- Componentes React
- Despliegue (Vercel, Sanity Cloud)
- Criterios de aceptación

---

### 5. marco teorico.md
**Contenido integrado en:**
- Todos los documentos (como marco conceptual)

**Temas clave extraídos:**
- Fundamentos de galería Fine Art
- Diferenciación vs. competencia
- Posicionamiento premium
- Estrategia de contenido editorial
- Importancia de SEO para galerías digitales

---

## Mapeo de Decisiones Clave

### Decisiones Fundacionales → `docs/00-fundacional/01-proyecto.md`

| Decisión | Estado | Referencia Original |
|----------|--------|-------------------|
| Nombre: Chile Landscape Gallery | ✅ Aprobado | idea inicial.md § 3 |
| Fotógrafo Fundador: Carlos Guevara | ✅ Aprobado | idea inicial.md § 6 |
| Posicionamiento: Galería Fine Art | ✅ Aprobado | idea inicial.md § 4 |
| Colecciones: Patagonia, Andes, Antarctica, Atacama | ✅ Aprobado | idea inicial.md § 8 |
| Volumen: 30 obras | ✅ Aprobado | idea inicial.md § 9 |
| Formatos: Fine Art Paper, Metal, Acrylic | ✅ Aprobado | idea inicial.md § 10 |
| Certificados: Sistema CLG-CGV-... | ✅ Aprobado | idea inicial.md § 12 |

---

### Decisiones Técnicas → `docs/02-tecnica/01-arquitectura.md`

| Decisión | Estado | Referencia Original |
|----------|--------|-------------------|
| Frontend: Next.js + React + TypeScript | ✅ Aprobado | analisis tecnico.md § 2 |
| CMS: Sanity | ✅ Aprobado | analisis tecnico.md § 2 |
| Hosting: Vercel | ✅ Aprobado | analisis tecnico.md § 2 |
| Arquitectura: Headless CMS | ✅ Aprobado | ideas tecnicas.md § 3 |
| SSR: Todo contenido SEO server-side | ✅ Aprobado | estrategia seo.md § 9 |
| Performance: Lighthouse 90+/85+ | ✅ Aprobado | estrategia seo.md § 9 |

---

### Decisiones SEO → `docs/04-seo/01-estrategia-seo.md`

| Decisión | Estado | Referencia Original |
|----------|--------|-------------------|
| Keywords: Chile Landscape Photography | ✅ Aprobado | estrategia seo.md § 1 |
| Entidades SEO: Chile, Patagonia, Andes, etc | ✅ Aprobado | estrategia seo.md § 2 |
| Journal: Herramienta de autoridad | ✅ Aprobado | estrategia seo.md § 3 |
| Structured Data: Obligatorio en todas las páginas | ✅ Aprobado | estrategia seo.md § 6 |
| Multilingüe: Futuro (MVP inglés) | ✅ Aprobado | estrategia seo.md § 10 |

---

## Validaciones Pendientes del Documento Original

Estos puntos requieren confirmación y se encuentran documentados en:
📌 `docs/00-fundacional/01-proyecto.md` - Sección "Validaciones Pendientes"

```
- [ ] Marca: Chile Landscape Gallery
- [ ] Concepto: Galería Fine Art (no portafolio)
- [ ] Fotógrafo Fundador: Carlos Guevara Vivanco
- [ ] Colecciones iniciales: Patagonia, Andes, Antarctica, Atacama
- [ ] Ediciones especiales: Definir "Collector Edition"
- [ ] Premios a destacar: Selección final
- [ ] Crecimiento futuro: Apertura a nuevos fotógrafos
```

---

## Cambios y Reorganización

### Reorganización de Contenido

✅ **Separación por disciplinas:** Los documentos originales se han reorganizado en 5 categorías:
- Fundacional (concepto)
- Estrategia (marca y negocio)
- Técnica (arquitectura y CMS)
- Contenido (gestión y catálogo)
- SEO (posicionamiento)

✅ **Eliminación de duplicados:** Mucho contenido se repetía entre documentos. Se ha consolidado en una única fuente de verdad.

✅ **Mejora de navegabilidad:** Se agregó un índice maestro (`docs/README.md`) para fácil acceso a toda la información.

✅ **Referencias cruzadas:** Se agregaron links internos para conectar conceptos relacionados.

### Enriquecimiento de Contenido

✅ **Schemas Sanity detallados:** Se desarrolló especificación completa con ejemplos de código JavaScript.

✅ **Structured Data completo:** Se agregaron ejemplos JSON-LD para todos los tipos de contenido.

✅ **Tablas y visualización:** Se agregaron tablas para mejorar legibilidad de decisiones.

✅ **Criterios de éxito:** Se definieron métricas y validaciones para cada área.

---

## Ubicación de Documentos

### Original (Archivos fuente)
📁 `ideas/`
- analisis tecnico.md
- estrategia seo.md
- idea inicial.md
- ideas tecnicas.md
- marco teorico.md

### Procesado (Nueva estructura EFS)
📁 `docs/`
- 00-fundacional/01-proyecto.md
- 01-estrategia/01-marca.md
- 02-tecnica/01-arquitectura.md
- 02-tecnica/02-sanity-schema.md
- 03-contenido/01-catalogo.md
- 04-seo/01-estrategia-seo.md
- README.md (Índice)

---

## Recomendaciones

### Para Desarrollo Futuro

1. **Usar la nueva estructura EFS** como documentación principal
2. **Mantener archivos originales** en `/ideas` como referencia histórica
3. **Actualizar la estructura EFS** cuando haya cambios en decisiones
4. **Mantener sincronización** entre decisiones y implementación

### Para Equipo de Proyecto

1. Leer [`docs/README.md`](./README.md) como punto de entrada
2. Consultar documentos específicos según necesidad:
   - Developers → `docs/02-tecnica/`
   - Product Manager → `docs/00-fundacional/` + `docs/01-estrategia/`
   - Content Team → `docs/03-contenido/`
   - SEO Team → `docs/04-seo/`
3. Usar search en documentos para encontrar temas específicos

---

## Control de Versiones

| Versión | Fecha | Cambios |
|---------|-------|---------|
| 1.0 | Dic 2026 | Consolidación inicial de archivos fuente |

---

**Este documento se actualiza cada vez que hay cambios en la documentación de especificaciones.**

**Responsable de actualización:** Equipo de Especificación  
**Próxima revisión:** Después de validación con stakeholders
