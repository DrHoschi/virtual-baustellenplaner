# Baustellenablauf – Testbuild 8

03.12.2026. Fortsetzung des autorisierten Kamera-/Kabelablaufs.

Quelle: feature/planner-baustellenablauf, ab8d4f93b31680859b4cae07242106aa23b83403.
Prüfung: https://github.com/DrHoschi/virtual-baustellenplaner/actions/runs/47075017336 – Syntax, Importgraph und vollständige 34 Browserfälle bestanden.

- Neues Kamerakabel: Kameraname als Ziel und Bezeichnung vorgeschlagen, unbekannte Ports bleiben offen.
- Im geführten Ablauf sind Kabelbezeichnung, Quelle, Ziel und Ports nachträglich editierbar. Kabel-ID, Trassen und Messhistorie bleiben erhalten.
- Neue Messungen starten mit offen; bestanden oder Fehler werden bewusst gewählt.
- Ein unabhängig angelegtes Kabel übernimmt keine zurückgebliebene Kamerazuordnung.
- Erweiterter vollständiger Ablauf auf 390 und 1280 Pixeln prüft Vorschläge, Ergebnisvorgabe, Anschlussänderung, Bericht und Save/Reload mit erhaltener Messhistorie.

Testbereitstellung auf bestehendem getrennten Pages-Workflow; main und dev/planner-neuaufbau werden nicht integriert. Keine Behauptung realer Safari-Geräteabnahme. Allgemeine Product-CI-Umgebungsgrenze bleibt separat dokumentiert.
