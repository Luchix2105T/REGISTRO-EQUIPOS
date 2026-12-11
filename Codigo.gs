const SHEET_NAME = "Inventario";

function doGet(e) {
  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    let sheet = ss.getSheetByName(SHEET_NAME);
    if (!sheet) {
      sheet = ss.insertSheet(SHEET_NAME);
      sheet.appendRow(["ID", "EQUIPO", "COD PATRIMONIAL", "MARCA", "MODELO", "SERIE", "FACULTAD", "AREA", "REGISTRADOR"]);
    }

    const data = sheet.getDataRange().getValues();
    const registros = [];

    for (let i = 1; i < data.length; i++) {
      const row = data[i];
      if (!row[0] && !row[1] && !row[5]) continue;

      registros.push({
        id: Number(row[0]) || (407 + i),
        equipo: String(row[1] || "").trim(),
        codPatrimonial: String(row[2] || "S/N").trim(),
        marca: String(row[3] || "").trim(),
        modelo: String(row[4] || "").trim(),
        serie: String(row[5] || "S/N").trim(),
        facultad: String(row[6] || "").trim(),
        area: String(row[7] || "").trim(),
        registrador: String(row[8] || "EQUIPO").trim()
      });
    }

    return ContentService
      .createTextOutput(JSON.stringify({ status: "ok", registros: registros }))
      .setMimeType(ContentService.MimeType.JSON);

  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ status: "error", message: err.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000);

    const ss = SpreadsheetApp.getActiveSpreadsheet();
    let sheet = ss.getSheetByName(SHEET_NAME);
    if (!sheet) {
      sheet = ss.insertSheet(SHEET_NAME);
      sheet.appendRow(["ID", "EQUIPO", "COD PATRIMONIAL", "MARCA", "MODELO", "SERIE", "FACULTAD", "AREA", "REGISTRADOR"]);
    }

    const payload = JSON.parse(e.postData.contents);
    const serieNueva = String(payload.serie || "S/N").trim().toUpperCase();
    const skipSeries = ["", "S/N", "SIN SERIE", "NO SE VISUALIZA", "EN MANTENIMIENTO"];

    const data = sheet.getDataRange().getValues();
    let maxId = 407;

    for (let i = 1; i < data.length; i++) {
      const rowId = Number(data[i][0]);
      if (!isNaN(rowId) && rowId > maxId) {
        maxId = rowId;
      }

      const rowSerie = String(data[i][5] || "").trim().toUpperCase();
      if (!skipSeries.includes(serieNueva) && rowSerie === serieNueva) {
        return ContentService
          .createTextOutput(JSON.stringify({ status: "ok", result: "duplicate_serie" }))
          .setMimeType(ContentService.MimeType.JSON);
      }
    }

    const idFinal = Math.max(Number(payload.id) || 408, maxId + 1);

    sheet.appendRow([
      idFinal,
      String(payload.equipo || "").trim().toUpperCase(),
      String(payload.codPatrimonial || "S/N").trim().toUpperCase(),
      String(payload.marca || "").trim().toUpperCase(),
      String(payload.modelo || "").trim().toUpperCase(),
      serieNueva,
      String(payload.facultad || "").trim().toUpperCase(),
      String(payload.area || "").trim().toUpperCase(),
      String(payload.registrador || "EQUIPO").trim().toUpperCase()
    ]);

    return ContentService
      .createTextOutput(JSON.stringify({ status: "ok", result: "saved", id: idFinal }))
      .setMimeType(ContentService.MimeType.JSON);

  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ status: "error", message: err.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}
