# Guía para el CTO · "Medellín en cifras" (NODO Medellín)
**Versión 18-dic-2026.** Reemplaza cualquier guía anterior (incluida la del 1-dic, que describía datos en GitHub raw + Apps Script).

## 1. Qué es
Sitio estático (HTML + JSON). Sin build, sin dependencias externas de scripts. `index.html` lee las cifras de `datos/*.json` con `fetch` (ruta relativa: `NODO_CONFIG.dataBase = "datos/"`). Para actualizar datos basta reemplazar los JSON.

## 2. Contenido del paquete
- `index.html`, `politica.html`
- `datos/` (9 JSON + `fuentes_externas.json`) — **sí se sube**: la página los lee de la misma carpeta
- `marca/` (logos, key visual) · `.nojekyll` · este archivo

Cifras esperadas al abrir: 19 retos · 38 fichas en el catálogo (la página muestra "36 informes" analizados, el resto son modelo/instrumento) · 219 hallazgos · 446 indicadores · 19 territorios · Última actualización: 18 de diciembre de 2026.

## 3. Publicar
**GitHub Pages:** subir todo a la raíz del repo → Settings → Pages → `main` / root. Con dominio propio, agregar `CNAME`.
**nodomedellin.com:** subir la carpeta completa a `/medellin-en-cifras/` y enlazarla desde la pestaña "Medellín en cifras" (enlace directo o página propia; el iframe pierde SEO).
Si el sitio tiene CSP: la página no carga scripts externos; solo necesita `connect-src 'self'` (más el endpoint de correos si se configura) y `font-src data:`.

## 4. Ajustes a tener en cuenta (en orden de prioridad)
1. **Agente de IA: no funciona fuera de Claude.** Usa funciones del entorno de artefactos (`claude.use("sample"|"db"|"user")`). En GitHub/hosting propio esas funciones no existen. Decisión: (a) ocultar el agente en esa versión, o (b) montar un backend propio que llame a la API de Claude (la clave nunca va en el HTML). Su comportamiento sin runtime **no se ha probado**: verificarlo antes de publicar.
2. **Captura de correos:** `NODO_CONFIG.endpoint` está vacío. Definir un destino (Apps Script/Google Sheet o backend propio). Contrato: POST con JSON como texto `{email, intereses[], origen, fecha, pagina, consentimiento:true}`; responder 200 con CORS. Mientras esté vacío, no se guarda ningún correo.
3. **Política de datos (`politica.html`):** borrador con campos resaltados por completar y sin revisión jurídica. No recoger correos hasta cerrarla (Ley 1581 de 2012). Casilla de consentimiento hoy es una sola (conviene separar uso de datos y comunicaciones).
4. **Analítica:** no hay. Agregar Google Analytics/Plausible directamente en el sitio (en el artefacto de Claude no puede correr).
5. **SEO:** al ser estático, el contenido rastreable está en el HTML; agregar `sitemap.xml`, `robots.txt`, `<link rel="canonical">` y Open Graph con la URL definitiva.
6. **Descargas CSV y alertas:** funcionan sin servicios externos; las alertas por correo dependen de decidir el punto 2.
7. **Cambios de datos:** reemplazar solo los JSON de `datos/`; "Última actualización" se calcula del campo `meta.actualizado`. Pendiente por Vanessa: aprobar/fusionar los lotes de noticias del 7 y 14-dic (hoy `noticias.json` sigue en 11 noticias, actualizado 9-dic).

## 5. Lista de verificación
1. Abrir en incógnito: encabezado con ondas, 19 retos, "14 de diciembre de 2026".
2. Consola sin errores rojos (prueba local sin runtime de Claude: sin errores al cargar).
3. Abrir un reto → "Ver fuente" lleva al informe.
4. Buscador: "uso diario IA trabajar" devuelve la cifra OCDE (6 %).
5. Descargar un CSV.
6. Celular: sin desplazamiento horizontal (verificado en local a 1280 px; confirmar en el servidor).
7. Probar agente y correo según la decisión de los puntos 1 y 2.


## Cambios desde la versión del 16-dic
- 17-dic: clústeres WIPO (GII 2026), City 100 Index (Capital57), inversión en ACTI de Ruta N y Forbes (en conflicto) y 2 noticias.
- 18-dic: IBEI 2026 (StartupBlink): 7 indicadores, 5 hallazgos, ficha de lectura y 2 retos actualizados.
- Solo cambian los JSON de /datos; index.html es el mismo del commit f27ae4e.
- Pendiente: WIPO y Capital57 aún no tienen ficha en informes_lectura.json, por eso no suman al contador de informes de la página.
