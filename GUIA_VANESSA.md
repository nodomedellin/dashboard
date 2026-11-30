# Guía de operación · Medellín en cifras (para Vanessa)

## Idea central
Tres piezas separadas. Cada una la maneja una persona y no dependen entre sí:

| Pieza | Dónde vive | Quién la maneja |
|---|---|---|
| **La página** (diseño) | nodomedellin.com/medellin-en-cifras/ | CTO, una sola vez |
| **Los datos** (informes, retos, noticias) | Repositorio de GitHub | Tú |
| **Los correos** | Hoja de Google (se baja como Excel) | Tú |

La página lee los datos desde GitHub cada vez que alguien entra. Por eso, cuando actualices los JSON, la página cambia sola y el CTO no interviene.

## 1. Tu carpeta de trabajo en el computador (única fuente de verdad)
`NODO Medellín\`
- `informes\` → tus informes en Markdown (como ya lo tienes)
- `datos\` → **los JSON publicados** (lo que se sube a GitHub). Regla: lo que está aquí es lo que ve el público.
- `marca\` → manual y logos
- `despliegue\` → `index.html` y el `.zip` del CTO (cada versión con fecha en el nombre)

Todo lo que yo te entregue (JSON o HTML) va a su carpeta. Si me lo pides, lo dejo directamente en `datos\` de tu computador.

## 2. Pasos en orden (hoy)

### Paso A · Crear la hoja de correos (15 min)
1. En Google Drive crea una hoja nueva: "NODO · Suscriptores Medellín en cifras".
2. Menú Extensiones → Apps Script. Borra lo que haya y pega el contenido de `google_apps_script_correos.gs`. Guarda.
3. Botón Implementar → Nueva implementación → Tipo: Aplicación web.
   - Ejecutar como: **Yo**.
   - Quién tiene acceso: **Cualquier persona**.
4. Autoriza los permisos que pida Google y copia la **URL de la aplicación web** (termina en `/exec`). Esa URL es el `endpoint`. Guárdala.
5. Prueba: abre la URL en el navegador; debe responder un error de datos (es normal, falta enviar el POST).
- Los correos aparecen en la pestaña "Suscriptores". Para tener Excel: Archivo → Descargar → .xlsx.

### Paso B · Crear el repositorio de datos (15 min)
1. Crea una cuenta de GitHub a nombre de NODO Medellín (no personal).
2. Crea un repositorio **público** llamado `nodo-medellin-datos`.
3. Súbele la carpeta `datos` con los 9 JSON (botón Add file → Upload files, arrastra y confirma con "Commit").
4. La URL base de tus datos será:
`https://raw.githubusercontent.com/TU-USUARIO/nodo-medellin-datos/main/datos/`
Verifica abriendo `.../datos/retos.json` en el navegador: debe mostrar el contenido.

### Paso C · Dame las dos URLs
Envíamelas por el chat (la del Apps Script y la base de datos). Yo te entrego `index.html` ya configurado y el zip final. También necesito el enlace de tu **política de tratamiento de datos** (si no existe, hay que redactarla: es obligatoria por la Ley 1581 al captar correos).

### Paso D · Entrégale al CTO
Solo esto (el zip que yo te dé):
- `index.html` y la carpeta `marca\`
- `LEEME_CTO.md`
Dile: "Publícalo en nodomedellin.com/medellin-en-cifras/ y sigue la guía. Lo demás lo administro yo."

### Paso E · Activar alertas (después de que la página esté arriba)
- Los correos llegan a la hoja. Para enviar alertas y el reporte semanal usa una herramienta de correo (Brevo o Mailchimp, con plan gratuito para empezar). Importa la hoja o conéctala con Zapier/Make. No envíes desde Gmail personal: tiene límite diario y no gestiona la baja.
- Cada correo debe incluir enlace para darse de baja.

## 3. Rutina de actualización (de aquí en adelante)
| Cuándo | Qué haces |
|---|---|
| **Lunes (lote semanal)** | Yo preparo `noticias.json` y `hitos.json` con estado "pendiente". Tú apruebas. Los subes a GitHub (Add file → Upload files). |
| **Informe nuevo** | Lo pones en `informes\`. Yo lo leo y actualizo 5 JSON (informes, hallazgos, retos, indicadores, resúmenes). Tú revisas y subes. |
| **Alerta de alta relevancia** | Igual que el lote, el mismo día. |
La página se actualiza sola en unos 5 minutos. Cada subida deja historial en GitHub: si algo sale mal, se puede volver a la versión anterior.

## 4. Lo que NO cambia
- El diseño y las interacciones quedan como están. Solo cambia de dónde lee los datos y a dónde manda los correos.
- La versión de prueba en Claude sigue funcionando igual.

## 5. Riesgos y decisiones tuyas
1. Los datos en GitHub son públicos. Es coherente con lo que ya se ve en la página, pero no subas nada que no quieras que se vea.
2. Cualquiera podría enviar correos falsos al Apps Script. Está protegido con validación y un campo anti-spam, pero revisa la hoja de vez en cuando.
3. Sin política de datos publicada no deberías abrir la captación de correos.
