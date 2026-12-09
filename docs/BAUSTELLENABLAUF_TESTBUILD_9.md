# Baustellenablauf Testbuild 9

09.12.2026. Fortsetzung der Bedienbarkeit für größere Kabelbestände.

Quelle 80fa23dbe391bb8c6a993eb61c4e327650e3bb76, feature/planner-baustellenablauf.
Vollständige Planner-V2-Suite (34 Browserfälle), Syntax und Importgraph bestanden: https://github.com/DrHoschi/virtual-baustellenplaner/actions/runs/48347273596.

Im geführten Baustellenablauf: Suche in Kabel-ID, Bezeichnung, Quell-/Zielgerät, Ports und Kameranamen; kombinierbarer Statusfilter einschließlich ohne Messung; Trefferzähler und verständlicher Leerzustand; Rücksprung vom Kabel zu jeder verknüpften Kamera.

Filter sind reine vorübergehende Listenansichten, verändern keine Projektdaten und beschränken weder Speicherung noch Gesamtexport. Die ausgewählte Kabeleigenschaft bleibt auch bei ausgefiltertem Treffer offen. Bestehende Fachgruppenbedienung außerhalb des geführten Ablaufs bleibt erhalten.

Erweiterter vollständiger Test auf 390 und 1280 Pixeln: Suche nach geändertem Port, Treffer/Leerzustand, Kombination mit ungemessen/bestanden, Filter zurücksetzen, Kamera-Rücksprung, Kabelverknüpfung, Berichtdownload sowie Save/Reload mit Messhistorie. Keine reale Safari-Geräteabnahme behauptet.

Main wird nicht integriert. Bereitstellung auf vorhandener Test-URL über die getrennte, auf exakte Quelle begrenzte Pages-Auslieferung. Allgemeine Product-CI-Umgebungsgrenze unverändert separat dokumentiert.
