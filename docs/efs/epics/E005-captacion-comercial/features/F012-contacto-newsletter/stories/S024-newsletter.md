# S024 - Crear suscripcion Newsletter

## Servicio

Brevo Contacts API con double opt-in.

## Criterios de aceptacion

- El formulario valida email.
- La solicitud registra el email en Brevo con estado pendiente de confirmacion.
- Brevo envia la confirmacion y la suscripcion queda activa solo despues del double opt-in.
- La suscripcion muestra un mensaje claro de confirmacion pendiente o error.
- Se evita duplicar el registro de forma evidente.
- Se solicita consentimiento explicito y se incluye opcion de baja en comunicaciones promocionales.
- Las credenciales y los identificadores de lista/plantilla se configuran como variables privadas.
