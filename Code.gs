// Apps Script: guarda el podio en una hoja de Google Sheets. Sin servidor ni base de datos.
// Pega este archivo en script.google.com, vinculado a una hoja (Extensiones → Apps Script).
const HOJA = 'Podio';

function hoja_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(HOJA);
  if (!sh) { sh = ss.insertSheet(HOJA); sh.appendRow(['id', 'nombre', 'puntos', 'fecha']); }
  return sh;
}

// GET: devuelve los 20 mejores puntajes como JSON
function doGet() {
  const filas = hoja_().getDataRange().getValues().slice(1)
    .map(r => ({ id: r[0], n: String(r[1]), s: Number(r[2]) }))
    .sort((a, b) => b.s - a.s).slice(0, 20);
  return ContentService.createTextOutput(JSON.stringify(filas)).setMimeType(ContentService.MimeType.JSON);
}

// POST: guarda o actualiza un puntaje {n, s, id}
function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const d = JSON.parse(e.postData.contents);
    const n = String(d.n || '').trim().slice(0, 18);
    const s = Math.round(Number(d.s));
    const id = Number(d.id);
    if (!n || !(s >= 0 && s <= 400) || !id) return ContentService.createTextOutput('{"ok":false}');
    const sh = hoja_(), ids = sh.getRange(1, 1, sh.getLastRow(), 1).getValues().flat();
    const i = ids.indexOf(id);
    const fila = [id, n, s, new Date()];
    if (i > 0) sh.getRange(i + 1, 1, 1, 4).setValues([fila]); else sh.appendRow(fila);
    return ContentService.createTextOutput('{"ok":true}');
  } finally { lock.releaseLock(); }
}
