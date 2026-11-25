# EDEN TRIPS — sitio en HTML (reemplazo de WordPress)

Copia fiel de eden-trips.com en HTML/CSS puro, construida sobre el spec medido
del DOM original a 1440px. Sin WordPress, sin Elementor, sin plugins, sin base
de datos.

## Archivos

```
index.html              Home
about.html              About Us
next-trip.html          Itamambuca, Brazil Surf Trip
book-your-place.html    Reserva (tarjeta sticky, carrusel, pagos, disclaimers)
terms-conditions.html   Términos y condiciones
privacy-policy.html     Política de privacidad
site.css                Sistema de diseño + nav + footer (compartido)
site.js                 Nav mobile, animaciones de scroll
img/                    Fotos y símbolos oficiales de marca
```

## Sistema de diseño (está todo en `site.css`, en `:root`)

| Token | Valor | Uso |
|---|---|---|
| `--lime` | `#C9E239` | acento, botones, links |
| `--black` | `#000000` | fondo dominante |
| `--brown` | `#604F47` | secciones y tarjetas |
| `--btn-dark` | `#404040` | botones oscuros |
| `--card` | `rgba(16,16,16,0.68)` | tarjetas translúcidas |

**Tipografías** (Google Fonts, ya cargadas):
Host Grotesk (titulares) · Roboto Mono (UI, labels, listas, footer) ·
Roboto Flex (párrafos) · Inter (montos de pago).

## Símbolos de marca — PNG originales de WordPress

| Archivo | Qué es | Dónde va |
|---|---|---|
| `logo-eden.png` | Wordmark `EDEN®` blanco | Nav de todas las páginas |
| `badge-eden.png` | Badge circular E-D-E-N | Centro del footer |
| `sym-sun.png` | Montaña con sol, lima | Home, tarjeta Brazil |
| `sym-ring-brown.png` | Anillo de 3 figuras, marrón | Home, sección lima |
| `sym-ring-lime.png` | El mismo anillo, lima | Next Trip |
| `sym-figures.png` | 3 figuras en fila, lima | Book Your Place |

## 1. Subir al servidor

Subí **todo el contenido de esta carpeta** (incluida `img/`) a la carpeta
pública de tu hosting — normalmente `public_html`.

- **cPanel:** File Manager → `public_html` → Upload.
- **FTP (FileZilla):** conectás y arrastrás todo a `public_html`.

Como el home se llama `index.html`, al entrar a tu dominio se abre solo.

> ⚠️ Si WordPress sigue instalado en `public_html`, hacé backup y sacá los
> archivos de WP antes (o subí esto a una subcarpeta para probar primero,
> ej. `public_html/nuevo/` → `eden-trips.com/nuevo/`).

## 2. Editar sin depender de Claude

Todo es texto plano. Abrilo con **Visual Studio Code** (gratis) o cualquier editor.

**Cambiar un texto:** buscá la frase (Ctrl+F) y reemplazala. Guardá y subí ese archivo.

**Cambiar el precio:** buscá `2,400`. Está en el home, next-trip y book-your-place.

**Cambiar las fechas:** buscá `Oct 25`.

**Cambiar una foto:** reemplazá el archivo en `img/` manteniendo el mismo
nombre. No hay que tocar el HTML.

**Colores y tipografías:** están arriba en `site.css`, en `:root`.

## 3. Conectar el pago con Stripe

En `book-your-place.html`, al final, está el handler del botón `Reserve spot`:

```js
document.getElementById('reserve').addEventListener('click', function(){
  /* TODO: reemplazar por el Stripe Payment Link */
  location.href = 'mailto:info@eden-trips.com?...';
});
```

Creá un **Payment Link** en el panel de Stripe (uno de USD 500 para la seña y
otro de USD 2,400 si querés el pago completo) y reemplazá ese `location.href`
por tu link. Los pedidos te llegan al dashboard de Stripe.

## 4. Conectar Klaviyo / Analytics / Meta Pixel

Pegá los scripts antes de `</head>` en cada página, igual que hacías en
WordPress. Para un formulario de Klaviyo, pegá el `<div class="klaviyo-form-XXX">`
donde quieras que aparezca y el script del `company_id` antes de `</body>`.

## 5. Agregar un viaje nuevo

1. Duplicá `next-trip.html` → por ejemplo `morocco.html`.
2. Cambiá textos, fechas, precio y fotos.
3. Agregá el link en el nav de todas las páginas.

Si llegan a tener 2+ viajes activos conviene una página que los liste — pedímela
cuando haga falta.

## Pendientes

- **Stripe**: el botón hoy abre un email (ver punto 3).
- **Favicon**: agregá `<link rel="icon" href="img/favicon.png">` en el `<head>`.
- **Página `/dates/`**: existe en el sitio original con otro diseño y un form
  embebido; no está replicada acá.
