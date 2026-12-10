import { buildAcceptanceReport } from '../electrical/electrical-model.v1.js';
const labels = { planned:'Geplant', open:'Offen', installed:'Installiert', measured:'Gemessen / unbewertet', passed:'Bestanden', failed:'Fehler', pass:'Bestanden', fail:'Fehler' };
function cell(value) {
  let text = String(value ?? '');
  // CSV quoting alone does not stop spreadsheet formula evaluation.
  if (/^[\s]*[=+\-@]/.test(text)) text = "'" + text;
  return '"' + text.replaceAll('"', '""') + '"';
}
const decimal = value => value == null ? '' : String(value).replace('.', ',');
export function buildCableCsv(project, cableIds) {
  const ids = new Set(cableIds);
  const cables = new Map((project.modules?.electrical?.cables || []).map(c => [c.id, c]));
  const cameras = project.modules?.camera?.cameras || [];
  const report = buildAcceptanceReport(project);
  const rows = [['Projekt','Kabel-ID','Bezeichnung','Quelle','Quell-Port','Ziel','Ziel-Port','Kameras','Status','Trassen','Geplante Trassenlänge (m)','Gemessene Länge (m)','Letzte Messung (ISO)','Messgerät','Messergebnis','Notiz']];
  for (const item of report.items.filter(item => ids.has(item.cableId))) {
    const cable = cables.get(item.cableId), m = item.latestMeasurement;
    rows.push([project.name,item.cableId,item.cableName,cable.source.name,cable.source.port,cable.target.name,cable.target.port,cameras.filter(c => c.cableId === item.cableId).map(c => c.name).join(' | '),labels[item.status] || item.status,item.trayIds.join(' | '),decimal(item.plannedLengthM),decimal(m?.measuredLengthM),m?.measuredAt,m?.device,m ? labels[m.result] || m.result : 'Keine Messung',m?.note]);
  }
  return '\uFEFF' + rows.map(row => row.map(cell).join(';')).join('\r\n') + '\r\n';
}
