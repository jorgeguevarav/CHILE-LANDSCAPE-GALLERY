# Estructura del Proyecto
## Índice de Documentación EFS

**Versión:** 1.0  
**Última Actualización:** Diciembre 2026

---

## Propósito

Este documento index sirve como navegación centralizada a toda la documentación del proyecto Chile Landscape Gallery. Está organizado por disciplina y fase del proyecto.

---

## Estructura de Carpetas

```
docs/
├── 00-fundacional/     → Definición y conceptos base
├── 01-estrategia/      → Estrategia de marca y negocio
├── 02-tecnica/         → Especificaciones técnicas
├── 03-contenido/       → Gestión de contenido
├── 04-seo/             → Estrategia SEO
└── efs/                → Backlog Epic, Feature y Story
```

## Backlog EFS

La estructura EFS del proyecto se encuentra en [docs/efs/README.md](efs/README.md).

Contiene:

- 7 Epics.
- 18 Features.
- 37 Stories.

---

## 📋 Documentos Fundacionales

**Ruta:** `docs/00-fundacional/`

### [01 - Proyecto](./00-fundacional/01-proyecto.md)
- Concepto y visión
- Propuesta de valor
- Posicionamiento
- Estructura comercial
- Catálogo inicial
- Validaciones pendientes

---

## 🎯 Estrategia

**Ruta:** `docs/01-estrategia/`

### [01 - Marca](./01-estrategia/01-marca.md)
- Nombre y identidad
- Estructura de marca
- Posicionamiento de mercado
- Rol de Chile como activo
- Identidad visual (recomendaciones)
- Comunicación y tono
- Métricas de éxito

---

## 🔧 Especificaciones Técnicas

**Ruta:** `docs/02-tecnica/`

### [01 - Arquitectura](./02-tecnica/01-arquitectura.md)
- Stack tecnológico
- Arquitectura general
- Modelo de datos
- Rutas y navegación
- Estrategia de renderizado
- Optimizaciones
- Criterios de éxito

### [02 - Sanity Schema](./02-tecnica/02-sanity-schema.md)
- Schemas requeridos
- Definición de cada schema
- Campos y validaciones
- Tipos personalizados
- Configuraciones especiales

---

## 📄 Gestión de Contenido

**Ruta:** `docs/03-contenido/`

### [01 - Catálogo](./03-contenido/01-catalogo.md)
- Fotógrafos
- Colecciones (Patagonia, Andes, Antarctica, Atacama)
- Obras (30 total)
- Artículos del journal
- Premios y reconocimientos
- Páginas estáticas
- Especificaciones de imágenes
- Validaciones pendientes

---

## 🔍 SEO y Visibilidad

**Ruta:** `docs/04-seo/`

### [01 - Estrategia SEO](./04-seo/01-estrategia-seo.md)
- Objetivos de posicionamiento
- Keywords principales
- Entidades SEO
- Estrategia de contenido
- Requisitos técnicos
- Structured Data
- Optimizaciones de imágenes
- Performance SEO
- Estrategia de link building
- Multilingüe (roadmap)
- Métricas de éxito

---

## 📊 Resumen de Decisiones Consolidadas

### ✅ Decisiones Aprobadas

| Aspecto | Decisión | Documento |
|---------|----------|-----------|
| Marca | Chile Landscape Gallery | [Proyecto](./00-fundacional/01-proyecto.md) |
| Fotógrafo Fundador | Carlos Guevara Vivanco | [Proyecto](./00-fundacional/01-proyecto.md) |
| Colecciones | Patagonia, Andes, Antarctica, Atacama | [Catálogo](./03-contenido/01-catalogo.md) |
| Volumen Inicial | 30 obras + 5-10 artículos | [Catálogo](./03-contenido/01-catalogo.md) |
| Frontend | Next.js + React + TypeScript | [Arquitectura](./02-tecnica/01-arquitectura.md) |
| CMS | Sanity | [Arquitectura](./02-tecnica/01-arquitectura.md) |
| Hosting | SiteGround GrowBig | [Arquitectura](./02-tecnica/01-arquitectura.md) |
| Formularios y Newsletter | Brevo | [Arquitectura](./02-tecnica/01-arquitectura.md) |
| Estrategia SEO | Territorial (Chile, Patagonia, etc) | [SEO](./04-seo/01-estrategia-seo.md) |

