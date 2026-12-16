# Medellín en cifras · NODO Medellín

Dashboard vivo de ciencia, tecnología, innovación y emprendimiento (CTI+E) de Medellín y Antioquia.
Sitio estático: no requiere build. Todas las cifras se leen de `/datos/*.json` por `fetch`.

## Estructura
- `index.html` — dashboard (HTML autocontenido)
- `politica.html` — política de tratamiento de datos (revisar antes de publicar)
- `datos/` — capa de datos (indicadores, hallazgos, retos, informes, noticias, hitos, territorios, fuentes)
- `marca/` — logos y key visual de NODO Medellín
- `.nojekyll` — para GitHub Pages

## Publicar en GitHub Pages
1. Sube el contenido de esta carpeta a la raíz de un repositorio.
2. Settings → Pages → Deploy from a branch → `main` / root.
3. Si usas dominio propio, agrega el archivo `CNAME` con el dominio.

## Actualizar
Reemplaza solo los JSON de `datos/` (nunca hardcodear cifras en el HTML). "Última actualización" se calcula con `meta.actualizado` de retos/noticias/hitos.

## Estado de esta versión (16-dic-2026)
- Incluye informe OCDE "AI adoption is widespread but still shallow" (14-dic-2026): 37 informes, 422 indicadores.
- Incluye agente de IA y captura de correos.

## Pendientes antes de publicar
- Agente de IA y captura de correos: dependen del runtime de artefactos de Claude (`sample`, `db`); en un hosting externo (GitHub Pages) no funcionarán sin backend propio. Verificar.
- `NODO_CONFIG.endpoint` vacío: sin destino de correos. Completar con Apps Script u otro.
- Revisar `politica.html` (legal) antes de recoger datos.
- Lotes semanales 7 y 14-dic en `noticias.json`: siguen sin aprobar/fusionar.
