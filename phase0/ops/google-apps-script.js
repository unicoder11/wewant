/**
 * WeWant — receptor de intenciones → Google Sheet
 *
 * Cómo instalar (5 minutos):
 * 1. Creá una Google Sheet nueva: https://sheets.new
 * 2. Renombrá la primera pestaña a "intencoes"
 * 3. En la fila 1 pegá estos encabezados (A1:J1):
 *    timestamp | nome | whatsapp | cnpj | estabelecimento | cidade | bairro | quantidade_litros | preco_limite | marcas | ref
 * 4. Extensiones → Apps Script
 * 5. Borrá el código default, pegá TODO este archivo, Guardar
 * 6. Implementar → Nueva implementación → Tipo: aplicación web
 *    - Descripción: wewant-intents
 *    - Ejecutar como: Yo
 *    - Quién tiene acceso: Cualquier persona
 * 7. Copiá la URL de la aplicación web
 * 8. Pegala en phase0/campaign.json → googleForm.appsScriptUrl
 *    (y dejá actionUrl vacío; la landing usará este webhook)
 */

var SHEET_NAME = 'intencoes';

function doPost(e) {
  try {
    var data = {};
    if (e.postData && e.postData.contents) {
      data = JSON.parse(e.postData.contents);
    } else if (e.parameter) {
      data = e.parameter;
    }

    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sheet = ss.getSheetByName(SHEET_NAME);
    if (!sheet) {
      sheet = ss.insertSheet(SHEET_NAME);
      sheet.appendRow([
        'timestamp',
        'nome',
        'whatsapp',
        'cnpj',
        'estabelecimento',
        'cidade',
        'bairro',
        'quantidade_litros',
        'preco_limite',
        'marcas',
        'ref',
      ]);
    }

    sheet.appendRow([
      new Date().toISOString(),
      data.name || '',
      data.whatsapp || '',
      data.cnpj || '',
      data.establishment || '',
      data.city || '',
      data.neighborhood || '',
      data.quantity || '',
      data.limitPrice || '',
      data.brands || '',
      data.ref || '',
    ]);

    return ContentService.createTextOutput(
      JSON.stringify({ ok: true })
    ).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(
      JSON.stringify({ ok: false, error: String(err) })
    ).setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet() {
  return ContentService.createTextOutput(
    'WeWant intent webhook OK'
  ).setMimeType(ContentService.MimeType.TEXT);
}
