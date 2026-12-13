# Sanity CMS - Schema Design
## Especificaciones de Schemas

---

## 1. Photographer Schema

### Propósito
Administrar información de fotógrafos.

### Campos

```javascript
{
  name: 'photographer',
  title: 'Photographer',
  type: 'document',
  
  fields: [
    {
      name: 'name',
      title: 'Full Name',
      type: 'string',
      validation: Rule => Rule.required()
    },
    {
      name: 'slug',
      title: 'URL Slug',
      type: 'slug',
      options: {
        source: 'name'
      },
      validation: Rule => Rule.required()
    },
    {
      name: 'portrait',
      title: 'Portrait Image',
      type: 'image'
    },
    {
      name: 'shortBio',
      title: 'Short Biography',
      type: 'string',
      description: 'Max 200 characters'
    },
    {
      name: 'fullBio',
      title: 'Full Biography',
      type: 'text'
    },
    {
      name: 'socialLinks',
      title: 'Social Links',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            { name: 'platform', type: 'string' },
            { name: 'url', type: 'url' }
          ]
        }
      ]
    }
  ]
}
```

---

## 2. Collection Schema

### Propósito
Administrar colecciones de obras.

### Campos

```javascript
{
  name: 'collection',
  title: 'Collection',
  type: 'document',
  
  fields: [
    {
      name: 'title',
      title: 'Collection Title',
      type: 'string',
      validation: Rule => Rule.required()
    },
    {
      name: 'slug',
      title: 'URL Slug',
      type: 'slug',
      options: {
        source: 'title'
      }
    },
    {
      name: 'heroImage',
      title: 'Hero Image',
      type: 'image'
    },
    {
      name: 'description',
      title: 'Description',
      type: 'text'
    },
    {
      name: 'seoTitle',
      title: 'SEO Title',
      type: 'string',
      description: 'Recomendado: 50-60 caracteres'
    },
    {
      name: 'seoDescription',
      title: 'SEO Description',
      type: 'text',
      description: 'Recomendado: 150-160 caracteres'
    }
  ]
}
```

---

## 3. Artwork Schema

### Propósito
Administrar obras individuales.

### Campos

```javascript
{
  name: 'artwork',
  title: 'Artwork',
  type: 'document',
  
  fields: [
    {
      name: 'title',
      title: 'Artwork Title',
      type: 'string',
      validation: Rule => Rule.required()
    },
    {
      name: 'slug',
      title: 'URL Slug',
      type: 'slug',
      options: {
        source: 'title'
      }
    },
    {
      name: 'photographer',
      title: 'Photographer',
      type: 'reference',
      to: [{ type: 'photographer' }]
    },
    {
      name: 'collection',
      title: 'Collection',
      type: 'reference',
      to: [{ type: 'collection' }]
    },
    {
      name: 'story',
      title: 'Artwork Story',
      type: 'text',
      description: 'Historia detrás de la obra'
    },
    {
      name: 'location',
      title: 'Location',
      type: 'string'
    },
    {
      name: 'country',
      title: 'Country',
      type: 'string'
    },
    {
      name: 'year',
      title: 'Year',
      type: 'number'
    },
    {
      name: 'heroImage',
      title: 'Main Image',
      type: 'image'
    },
    {
      name: 'gallery',
      title: 'Gallery Images',
      type: 'array',
      of: [{ type: 'image' }]
    },
    {
      name: 'featured',
      title: 'Featured',
      type: 'boolean'
    },
    {
      name: 'edition',
      title: 'Edition Info',
      type: 'object',
      fields: [
        { name: 'type', type: 'string' },
        { name: 'number', type: 'number' },
        { name: 'total', type: 'number' }
      ]
    }
  ]
}
```

---

## 4. Award Schema

### Propósito
Administrar premios y reconocimientos.

### Campos

```javascript
{
  name: 'award',
  title: 'Award',
  type: 'document',
  
  fields: [
    {
      name: 'title',
      title: 'Award Title',
      type: 'string',
      validation: Rule => Rule.required()
    },
    {
      name: 'organization',
      title: 'Organization',
      type: 'string'
    },
    {
      name: 'year',
      title: 'Year',
      type: 'number'
    },
    {
      name: 'category',
      title: 'Category',
      type: 'string'
    },
    {
      name: 'result',
      title: 'Result (e.g., Winner, Finalist)',
      type: 'string'
    },
    {
      name: 'externalLink',
      title: 'External Link',
      type: 'url'
    }
  ]
}
```

