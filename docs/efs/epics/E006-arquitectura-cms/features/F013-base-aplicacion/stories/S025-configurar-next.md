# S025 - Configurar proyecto Next.js

## Criterios de aceptacion

- El proyecto usa Next.js App Router, React, TypeScript y Tailwind CSS.
- Existe linting y compilacion reproducible.
- Las variables de entorno requeridas estan documentadas.

## Dependencias

- Aprobacion de los entregables de diseño de E008.

## Avance de implementación

- Se creó una aplicación independiente en [`web`](../../../../../../../web/README.md) con App Router, TypeScript y Tailwind CSS.
- `npm run lint`, `npm run typecheck` y `npm run build` pasan en el entorno inicial; la portada compilada se verificó en inglés y español.
- Se utiliza webpack con Tailwind mediante PostCSS. Tras un bloqueo inicial del SWC nativo por Smart App Control, se probó el respaldo WebAssembly sin cambiar la protección. La última compilación pudo cargar SWC nativo.
- Queda pendiente comprobar la descarga automática del respaldo WebAssembly en una instalación limpia y la compatibilidad del despliegue en SiteGround.
- ESLint 9 se mantiene por compatibilidad con los plugins de Next.js, aunque ya no tiene soporte; actualizarlo cuando sus dependencias admitan una versión vigente.
