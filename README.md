# EDEN Trips - eden-trips.com

Sitio estático (HTML/CSS/JS, sin WordPress) publicado en Netlify.

## Cómo se publica

- `main` = producción (eden-trips.com). Cada cambio en `main` publica la web y gasta créditos de Netlify (15 por publicación, plan gratis de 300 por mes).
- `dev` = borrador. Vista previa gratis en https://dev--eden-trips-site.netlify.app (pide clave).
- Se trabaja en `dev` y se pasa a `main` todo junto, de una sola vez.
- Cambios chicos: editar el archivo directo en GitHub. Cambios grandes: con Claude.

## Páginas

| Archivo | Página |
|---|---|
| `index.html` | Home |
| `about.html` | About us |
| `trips.html` | Todos los viajes |
| `next-trip.html` | Itamambuca, Brazil Surf Trip (abril 2027) |
| `book-your-place.html` | Formulario de reserva y pago |
| `thanks.html` | Gracias (después de pagar en Stripe) |
| `dates.html` | Encuesta de fechas (formulario Tally pbQOgE) |
| `signup.html` | Lista de espera |
| `patagonia.html` | Patagonia (coming soon) |
| `terms-conditions.html`, `privacy-policy.html` | Legales |
| `_trip-template.html` | Plantilla para armar un viaje nuevo (no se publica) |

Otros archivos:
- `site.css`, `trip.css`: estilos.
- `site.js`, `gallery.js`: menú, animaciones y galería.
- `tracking.js`: Klaviyo, Meta y Google.
- `_redirects`: URLs viejas de WordPress hacia las nuevas.
- `sitemap.xml`, `robots.txt`: para Google (Search Console).

## Carpetas de imágenes

- `img/`: fotos y logos de la web.
- `img/dates/`: imágenes de la página Dates.
- `img/email/`: fotos livianas y recortadas para los mails de Klaviyo. **No borrar ni renombrar**: los mails las buscan acá.

## Cómo funciona una reserva

1. La persona completa el formulario en `book-your-place.html`. Netlify guarda el formulario y manda aviso a info@eden-trips.com. Klaviyo recibe el evento "Booking Form Submitted" con el plan elegido.
2. Pasa a pagar en Stripe con un Payment Link (seña 50% USD 1,200, pago total USD 2,300 o saldo USD 1,200; con el código EARLY500 la seña queda en USD 700 y el pago total en USD 1,800, de 1 a 10 viajeros).
3. Stripe vuelve a `thanks.html` y avisa a Klaviyo ("Successfully Paid").
4. Klaviyo manda el mail que corresponde (flows "EDEN Web 2027").

El detalle completo está en el doc "EDEN - Cómo funciona la web".
