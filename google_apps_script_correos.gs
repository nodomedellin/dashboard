/**
 * NODO Medellín · Recepción de correos de "Medellín en cifras"
 * Guarda cada suscripción como una fila en la hoja "Suscriptores" (se descarga como Excel).
 * Instalación: ver GUIA_VANESSA.md, sección 2.
 */
const HOJA = 'Suscriptores';
const ENCABEZADOS = ['Fecha', 'Correo', 'Intereses', 'Origen', 'Página', 'Consentimiento', 'Estado'];

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    let d;
    try { d = JSON.parse(e.postData.contents); } catch (err) { return salida({ ok: false, error: 'json' }); }
    const correo = String(d.email || '').trim().toLowerCase();
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/.test(correo) || d.consentimiento !== true) {
      return salida({ ok: false, error: 'datos' });
    }
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    let sh = ss.getSheetByName(HOJA);
    if (!sh) { sh = ss.insertSheet(HOJA); sh.appendRow(ENCABEZADOS); sh.setFrozenRows(1); }
    // Evita duplicados: si el correo ya existe, solo actualiza los intereses.
    const correos = sh.getRange(2, 2, Math.max(sh.getLastRow() - 1, 1), 1).getValues().flat();
    const fila = correos.indexOf(correo);
    const intereses = (d.intereses || []).join(', ');
    if (fila >= 0) {
      sh.getRange(fila + 2, 3).setValue(intereses);
    } else {
      sh.appendRow([new Date(), correo, intereses, d.origen || '', d.pagina || '', 'Sí', 'Activo']);
    }
    return salida({ ok: true });
  } finally {
    lock.releaseLock();
  }
}

function salida(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
