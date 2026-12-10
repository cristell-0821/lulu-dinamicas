// Pegar en Google Apps Script (Extensiones > Apps Script) de la hoja de cálculo.
// Hoja: pestaña "Numeros" con encabezados en la fila 1: Fecha | Celular
const SHEET_NAME = 'Numeros'

function guardar(phoneRaw) {
  const phone = String(phoneRaw || '').replace(/\D/g, '')
  if (phone.length < 9 || phone.length > 11) return 'invalid'

  const lock = LockService.getScriptLock()
  lock.waitLock(10000)
  try {
    // Si el script NO está dentro de la hoja, pon aquí el ID de la hoja y usa openById:
    // const ss = SpreadsheetApp.openById('ID_DE_LA_HOJA')
    const ss = SpreadsheetApp.getActiveSpreadsheet()
    ss.getSheetByName(SHEET_NAME).appendRow([new Date(), "'" + phone])
    return 'ok'
  } finally {
    lock.releaseLock()
  }
}

// La web envía por GET (los POST desde el navegador se quedan colgados por la redirección de Google)
function doGet(e) {
  return ContentService.createTextOutput(guardar(e && e.parameter && e.parameter.phone))
}

function doPost(e) {
  const body = e.postData && e.postData.contents ? JSON.parse(e.postData.contents) : {}
  return ContentService.createTextOutput(guardar(body.phone))
}