---

## ⏳ Validaciones Pendientes

Los siguientes puntos requieren confirmación antes de iniciar desarrollo:

- [ ] Marca definitiva: **Chile Landscape Gallery**
- [ ] Concepto: **Galería Fine Art** (no portafolio personal)
- [ ] Fotógrafo Fundador: **Carlos Guevara Vivanco**
- [ ] Colecciones iniciales: **Patagonia, Andes, Antarctica, Atacama**
- [ ] Ediciones especiales: Definir "Collector Edition"
- [ ] Premios a destacar: Selección final con links
- [ ] Crecimiento futuro: Apertura a nuevos fotógrafos

Ver [Proyecto](./00-fundacional/01-proyecto.md#validaciones-pendientes) para más detalles.

---

## 🎯 Próximas Etapas

### Fase 1: Especificación (✅ Completada)
- [x] Definición del proyecto
- [x] Estrategia de marca
- [x] Especificaciones técnicas
- [x] Gestión de contenido
- [x] Estrategia SEO

### Fase 2: Diseño
- [ ] UX/UI Design
- [ ] Diseño visual
- [ ] Prototipado
- [ ] Validación con stakeholders

### Fase 3: Desarrollo
- [ ] Setup de proyecto Next.js
- [ ] Implementación de schemas en Sanity
- [ ] Desarrollo de componentes React
- [ ] Integración de contenido
- [ ] Testing

### Fase 4: Deployment
- [ ] Contenido completo en Sanity
- [ ] Deploy a SiteGround GrowBig
- [ ] Testing en producción
- [ ] Configuración de SEO
- [ ] Launch

---

## 🔗 Referencias Cruzadas

### Por Disciplina

- **Estrategia:** [Marca](./01-estrategia/01-marca.md)
- **Producto:** [Proyecto](./00-fundacional/01-proyecto.md)
- **Desarrollo:** [Arquitectura](./02-tecnica/01-arquitectura.md), [Sanity Schema](./02-tecnica/02-sanity-schema.md)
- **Contenido:** [Catálogo](./03-contenido/01-catalogo.md)
- **Marketing:** [SEO](./04-seo/01-estrategia-seo.md)

### Por Pregunta

**¿Qué es Chile Landscape Gallery?**
→ [Proyecto](./00-fundacional/01-proyecto.md)

**¿Cómo la diferenciamos?**
→ [Marca](./01-estrategia/01-marca.md)

**¿Qué tecnología usamos?**
→ [Arquitectura](./02-tecnica/01-arquitectura.md)

**¿Qué contenido tendremos?**
→ [Catálogo](./03-contenido/01-catalogo.md)

**¿Cómo la posicionamos en Google?**
→ [SEO](./04-seo/01-estrategia-seo.md)

**¿Qué campos tiene cada documento?**
→ [Sanity Schema](./02-tecnica/02-sanity-schema.md)

---

## 📝 Notas de Implementación

### Para Desarrolladores

1. Leer [Arquitectura](./02-tecnica/01-arquitectura.md) para entender la estructura
2. Revisar [Sanity Schema](./02-tecnica/02-sanity-schema.md) para configuración CMS
3. Consultar [Catálogo](./03-contenido/01-catalogo.md) para tipos de contenido
4. Implementar requisitos de [SEO](./04-seo/01-estrategia-seo.md)

### Para Product Managers

1. Revisión general: [Proyecto](./00-fundacional/01-proyecto.md)
2. Validaciones pendientes en cada documento
3. Coordinar con Design para [Marca](./01-estrategia/01-marca.md)

### Para Equipo de Contenido

1. Especificaciones en [Catálogo](./03-contenido/01-catalogo.md)
2. Keywords en [SEO](./04-seo/01-estrategia-seo.md)
3. Schemas disponibles en [Sanity Schema](./02-tecnica/02-sanity-schema.md)

---

## 📞 Contacto y Responsabilidades

*Por definir durante fase de implementación*

---

## 📄 Versionado

| Versión | Fecha | Cambios |
|---------|-------|---------|
| 1.0 | Dic 2026 | Documento inicial completo |

---

**Última actualización:** Diciembre 2026  
**Responsable:** Equipo de Especificación  
**Estado:** Listo para Fase de Diseño
