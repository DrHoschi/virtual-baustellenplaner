# Baustellenablauf – Testbuild 7

Datum: 02.12.2026. Nutzerauftrag: nach Umsetzung mit der Testbereitstellung fortfahren.

- Produktquelle: feature/planner-baustellenablauf, exakt 3062f646c2296cf50767d9c063c23769ecf3b479 (34/34 Planner-V2-Browserfälle bestanden).
- Deploymentquelle: fix/deploy-gate-2-separated-pages, 03854096f54d0436633cf1667cd4acbe7abd86a1.
- GitHub Actions https://github.com/DrHoschi/virtual-baustellenplaner/actions/runs/46847841564: build und deploy erfolgreich.
- URL: https://drhoschi.github.io/virtual-baustellenplaner/planner-v2/
- Öffentliches build-info.json und sichtbare Kennung zeigen Baustellenablauf / TESTBUILD 7 / 3062f646.
- Hauptauslieferung bleibt auf be0061f6cca67c30adee8b476e8ea0265707ab18; kein Merge nach main oder dev/planner-neuaufbau.

Die Bereitstellung prüft die Trennung der beiden exakten Quellbäume und unveränderte Main-Startdatei. Da die Anbindung keinen Workflow-Dispatch anbietet und die Browser-Sitzung nicht angemeldet ist, erfolgte die Veröffentlichung über einen eng begrenzten einmaligen Push-Auftrag: exakter Deploymentbranch und exakte Commitnachricht; feste Produkt-SHA als Standard. Andere Pushes veröffentlichen nicht automatisch. Die Abgrenzung zu main bleibt erhalten.

Live-Prüfung in Cloud-Chrome: Projekt anlegen, Ablauf starten, Kamera setzen und direkte Eigenschaften öffnen, Kabel aus Kamera heraus anlegen und automatisch verknüpfen, Messung mit 12,5 m speichern, Berichtdownload auslösen, Seite neu laden und Projekt erneut öffnen. Kamera, Kabelzuordnung und Messergebnis sind erhalten. Testdaten liegen ausschließlich im lokalen Browser-Projektspeicher. Keine Aussage über echte iPhone-/iPad-Safari-Abnahme.

Allgemeine Product CI hat weiterhin das separat dokumentierte Problem bei der Playwright-Browserinstallation unter ubuntu-latest. Die vollständige Planner-V2-Suite auf passendem Runner ist grün. Dieser Bericht ist Deployment-Evidence und keine Gesamtabnahme oder Main-Integration.
