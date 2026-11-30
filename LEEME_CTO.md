# Guía para el CTO · "Medellín en cifras" (NODO Medellín)
**Versión 26-nov-2026.** Reemplaza cualquier versión anterior.

> **Por qué el sitio muestra "14 informes":** es una versión vieja. Hay que actualizar **dos cosas**: (1) `index.html` en el servidor (tú) y (2) los archivos de `datos/` en el repositorio de GitHub (Vanessa). Si solo se cambia uno, el número no se corrige.
> **Cifras esperadas en esta versión:** 19 retos · 28 informes analizados · 162 hallazgos · 19 territorios · Última actualización: 26 de noviembre de 2026. En la sección de informes aparecen 30 tarjetas: 28 informes, 1 modelo y 1 instrumento de medición (rotulados "no es un informe").


## 1. En una frase
Es una página estática (HTML). Las cifras, retos y noticias NO están dentro de la página: se leen de archivos JSON ubicados en otro sitio que actualiza Vanessa. Tu trabajo es publicar la página una sola vez. No tienes que tocarla cuando cambien los datos.

## 2. Reparto de responsabilidades
| Quién | Qué hace |
|---|---|
| **CTO (tú)** | Publicar `index.html` y la carpeta `marca/` en nodomedellin.com. Ajustar la política de seguridad si el sitio la tiene. Probar. |
| **Vanessa** | Actualizar los datos (JSON), recibir los correos en su hoja de cálculo y activar las alertas. No necesita acceso al servidor. |
| **Datos** | Viven en un repositorio público de GitHub que administra Vanessa. |
| **Correos** | Llegan a una hoja de Google (descargable como Excel) mediante un Google Apps Script que administra Vanessa. |

## 3. Lo que tienes que hacer (30 minutos)
1. Crea la carpeta `https://www.nodomedellin.com/medellin-en-cifras/` y sube dentro `index.html` y la carpeta `marca/`. **No subas la carpeta `datos/`** (viene en el zip solo como copia inicial para el repositorio de Vanessa; la página lee los datos de GitHub).
2. Vanessa te enviará dos URLs: la de los datos y la de los correos. Ya vienen puestas en `index.html` cuando ella te lo entregue. Si no, edita este bloque (al inicio del `<script>`):
```js
const NODO_CONFIG={endpoint:"URL_DE_LOS_CORREOS",nodoUrl:"https://www.nodomedellin.com",dataBase:"URL_DE_LOS_DATOS/",privacyUrl:"URL_POLITICA_DE_DATOS"};
```
   - `dataBase` debe terminar en `/`.
3. Enlaza la página desde la pestaña "Medellín en cifras". Prefiere el enlace directo o una página propia. El iframe sirve, pero pierde posicionamiento en buscadores.
4. Si el sitio tiene Content-Security-Policy, permite:
   - `connect-src`: `https://raw.githubusercontent.com` y `https://script.google.com` y `https://script.googleusercontent.com`
   - `font-src`: `data:` y `https://fonts.gstatic.com`
   - `style-src`: `https://fonts.googleapis.com`
5. Haz la lista de verificación (sección 5).

## 4. Cosas que debes saber
- La página lee los datos con `fetch` cada vez que alguien entra. Cuando Vanessa suba archivos nuevos, se actualiza sola en pocos minutos (la caché de GitHub es de unos 5 minutos).
- Los correos se envían por POST (JSON como texto) a la URL del Apps Script. Si prefieres recibirlos en tu propio backend, cambia solo `endpoint` y recibe este JSON: `{"email","intereses":[],"origen","fecha","pagina","consentimiento":true}`. Debe responder 200 y permitir CORS.
- El formulario ya trae casilla de autorización de datos y un campo trampa anti-spam.
- El "candado" por correo es de experiencia, no de seguridad: los datos son públicos en GitHub. Esto es una decisión tomada con Vanessa.
- Descarga de CSV y ventana de correo funcionan sin sesión de ningún servicio externo.

## 5. Lista de verificación
1. Abre `https://www.nodomedellin.com/medellin-en-cifras/` en ventana de incógnito: debe verse el encabezado con ondas, 19 retos y "28 informes analizados".
2. En consola del navegador no debe haber errores rojos. Si falla la carga de datos, revisa `dataBase` y la política de seguridad.
3. Abre un reto y toca "Desbloquear": debe abrirse una ventana sin saltar al final.
4. Deja un correo de prueba: debe aparecer una fila en la hoja de Vanessa y desbloquearse el contenido.
5. Descarga un CSV.
6. Celular: sin desplazamiento horizontal.

## 6. Qué cambia en el futuro
- **Datos nuevos:** nada que hacer. Los sube Vanessa.
- **Cambios de diseño o secciones:** Vanessa te enviará un `index.html` nuevo. Reemplaza el archivo en la misma carpeta.
