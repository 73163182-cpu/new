# Diseños Efrain — Sitio web

Sitio web para **Diseños Efrain**: materiales para tapicería y decoración (telas, cueros, espumas, hilos, botones, resortes, patas y accesorios) y trabajos de tapicería, remodelación, restauración y fabricación de muebles a medida.

Construido con **HTML5 + CSS3 + JavaScript vanilla**, sin frameworks ni librerías externas (excepto la fuente tipográfica vía Google Fonts).

## Estructura

```
disenos-efrain/
├── index.html         Inicio
├── nosotros.html       Quiénes somos
├── productos.html       Catálogo de materiales
├── servicios.html       Trabajos y servicios
├── galeria.html         Galería con lightbox
├── contacto.html        Contacto (sin formulario, WhatsApp como canal principal)
├── css/
│   └── styles.css       Sistema de diseño y estilos de todo el sitio
├── js/
│   └── script.js        Menú móvil, WhatsApp, filtros, lightbox, animaciones
├── img/
│   ├── logo/             Recurso oficial del encabezado y favicon (usados tal cual)
│   ├── productos/        Carpeta lista para fotografías reales de productos
│   ├── servicios/        Carpeta lista para fotografías reales de servicios
│   ├── galeria/          Carpeta lista para fotografías reales de proyectos
│   └── hero/              Carpeta lista para la fotografía del hero
└── README.md
```

## Cómo usarlo en VS Code

1. Abre la carpeta `disenos-efrain` en VS Code.
2. Instala la extensión **Live Server** (si no la tienes).
3. Clic derecho sobre `index.html` → **Open with Live Server**.

## Publicar en GitHub Pages

1. Sube el contenido de esta carpeta a un repositorio de GitHub.
2. En el repositorio: **Settings → Pages → Branch: main → carpeta `/root`**.
3. Guarda. El sitio quedará publicado en `https://usuario.github.io/nombre-repositorio/`.

## Pendientes antes de publicar (marcados en el sitio como "pendiente de confirmar")

- **Número de WhatsApp real**: editar la constante `WHATSAPP_NUMBER` en `js/script.js` (línea con el comentario `TODO`). Este único cambio actualiza todos los botones de WhatsApp del sitio.
- **Teléfono, correo, dirección y horario**: reemplazar los textos marcados como `[PENDIENTE DE CONFIRMAR]` en `contacto.html` y en el pie de página de cada archivo `.html`.
- **Mapa**: una vez confirmada la dirección, se puede incrustar un iframe de Google Maps en `contacto.html`.
- **Fotografías reales**: reemplazar los bloques con la clase `swatch` (marcados "Imagen pendiente" / "Fotografía pendiente") por etiquetas `<img>` reales, usando las carpetas `img/productos`, `img/servicios`, `img/galeria` e `img/hero`.
- **Historia y valores de la empresa** (`nosotros.html`): completar los textos marcados como pendientes de confirmación.
- **Productos y servicios específicos**: la estructura en tarjetas (`productos.html`, `servicios.html`, y las secciones destacadas de `index.html`) está pensada para agregar o quitar elementos fácilmente copiando el bloque `<article class="card">` o `<article class="service-card">` existente.

## Identidad visual

El logotipo del encabezado (`img/logo/header-logo.jpg`) y el favicon (`img/logo/favicon.jpeg` y sus variantes en PNG) son los recursos oficiales de marca proporcionados por la clienta. Se usan tal como fueron entregados, sin recolorear ni rediseñar; solo se generaron copias redimensionadas del favicon en los tamaños estándar (16, 32, 48, 180 y 512 px) para compatibilidad con navegadores.

## Qué NO incluye este sitio (por decisión del proyecto)

- Formulario de contacto.
- Carrito de compras, checkout o pagos en línea.
- Precios o testimonios (no fueron proporcionados).
