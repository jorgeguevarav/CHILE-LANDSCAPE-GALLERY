# Chile Landscape Gallery — aplicación web

Primera etapa independiente de `chile-landscape-gallery-v1`, desarrollada con Next.js App Router, React, TypeScript y Tailwind CSS.

## Desarrollo local

Se requiere Node.js 20.9 o posterior y npm. Desde este directorio:

```powershell
npm ci
npm run dev
```

La aplicación está disponible normalmente en `http://localhost:3000`. La raíz redirige a `/en`; la portada en español está en `/es`. El selector de idioma navega entre ambas rutas.

```powershell
npm run lint
npm run typecheck
npm run build
npm start
```

`npm start` requiere una compilación correcta previa. El catálogo conectado a Sanity debe desplegarse como aplicación Node.js; la exportación estática anterior solo corresponde a la portada y no admite el catálogo ni Studio.

## Prueba en SiteGround

**Node.js:** sube un ZIP con `package.json`, `package-lock.json`, `sanity.config.ts`, los archivos de configuración y las carpetas `src` y `public` en la raíz; sin `node_modules`, `.next` ni `.env`. SiteGround instala dependencias y ejecuta `npm run build`. Ajustes: Next.js, Node.js 24, npm, `run build`, usar lockfile. Configura `SANITY_READ_TOKEN` como variable privada para build y ejecución antes del despliegue.

No se admite `STATIC_EXPORT=true` para el catálogo ni Studio: requieren una aplicación Node.js. El ZIP estático anterior es una instantánea independiente de la portada, sin estas funcionalidades.

Tras desplegar, comprueba `/en`, `/es`, las imágenes y el selector de idioma. `noindex, nofollow` no restringe el acceso público; protege el sitio con contraseña si la prueba debe ser privada.

## Alcance actual

- Portada bilingüe basada en el diseño V1 aprobado.
- Fotografía optimizada mediante `next/image`. Los archivos en `public/images/test` son imágenes de prueba, identificadas en el [manifiesto](../docs/fotos-test-v1/manifest.json); no son una selección aprobada para publicación.
- Textos, firma, imágenes y contenido editorial provisionales. La página muestra un aviso de desarrollo y usa `noindex, nofollow`; no debe publicarse como versión final.
- Las cuatro colecciones y 30 obras de prueba se consultan desde Sanity; las páginas de catálogo y obra están disponibles en ambos idiomas. Los títulos sin traducción muestran el original en español. Los textos y datos que faltan no se inventan.
- Sanity Studio está disponible en `/studio` para los miembros autorizados. El inicio de sesión y la edición en el servidor desplegado aún deben comprobarse.
- La página de contacto y Brevo aún no están implementados. El indicador de contacto no es un enlace funcional.

## Variables de entorno

El catálogo usa `SANITY_READ_TOKEN`, un token Viewer del proyecto de Sanity, solo en el servidor. Configúralo en `web/.env.local` para desarrollo y como variable privada en SiteGround. Sin él, las páginas del catálogo informan de un error en lugar de mostrar datos vacíos.

La importación local de prueba (`node scripts/import-test-catalog.mjs`) requiere además `SANITY_IMPORT_TOKEN` con permisos Editor y los archivos originales en `docs`; no configures ese token de escritura en SiteGround. La importación no sobrescribe documentos existentes.

Para preparar las traducciones propuestas de los 21 títulos en español, ejecuta `node scripts/propose-title-translations.mjs` para revisar los candidatos y añade `--apply` para crear borradores en Sanity. Se omiten obras con borradores o traducciones existentes y títulos originales cambiados. Las propuestas requieren revisión editorial y publicación manual; las nueve referencias antárticas se dejan sin modificar.

Nunca añadas estos tokens al repositorio, al ZIP de despliegue ni a variables con prefijo `NEXT_PUBLIC_`. Las credenciales de Brevo se documentarán al implementar esa integración.

El dataset `clg-development` es privado, pero el sitio publicado muestra los registros consultados. Las imágenes de un dataset de Sanity son accesibles a quien conozca su URL CDN, incluso si el dataset es privado. La carga de estas imágenes de prueba fue autorizada y no implica aprobación para lanzamiento.

## Compilación y compatibilidad local

Los comandos de desarrollo y compilación utilizan webpack, con Tailwind a través de PostCSS. En este equipo se verificaron `lint`, `typecheck` y `build`; la última compilación pudo cargar SWC nativo.

Anteriormente, Smart App Control bloqueó ese módulo nativo. Una compilación de prueba funcionó con el respaldo WebAssembly de Next.js sin cambiar la protección. Si vuelve a ser necesario descargar ese respaldo y Next.js no detecta el registro de npm en Windows, puede indicarse en la sesión de PowerShell antes de ejecutar la compilación:

```powershell
$env:npm_config_registry = (npm config get registry)
npm run build
```

La descarga automática del respaldo desde una instalación limpia aún debe verificarse. No se debe desactivar Smart App Control para ejecutar el proyecto.

ESLint 9 se mantiene por compatibilidad con los plugins actuales de `eslint-config-next`, pero ya no tiene soporte. Debe actualizarse cuando sus dependencias admitan una versión vigente.
