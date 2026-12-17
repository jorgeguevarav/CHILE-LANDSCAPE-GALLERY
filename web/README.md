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

`npm start` requiere una compilación correcta previa. La compatibilidad del runtime y el despliegue en SiteGround deben verificarse por separado.

## Prueba en SiteGround

**Node.js (recomendado, requerido para Brevo, formularios y Sanity):** sube un ZIP con `package.json`, `package-lock.json`, los archivos de configuración y las carpetas `src` y `public` en la raíz; sin `node_modules`, `.next` ni `.env`. SiteGround instala dependencias y ejecuta `npm run build`. Ajustes: Next.js, Node.js 24, npm, `run build`, usar lockfile.

**Exportación estática (alternativa sin Node.js):** `$env:STATIC_EXPORT='true'; npm run build` genera `out`, que se sube a `public_html`. No incluye optimización de imágenes ni rutas API. `public\.htaccess` y `public\index.html` solo se usan en este modo.

Tras desplegar, comprueba `/en`, `/es`, las imágenes y el selector de idioma. `noindex, nofollow` no restringe el acceso público; protege el sitio con contraseña si la prueba debe ser privada.

## Alcance actual

- Portada bilingüe basada en el diseño V1 aprobado.
- Fotografía optimizada mediante `next/image`. Los archivos en `public/images/test` son imágenes de prueba, identificadas en el [manifiesto](../docs/fotos-test-v1/manifest.json); no son una selección aprobada para publicación.
- Textos, firma, imágenes y contenido editorial provisionales. La página muestra un aviso de desarrollo y usa `noindex, nofollow`; no debe publicarse como versión final.
- La navegación de colecciones y visión apunta a secciones de la portada. Las páginas de colección, obra y contacto, Sanity y Brevo aún no están implementados. El indicador de contacto no es un enlace funcional.

## Variables de entorno

La aplicación actual no requiere variables de entorno para funcionar. Las credenciales y opciones para Sanity, Brevo y el despliegue se documentarán al implementar esas integraciones; nunca deben añadirse al repositorio ni exponerse en el navegador.

## Compilación y compatibilidad local

Los comandos de desarrollo y compilación utilizan webpack, con Tailwind a través de PostCSS. En este equipo se verificaron `lint`, `typecheck` y `build`; la última compilación pudo cargar SWC nativo.

Anteriormente, Smart App Control bloqueó ese módulo nativo. Una compilación de prueba funcionó con el respaldo WebAssembly de Next.js sin cambiar la protección. Si vuelve a ser necesario descargar ese respaldo y Next.js no detecta el registro de npm en Windows, puede indicarse en la sesión de PowerShell antes de ejecutar la compilación:

```powershell
$env:npm_config_registry = (npm config get registry)
npm run build
```

La descarga automática del respaldo desde una instalación limpia aún debe verificarse. No se debe desactivar Smart App Control para ejecutar el proyecto.

ESLint 9 se mantiene por compatibilidad con los plugins actuales de `eslint-config-next`, pero ya no tiene soporte. Debe actualizarse cuando sus dependencias admitan una versión vigente.
