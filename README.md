# Khsraws Crazy Charakter Builder — 1.0.136 (GitHub Pages / PWA)

Der unveränderte Character Builder 1.0.136 mit zusätzlichem Web-App-Manifest, App-Icons und Offline-Service-Worker.

## Erstmalige Veröffentlichung

1. ZIP entpacken. In GitHub ein **neues** Repository anlegen, z. B. `kccb` (nicht das Encounter-Builder-Repository).
2. Alle Dateien und den Ordner `icons` direkt ins Hauptverzeichnis des Repositories hochladen. `index.html` muss dort liegen. Die versteckte Datei `.nojekyll` ist optional, aber empfohlen.
3. **Settings → Pages → Build and deployment → Deploy from a branch** wählen, Branch `main`, Ordner `/(root)`.
4. Sobald GitHub Pages fertig ist, die dort angezeigte HTTPS-Adresse öffnen (typischerweise `https://<benutzername>.github.io/kccb/`).

Ein öffentliches Repository macht auch den gesamten eingebetteten HTML-Inhalt öffentlich. Prüfe vor dem Upload, dass du alle enthaltenen Inhalte öffentlich teilen darfst. GitHub Pages ist in einem kostenlosen persönlichen Account normalerweise für öffentliche Repositories verfügbar.

## iPad / iPhone

Die Pages-Adresse in Safari öffnen. Teilen → Zum Home-Bildschirm → Hinzufügen. Falls angeboten, „Als Web-App öffnen“ aktivieren. Dann über das KCCB-Icon starten. Einmal online öffnen, damit die App offline zwischengespeichert werden kann. Die externen Google-Schriften können offline durch Systemschriften ersetzt werden.

## Android / Windows / macOS

Die HTTPS-Seite in einem Browser öffnen. Auf Android in Chrome „App installieren“ oder „Zum Startbildschirm hinzufügen“ wählen; auf Desktop-Browsern die Installationsoption in der Adressleiste oder im Menü nutzen (sofern verfügbar). Alternativ direkt als Website verwenden.

## Charaktere übertragen und sichern

Die App speichert Charaktere weiterhin lokal im jeweiligen Browser. GitHub Pages synchronisiert keine Charaktere zwischen Geräten. Vor dem Wechsel von der alten HTML-Datei auf die Website in der alten Version **Backup & Restore** öffnen und das vollständige Backup exportieren. Auf der neuen Website bzw. im installierten Web-App-Modus das Backup importieren. Auch auf demselben iPad können Safari und die installierte Web-App getrennte Speicherbereiche verwenden. Vor Änderungen regelmäßig Backups anlegen. Ein Restore ersetzt den vorhandenen Workspace.

## Spätere Aktualisierungen

Im selben Repository `index.html` durch die neue Version ersetzen, dabei die PWA-Links und Service-Worker-Registrierung erhalten. In `sw.js` VERSION erhöhen, wenn App-Shell oder Assets geändert werden. Nach Veröffentlichung die Web-App online erneut öffnen. Die Website-Adresse bleibt gleich; der Service Worker nutzt bei Navigation bevorzugt den Server und bei fehlender Verbindung die letzte gespeicherte Version. Die neue Version benötigt beim ersten Aufruf ggf. ein erneutes Laden.
