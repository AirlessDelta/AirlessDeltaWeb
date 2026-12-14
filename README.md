# Airless DELTA — Industrial Spray Machines (El Salvador)

Sitio web corporativo y catálogo técnico de **DELTA Industrial Spray Machines**, distribuido en El Salvador por **GRUPO PARTES**.

Aplicación SPA desarrollada con **React 18**, **Vite 6**, **Tailwind CSS 3**, **Lucide React** y **Lenis**, con prerenderizado estático de metadatos SEO por ruta y despliegue configurado para **Netlify**.

---

## Requisitos e Instalación

- **Node.js:** v20 o superior (configurado en `netlify.toml`).
- **Gestor de paquetes:** `npm`.

```bash
# 1. Instalar dependencias
npm install

# 2. Iniciar servidor de desarrollo
npm run dev

# 3. Ejecutar pruebas unitarias (Vitest)
npm test

# 4. Compilar para producción + prerenderizado SEO
npm run build

# 5. Previsualizar el build de producción
npm run preview
```

---

## Estructura del Proyecto

```text
├── index.html                        # Plantilla HTML base (inyecta __SITE_ORIGIN__ en build)
├── netlify.toml                      # Configuración de build, redirects SPA y cabeceras HTTP
├── vite.config.js                    # Plugin React + reemplazo de __SITE_ORIGIN__
├── tailwind.config.js                # Tokens de diseño (colores navy/blue/line, tipografías)
├── scripts/
│   └── prerender-seo-pages.mjs       # Post-build: genera HTML por ruta, sitemap.xml y robots.txt en dist/
├── public/
│   ├── _redirects                    # Fallback de rutas para Netlify
│   └── img/                          # Imágenes estáticas (hero, maquinas, accesorios, repuestos, industrias, empresa)
└── src/
    ├── main.jsx                      # Punto de entrada React + proveedor Lenis
    ├── App.jsx                       # Orquestador de vistas, modales y estado global de navegación
    ├── index.css                     # Estilos base y utilidades Tailwind
    ├── config/
    │   ├── siteOrigin.js             # Dominio canónico de producción (https://airlessdelta.com)
    │   ├── siteSeo.js                # Definición de rutas, metadatos OG/Twitter y JSON-LD
    │   └── featureFlags.js           # Activación de funcionalidades y módulos en desarrollo
    ├── context/
    │   └── CartContext.jsx           # Estado de la lista/carrito de cotización
    ├── data/
    │   └── deltaData.js              # Catálogo completo, especificaciones, repuestos y datos de contacto
    ├── components/                   # Header, Footer, Modales, ToastSnackbar, ModuloEnConstruccion, SeoMetadata
    ├── vistas/                       # Inicio, Maquinaria, Accesorios, Repuestos, Aplicaciones, Mantenimiento, Nosotros, Contacto
    └── __tests__/                    # Pruebas con Vitest + jsdom (components.test.jsx, deltaData.test.js)
```

---

## Arquitectura y Puntos Clave para Desarrolladores

### 1. Datos del Catálogo y Contacto (`src/data/deltaData.js`)
Toda la información comercial, modelos de maquinaria, repuestos, cronograma de mantenimiento y canales de contacto viven centralizados en `deltaData`:
- Para agregar o editar equipos, especificaciones o códigos de repuesto, modifica `src/data/deltaData.js` y coloca las imágenes correspondientes en `public/img/`.
- Los enlaces de cotización arman mensajes hacia WhatsApp (`https://wa.me/...`) o correo (`ventas@airlessdelta.com`) tomando los datos de este archivo.

### 2. Enrutamiento, URLs y SEO (`src/config/siteSeo.js` y `scripts/prerender-seo-pages.mjs`)
- La navegación funciona tanto por ruta (`window.location.pathname`) como por hash (`window.location.hash`) mediante `getRouteIdFromLocation` en `src/config/siteSeo.js`.
- Al ejecutar `npm run build`, Vite compila la app en `dist/` y luego `scripts/prerender-seo-pages.mjs` genera un `index.html` por cada ruta declarada en `siteRoutes` con su propio `<title>`, `description`, `canonical`, etiquetas Open Graph / Twitter y JSON-LD, además de `dist/sitemap.xml` y `dist/robots.txt`.
- Si cambia el dominio de producción, actualiza `siteOrigin` en `src/config/siteOrigin.js` y vuelve a ejecutar `npm run build`.

### 3. Activación de Módulos (`src/config/featureFlags.js`)
Controla qué funcionalidades están activas en producción:
- `carritoCotizacion`: habilita o deshabilita el botón y modal de lista de cotización.
- `calculadoraBoquillas` / `vistaTablaMaquinaria`: banderas para activar vistas adicionales.
- `modulosEnDesarrollo`: cualquier apartado incluido aquí (`accesorios`, `mantenimiento`, etc.) renderiza `ModuloEnConstruccion` en lugar de su vista definitiva y queda marcado como `noindex` en SEO. Para habilitar un apartado terminado, elimínalo de `modulosEnDesarrollo`.

### 4. Despliegue y Seguridad (`netlify.toml`)
- **Build command:** `npm run build` | **Publish directory:** `dist`.
- Incluye cabeceras de seguridad HTTP (`X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Strict-Transport-Security`, `Referrer-Policy`, `Permissions-Policy` y `Content-Security-Policy`).
- **Importante sobre CSP:** Si agregas scripts, fuentes o dominios externos nuevos (por ejemplo, un servicio de analítica o formulario), debes permitir su origen en la directiva `Content-Security-Policy` de `netlify.toml` o el navegador los bloqueará en producción.
- Caché inmutable (`max-age=31536000, immutable`) para `/assets/*` y revalidación inmediata (`max-age=0, must-revalidate`) para `/index.html`.
