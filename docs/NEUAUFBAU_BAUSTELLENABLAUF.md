# Baustellenablauf – Umsetzung und Prüfung

Stand: 02.12.2026. Autorisierung: Nutzer hat den zusammenhängenden Ablauf Plan öffnen → Kamera → Trasse → Kabel → Status/Messung → Speichern → lesbarer Bericht als nächsten Produktumfang bestätigt.

Basis: dev/planner-neuaufbau, 469a9ff25e255b4d2c6daf5bd2dec295ccad404c.
Entwicklungsbranch: feature/planner-baustellenablauf. Keine Main-Integration oder Pages-Veröffentlichung.

## Umfang

Eine sichtbare Ablaufleiste aktiviert die direkte Bearbeitung. Auswahl zeigt Kamera-/Trassenparameter unmittelbar. Die bestehende Fachgruppenbedienung bleibt bis zur Aktivierung verfügbar. Trassenabschluss und Abbrechen bleiben im Ablauf sichtbar. Kameras können ihr verknüpftes Kabel öffnen oder ein neues Kabel anlegen und automatisch zuordnen. Status, Trassenzuordnung und Messhistorie sind gemeinsam am Kabel zugänglich. Deutsche Statusbezeichnungen im Ablauf; gespeicherte Werte bleiben kompatibel.

HTML-Bericht mit druckbarem Layout, Projektidentität, Kameras, Trassen, Kabeln, vollständiger Messhistorie und offenen Punkten. Geplante und gemessene Längen bleiben getrennt. Datei herunterladen und im Browser öffnen; PDF über dessen Druckfunktion. Kein nativer PDF-Generator, keine unterschriebene Abnahme. Export verwendet ausdrücklich den aktuellen Bearbeitungsstand; er behauptet keine erfolgreiche Speicherung.

## Verifikation

- Syntax aller 249 JS-Dateien und Importgraph (188 relative Imports): bestanden.
- Direkter Chromium-Browserlauf des vollständigen neuen Ablaufs bei 1280 × 850 und 390 × 844: bestanden, inklusive automatischer Kamera-/Kabelzuordnung, Trasse, Messung, Berichtdownload, HTML-Escaping sowie Speichern → Reload → Projekt erneut öffnen.
- Screenshots beider Layouts geprüft. Mobile Eigenschaften stehen vor dem Objektbaum.
- Playwright-CLI blieb lokal bereits bei Testauflistung ohne Ausgabe hängen. Die direkte Chromium-Ausführung nutzt dieselben Testschritte und Assertions; dies ersetzt keine vollständige Regression. Ein separater GitHub-Workflow führt alle planner-v2-Tests aus.

## Grenzen

Noch keine reale Safari-/iPhone-Abnahme für diesen neuen Umfang. Planimport weiterhin PNG/JPEG. Kein Messgeräteimport, keine Cloud-Synchronisation, keine neue Fachdomäne. Keine Behauptung vollständiger Baustelleneinsatzfähigkeit. Abschluss nach Prüfung der Remote-Regression; veröffentlichte Testseite bleibt bis zur separaten Bereitstellung unverändert.
