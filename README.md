# Miel del Valle 🍯

Sitio web para vender miel. Es estático (HTML, CSS y JavaScript, sin dependencias): basta con abrir `index.html` o subirlo a cualquier hosting (GitHub Pages, Netlify, Vercel).

## Qué incluye
- Portada, catálogo con filtros y tamaños, sección "Nosotros", beneficios, opiniones, preguntas frecuentes y contacto.
- Carrito de compras que se guarda en el navegador.
- El pedido se envía por **WhatsApp** con el detalle y el total.
- Diseño adaptado a celulares.

## Cómo personalizarlo
- **Número de WhatsApp y monto para despacho gratis:** al inicio de `script.js` (`WHATSAPP_NUMBER`, `FREE_SHIPPING_FROM`).
- **Productos y precios:** el arreglo `PRODUCTS` en `script.js`.
- **Textos, dirección, teléfono y correo:** en `index.html`.
- **Colores:** las variables al inicio de `styles.css`.
