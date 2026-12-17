# Chile Landscape Gallery — MVP V1 (base de desarrollo)

Stack acordado: Next.js + React + TypeScript + Tailwind CSS + Sanity. Hosting previsto: SiteGround GrowBig.

## Estado real
- Código inicial de rutas, componentes y siete tipos de contenido en Sanity.
- **Sin conexión activa** a Sanity: se requiere crear el proyecto e ingresar `projectId`.
- **Sin fotografías reales**: las 30 obras seleccionadas por el usuario deben cargarse. No se incluyen imágenes de terceros ni datos ficticios.
- **Sin venta ni formularios funcionales**: no hay checkout en el PRD V1; datos para contacto y servicio de envío pendientes.
- **Sin despliegue ni validación de compilación** en esta entrega: ejecutar `npm install`, `npm run build` y probar los flujos en su equipo.

## Arranque local
1. Instalar Node.js compatible con Next.js 16 y Sanity (recomendado Node 22 LTS actualizado).
2. En la carpeta del proyecto: `npm install`.
3. Crear proyecto en Sanity y dataset `production` en https://www.sanity.io/manage . Copiar `.env.example` a `.env.local` y reemplazar `YOUR_SANITY_PROJECT_ID`.
4. Ejecutar `npm run dev`, abrir `http://localhost:3000/studio` e iniciar sesión en Sanity. En Sanity configurar CORS para localhost:3000 si hiciera falta.
5. Crear documentos: Photographer (slug `carlos-guevara-vivanco`), 4 Collections (Patagonia, Andes, Antarctica, Atacama), 30 Artwork, Awards y Articles. Publicarlos.
6. Revisar la Home y todas las páginas, `npm run build`, luego `npm start`.

## SiteGround GrowBig
- En SiteGround: Client Area > Websites > Node.js Projects > New Project. Recomendada integración GitHub.
- Elegir preset Next.js, Node.js compatible, npm, comando de build `npm run build`, y entorno persistentemente ejecutado según las opciones de SiteGround.
- Incluir variables en el panel de SiteGround (`NEXT_PUBLIC_SANITY_PROJECT_ID`, `NEXT_PUBLIC_SANITY_DATASET`, `NEXT_PUBLIC_SITE_URL` con dominio efectivo).
- No incluir `.env.local` ni secretos en el repositorio. Configurar CORS/domino de Sanity.
- Probar sitemap, robots, imágenes, metadata y páginas dinámicas en el sitio desplegado.

## Pendientes definidos en el PRD
- Diseño definitivo de Home, Collections, Artwork y página del fotógrafo.
- Captación: elegir destino e implementación segura de contacto, Hospitality y Licensing.
- Datos comerciales de edición y formatos (sin pagos en V1).
- SEO: implementar y validar JSON-LD `Organization`, `Person`, `CollectionPage`, `VisualArtwork`, `Article`, BreadcrumbList; completar metadatos de Journal y Awards. El esqueleto incluye canonical para colección y obra, metadata básica y sitemap/robots; **los requisitos SEO aún no están completados**.
- Añadir páginas 404/privacidad/términos cuando se definan contenidos.
- Confirmar comportamiento de caché/revalidación al publicar nuevos contenidos y excluir Studio de indexación desde su layout/política de despliegue.

## Manual para desarrollo IA
Este repositorio no altera el modelo aprobado. No inventar biografías, premios, títulos ni precios. Implementar únicamente requisitos de V1, registrar dudas antes de añadir capacidades, y verificar funcionalidad tras conectar Sanity. 
