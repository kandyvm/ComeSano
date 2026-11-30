/**
 * ComeSano v3.2 · Receptor de la encuesta SUS en Google Sheets
 *
 * 1. Crea una hoja de cálculo nueva en Google Sheets.
 * 2. Menú Extensiones → Apps Script. Borra lo que haya y pega este archivo.
 * 3. Guarda (ícono de disco) y luego Implementar → Nueva implementación.
 *    Tipo: Aplicación web · Ejecutar como: Yo · Quién tiene acceso: Cualquier usuario.
 * 4. Autoriza los permisos y copia la URL que termina en /exec.
 * 5. Pega esa URL en js/config.js → SHEETS_URL.
 */
const HOJA = 'Respuestas SUS';
const ENCABEZADOS = ['Fecha', 'Grupo evaluado', 'Participante',
  'P1', 'P2', 'P3', 'P4', 'P5', 'P6', 'P7', 'P8', 'P9', 'P10',
  'Puntaje SUS', 'Interpretación', 'Comentario', 'Dispositivo', 'ID'];

const DIMS = ['H', 'E', 'A', 'R', 'T'];
const ESCALA_HEART = { usuario: 'HEART Usuario', nutricionista: 'HEART Nutricionista' };

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const d = JSON.parse(e.postData.contents);
    if (ESCALA_HEART[d.tipo]) return guardarHeart(d);
    const r = d.respuestas || [];
    if (r.length !== 10 || r.some(v => [1, 2, 3, 4, 5].indexOf(Number(v)) === -1)) {
      return salida({ ok: false, error: 'Respuestas inválidas' });
    }
    // El puntaje se recalcula aquí para que no dependa del navegador
    let suma = 0;
    r.forEach((v, i) => { suma += (i % 2 === 0) ? Number(v) - 1 : 5 - Number(v); });
    const sus = suma * 2.5;
    const hoja = obtenerHoja();
    hoja.appendRow([new Date(d.fecha || Date.now()), d.grupo || '', d.participante || ''].concat(r.map(Number))
      .concat([sus, interpretar(sus), d.comentario || '', d.dispositivo || '', d.id || '']));
    return salida({ ok: true, sus: sus });
  } catch (err) {
    return salida({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}

function doGet() {
  return salida({ ok: true, mensaje: 'Receptor de la encuesta ComeSano activo.' });
}

function obtenerHoja() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let h = ss.getSheetByName(HOJA);
  if (!h) {
    h = ss.insertSheet(HOJA);
    h.appendRow(ENCABEZADOS);
    h.getRange(1, 1, 1, ENCABEZADOS.length).setFontWeight('bold').setBackground('#E6F3EA');
    h.setFrozenRows(1);
  }
  return h;
}

function interpretar(s) {
  return s >= 85 ? 'Excelente' : s >= 71 ? 'Bueno' : s >= 51 ? 'Aceptable' : 'Deficiente';
}

function salida(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

/* Encuestas HEART (15 preguntas, 3 por dimensión H, E, A, R, T) */
function guardarHeart(d) {
  const r = (d.respuestas || []).map(Number);
  if (r.length !== 15 || r.some(v => [1, 2, 3, 4, 5].indexOf(v) === -1)) return salida({ ok: false, error: 'Respuestas inválidas' });
  const prom = arr => Math.round(arr.reduce((a, b) => a + b, 0) / arr.length * 100) / 100;
  const dims = DIMS.map((_, i) => prom(r.slice(i * 3, i * 3 + 3)));
  const ss = SpreadsheetApp.getActiveSpreadsheet(), nombre = ESCALA_HEART[d.tipo];
  let h = ss.getSheetByName(nombre);
  if (!h) {
    const enc = ['Fecha', 'Grupo evaluado', 'Participante'].concat(r.map((_, i) => 'P' + (i + 1) + ' (' + DIMS[Math.floor(i / 3)] + ')'))
      .concat(DIMS.map(x => 'Prom. ' + x)).concat(['Promedio general', 'Comentario', 'Dispositivo', 'ID']);
    h = ss.insertSheet(nombre); h.appendRow(enc);
    h.getRange(1, 1, 1, enc.length).setFontWeight('bold').setBackground('#E6F3EA'); h.setFrozenRows(1);
  }
  h.appendRow([new Date(d.fecha || Date.now()), d.grupo || '', d.participante || ''].concat(r).concat(dims)
    .concat([prom(r), d.comentario || '', d.dispositivo || '', d.id || '']));
  return salida({ ok: true });
}
