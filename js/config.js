/* ===== Configuración de ComeSano v3.13.3 (edítala antes de publicar) =====

   SHEETS_URL: URL de la aplicación web de Google Apps Script que guarda las
   respuestas de la encuesta en una hoja de cálculo (ver README.md, paso 2).
   Si la dejas vacía, cada respuesta se guarda solo en el dispositivo donde
   se respondió y se puede exportar desde el panel del facilitador.

   PANEL_PIN: clave para entrar al panel del facilitador (#/panel).

   GRUPO: nombre del grupo evaluado que aparece prellenado en la encuesta. */

window.COMESANO_CONFIG = {
  SHEETS_URL: '',
  PANEL_PIN: 'ComeSano-G6',
  GRUPO: 'ComeSano',
  PRECIOS_FECHA: 'SISAP-MIDAGRI, 2 dic 2026',
  SISAP_URL: 'http://sistemas.midagri.gob.pe/sisap/portal/',
  SIEA_URL: 'https://siea.midagri.gob.pe/portal/precios',
};