---

## 5. Article Schema

### Propósito
Administrar artículos del journal.

### Campos

```javascript
{
  name: 'article',
  title: 'Journal Article',
  type: 'document',
  
  fields: [
    {
      name: 'title',
      title: 'Article Title',
      type: 'string',
      validation: Rule => Rule.required()
    },
    {
      name: 'slug',
      title: 'URL Slug',
      type: 'slug',
      options: {
        source: 'title'
      }
    },
    {
      name: 'excerpt',
      title: 'Excerpt',
      type: 'string',
      description: 'Resumen corto'
    },
    {
      name: 'heroImage',
      title: 'Hero Image',
      type: 'image'
    },
    {
      name: 'body',
      title: 'Article Body',
      type: 'blockContent'
    },
    {
      name: 'publishedAt',
      title: 'Published At',
      type: 'datetime'
    },
    {
      name: 'category',
      title: 'Category',
      type: 'string',
      options: {
        list: [
          'Patagonia',
          'Antarctica',
          'Andes',
          'Atacama',
          'Photography',
          'Expeditions',
          'Awards'
        ]
      }
    },
    {
      name: 'author',
      title: 'Author',
      type: 'reference',
      to: [{ type: 'photographer' }]
    }
  ]
}
```

---

## 6. Page Schema

### Propósito
Administrar páginas estáticas (About, Contact, etc).

### Campos

```javascript
{
  name: 'page',
  title: 'Page',
  type: 'document',
  
  fields: [
    {
      name: 'title',
      title: 'Page Title',
      type: 'string',
      validation: Rule => Rule.required()
    },
    {
      name: 'slug',
      title: 'URL Slug',
      type: 'slug',
      options: {
        source: 'title'
      }
    },
    {
      name: 'content',
      title: 'Page Content',
      type: 'blockContent'
    },
    {
      name: 'seo',
      title: 'SEO',
      type: 'object',
      fields: [
        { name: 'title', type: 'string' },
        { name: 'description', type: 'text' }
      ]
    }
  ]
}
```

---

## 7. Settings Schema

### Propósito
Configuración global del sitio.

### Campos

```javascript
{
  name: 'settings',
  title: 'Site Settings',
  type: 'document',
  
  fields: [
    {
      name: 'siteName',
      title: 'Site Name',
      type: 'string'
    },
    {
      name: 'siteDescription',
      title: 'Site Description',
      type: 'text'
    },
    {
      name: 'defaultOgImage',
      title: 'Default OG Image',
      type: 'image'
    },
    {
      name: 'contactEmail',
      title: 'Contact Email',
      type: 'string'
    },
    {
      name: 'socialLinks',
      title: 'Social Links',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            { name: 'platform', type: 'string' },
            { name: 'url', type: 'url' }
          ]
        }
      ]
    }
  ]
}
```

---

## 8. blockContent Type

### Propósito
Contenido enriquecido (texto formateado, imágenes, etc).

### Configuración

```javascript
{
  name: 'blockContent',
  title: 'Block Content',
  type: 'array',
  of: [
    {
      type: 'block',
      styles: [
        { title: 'Normal', value: 'normal' },
        { title: 'H1', value: 'h1' },
        { title: 'H2', value: 'h2' },
        { title: 'H3', value: 'h3' },
        { title: 'Quote', value: 'blockquote' }
      ]
    },
    {
      type: 'image'
    }
  ]
}
```

---

## Consideraciones de Implementación

### Validaciones

- Todos los `slug` deben ser únicos
- Los `title` son obligatorios en documentos principales
- Las referencias deben validar que el documento referenciado exista

### Taxonomía

- Collections: 4 iniciales (Patagonia, Andes, Antarctica, Atacama)
- Articles: 7 categorías disponibles
- Awards: Sin restricción

### Búsqueda y Filtrado

- Implementar GROQ queries para:
  - Obras por colección
  - Artículos por categoría
  - Obras destacadas
  - Premios por año

### Webhooks

- Configurar webhook en Sanity para triggear revalidación en Next.js
- Endpoint: `https://yourdomain.com/api/revalidate`
