# S023 - Crear formulario de contacto

## Servicio

Brevo Transactional Email, invocado desde una ruta server-side de Next.js alojada en SiteGround.

## Criterios de aceptacion

- `/contact` valida nombre, email y mensaje.
- Permite seleccionar tipo de consulta.
- La consulta se envia al correo de contacto mediante Brevo.
- El usuario recibe confirmacion de envio sin exponer detalles internos del proveedor.
- La API key de Brevo solo se usa en servidor.
- Las consultas no se agregan automaticamente a la lista Newsletter.
- Se aplican validacion server-side y proteccion basica contra spam.
