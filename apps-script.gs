const HOJA = 'Solicitudes';
const TOKEN = 'CAMBIA_ESTE_CODIGO_SECRETO';

function doPost(e) {
  try {
    const fila = JSON.parse(e.postData.contents);
    const hoja = getHoja();
    hoja.appendRow([
      fila.id || '',
      fila.creado || new Date().toISOString(),
      fila.nombre || '',
      fila.negocio || '',
      fila.tipo || '',
      fila.ciudad || '',
      fila.email || '',
      fila.telefono || '',
      fila.modalidad || '',
      fila.fecha || '',
      fila.mensaje || ''
    ]);
    return json({ ok: true });
  } catch (error) {
    return json({ ok: false, error: error.message });
  }
}

function doGet(e) {
  const token = e.parameter.token || '';
  if (token !== TOKEN) return json({ error: 'Código secreto incorrecto' });
  const hoja = getHoja();
  const filas = hoja.getDataRange().getDisplayValues();
  if (filas.length < 2) return json({ solicitudes: [] });
  const solicitudes = filas.slice(1).filter(row => row[0]).map(row => ({
    id: row[0],
    creado: row[1],
    nombre: row[2],
    negocio: row[3],
    tipo: row[4],
    ciudad: row[5],
    email: row[6],
    telefono: row[7],
    modalidad: row[8],
    fecha: row[9],
    mensaje: row[10]
  }));
  return json({ solicitudes });
}

function getHoja() {
  const libro = SpreadsheetApp.getActiveSpreadsheet();
  let hoja = libro.getSheetByName(HOJA);
  if (!hoja) {
    hoja = libro.insertSheet(HOJA);
    hoja.appendRow(['id', 'creado', 'nombre', 'negocio', 'tipo', 'ciudad', 'email', 'telefono', 'modalidad', 'fecha', 'mensaje']);
  }
  return hoja;
}

function json(valor) {
  return ContentService.createTextOutput(JSON.stringify(valor))
    .setMimeType(ContentService.MimeType.JSON);
}
