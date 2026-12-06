# Tres Colmenas 🍯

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
- **Colores y tipografías:** las variables al inicio de `styles.css`.
- **Fotos:** están en la carpeta `img/`. Para cambiar una, reemplaza el archivo manteniendo el nombre, o cambia la ruta `img` del producto en `script.js`.

## Fotos
Las fotos actuales son de [Unsplash](https://unsplash.com) (licencia libre, uso comercial permitido, sin atribución obligatoria). Son referenciales: lo ideal es reemplazarlas por fotos propias de los productos.
