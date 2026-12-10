# Baustellenablauf Testbuild 10

10.12.2026. Fortsetzung der Baustellenausgaben.
Quelle e1309a08095ba9eee770b82e266414163b8efae9, feature/planner-baustellenablauf.
Syntax, Importgraph und vollständige 35 Tests bestanden: https://github.com/DrHoschi/virtual-baustellenplaner/actions/runs/48525464309.

CSV-Export der angezeigten Kabel aus der bestehenden Suche/Statusfilterung. Listenansicht und Export nutzen dieselbe Auswahlfunktion. Keine Änderung der Projektdaten. Leere Auswahl deaktiviert Download.

Spalten: Projekt, Kabel-ID, Bezeichnung, Quell-/Zielgerät und Ports, Kameranamen, Status, Trassen, geplante Trassenlänge, zuletzt gemessene Länge, Messdatum (ISO), Messgerät, Messergebnis und Notiz. Fehlende Längen bleiben leer; CSV ist ein Überblick mit letzter Messung, die vollständige Historie bleibt im Projekt und HTML-/JSON-Nachweis. Semikolon, UTF-8-BOM und Dezimalkomma für deutsche Tabellenprogramme. Textzellen werden gequotet, Anführungszeichen escaped und Formelanfänge neutralisiert.

Tests: Filter-/Suchauswahl und heruntergeladener Inhalt auf 390/1280 Pixeln; zusätzlich exakte Kabelauswahl, Sonderzeichen, Formeltext, leere Auswahl und unveränderte Projektdaten.

Testbereitstellung auf bisheriger getrennter Pages-Auslieferung. Kein Merge nach main oder dev/planner-neuaufbau. Keine reale Excel-/Safari-Geräteabnahme behauptet. Allgemeine Product-CI-Umgebungsgrenze bleibt separat dokumentiert.
