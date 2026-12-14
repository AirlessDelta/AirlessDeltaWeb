# Airless DELTA — Industrial Spray Machines (El Salvador)

Sitio web corporativo y catálogo técnico para **DELTA Industrial Spray Machines**, distribuido oficialmente en El Salvador por **GRUPO PARTES**.

Desarrollado en **React** con **Vite** y **Tailwind CSS**, con datos reales extraídos del `CATALOGO DELTA AIRLESS.pdf` y `FICHA TECNICA NUEVA LINEA DELTA 2027.pdf`.

---

## 📑 8 Apartados Implementados

1. **Inicio**:
   - Portada de alta potencia con la Nueva Línea 2027 y los 4 pilares (*Tiempo · Producto · Costo · Potencia*).
   - Acceso rápido a los apartados.
   - Comparativa visual técnica **Airless vs. Compresor Tradicional** (Principio de Pascal, ahorro de hasta 30% en pintura, 5 a 12 m²/min).
   - Beneficio exclusivo: 1er mantenimiento preventivo gratuito al mes de compra.

2. **Maquinaria (Catálogo 2027 Completo)**:
   - Filtros por categoría y buscador en tiempo real.
   - **Línea Eléctrica Brushless**: DELTA Ultra Max II 395 XR, 495 XR, 1095 XP, Mark V, Mark X.
   - **Línea Gasolina (Motor Honda 6.5 HP)**: DELTA GMAX II 7900.
   - **Pintura Tráfico & Señalización Vial**: DELTA H20-1 y DELTA H20-4.
   - **Rociadoras de Mortero & Decoblock**: DELTA DT-311, DT-511, DT-711.
   - **Bombas de Concreto**: DELTA DT-5500 y DT-7500.
   - **Ficha Técnica Detallada (Modal)** con especificaciones completas de motor, potencia, caudal, presión, boquilla, producción, ciclo de trabajo y cotizador directo.

3. **Accesorios**:
   - Pistolas Contractor 4-dedos, Silver Plus 2-dedos y Mastic Gun.
   - Boquillas reversibles RAC X, FFLP (acabado fino baja presión) y Heavy Duty.
   - Mangueras blindadas 1/4", 3/8", 1/2" y látigos flexibles de 3/16".
   - Lanzas y extensiones de 50 cm, 100 cm y 150 cm con válvula CleanShot.
   - Filtros en 3 etapas (succión, colector y mango de pistola).
   - Lubricante de garganta TSL y líquido de protección Pump Armor.

4. **Repuestos Originales**:
   - Despieces completos para series 395-495 XR y 1095 XP / Mark V / Mark X.
   - Tabla con códigos de parte (D-395-01 a D-1095-06), funciones y disponibilidad en bodega local.
   - Buscador de repuesto por código o nombre de pieza.
   - Solicitud de repuesto urgente vía WhatsApp.

5. **Industrias y Aplicaciones**:
   - Los 6 campos beneficiados del catálogo:
     1. Fábricas de vigas y derivados de metal.
     2. Remodelación de interiores y Drywall (tabla roca).
     3. Fábricas de muebles de madera y ebanistería.
     4. Mantenimiento para parques industriales.
     5. Impermeabilización de techos y pisos epóxicos.
     6. Señalización peatonal, vial y parqueos.
   - Recomendación de equipo específico para cada rubro.

6. **Mantenimiento**:
   - Cronograma de 4 fases (Diario, Semanal, Mensual, Anual).
   - Ventajas del motor Brushless sin escobillas y tarjeta electrónica modular de sustitución rápida.
   - 3 Reglas de oro en obra para alargar la vida útil de empaquetaduras y pistones.
   - Solicitud de turno de taller técnico.

7. **Grupo Partes (Nosotros)**:
   - Trayectoria desde 2010 como importadores directos en El Salvador.
   - Los 4 pilares: Operación Local, Bodegas Propias, Personal Capacitado e Inventarios Garantizados.
   - Matriz y Bodega Central en Pasatiempo Norte, Local C-4, Lourdes Colón, La Libertad.

8. **Cotización & Contacto**:
   - Formulario de cotización con selector dinámico de los 13 modelos de maquinaria.
   - Validación nativa y feedback accesible `aria-live="polite"`.
   - Opciones para preparar una solicitud en WhatsApp de prueba (+503 7175 0153) o en correo (ventas@airlessdelta.com); la persona debe confirmar el envío en su aplicación.
   - Fijo central: +503 2319-4425 | Email: ventas@airlessdelta.com.

---

## 🛠️ Comandos de Ejecución

El build genera páginas HTML con metadatos propios para las rutas indexables, además de `sitemap.xml` y `robots.txt`. Las rutas de secciones en desarrollo se marcan `noindex` y no se incluyen en el sitemap. El archivo `public/_redirects` configura el fallback de navegación para Netlify. Cuando el sitio tenga dominio propio, actualiza `siteOrigin` en `src/config/siteOrigin.js` y vuelve a compilar.

```bash
# Iniciar servidor de desarrollo en http://localhost:5173
npm run dev

# Compilar para producción (validado con 0 errores)
npm run build

# Previsualizar el build de producción
npm run preview
```
