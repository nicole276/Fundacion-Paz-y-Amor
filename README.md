# Fundación Paz y Amor — versión Next.js

Misma página que la versión HTML, reconstruida como proyecto Next.js (App Router, React) para que puedas
seguir desarrollándola con componentes, o desplegarla en Vercel/Node.

## Cómo correrla
```bash
npm install
npm run dev       # http://localhost:3000, con recarga en caliente
```
Para producción:
```bash
npm run build
npm start
```

## Qué editar
Todo el contenido (textos, actividades, viajes, galería y datos de contacto/WhatsApp) está en **`lib/data.js`**,
igual que en la versión HTML. No necesitas tocar los componentes para cambiar esos datos.

- `contacto.whatsapp`: tu número con indicativo, sin + ni espacios (ej. `573001234567`). Vacío = se ocultan los botones de WhatsApp.
- `actividades`, `viajes`, `galeria`: nombres, precios, lugares y textos reales de la fundación.

## Estructura
- `app/page.js` — la página, armada con los componentes de `components/`.
- `app/layout.js` — fuentes (Fraunces + Manrope, locales) y metadatos.
- `app/globals.css` — todo el diseño.
- `lib/data.js` — contenido editable y el armador de enlaces de WhatsApp.
- `components/` — un componente por bloque (Header, Stats, Activities, Trips, Gallery, DonateBand, VolunteerForm, etc.).

## Importante — igual que en la versión HTML
- **No cobra en línea de verdad.** Donaciones y reservas de viaje funcionan por WhatsApp/transferencia, porque me dijiste que aún no tienen cuenta en una pasarela de pagos (Wompi, PayU, etc.). Cuando la tengan, se puede conectar un botón de pago real.
- **La galería son ilustraciones de muestra**, no fotos reales — reemplázalas cuando tengan fotos de la fundación (lo más práctico: ponerlas en `public/assets/img/` y usarlas con `next/image` en `components/Gallery.js`).
- El formulario de voluntariado no tiene servidor propio: abre WhatsApp (o el correo) con los datos ya escritos.
