# ZEITSCHULD – GitHub-Testversion V2

© 2026 Ralf Peter Jung. Alle Rechte vorbehalten. / All rights reserved.

## Funktionen
- 20 Spielrunden
- 6 Entscheidungen
- zufällige Ereignisse
- mehrere Enden
- lokales Speichern
- Deutsch/Englisch-Spielanleitung direkt im Spiel
- responsive Darstellung
- PWA-/Offline-Grundfunktion

## GitHub Pages
1. ZIP entpacken.
2. **Nur den Inhalt** des Ordners in die Root-Ebene des Repository hochladen. `index.html` muss direkt oben liegen.
3. Settings → Pages → Deploy from a branch.
4. Branch `main`, Ordner `/(root)` wählen und speichern.

## Datenschutz / Speicherung
Die Testversion nutzt ausschließlich `localStorage` im Browser für den Spielstand. Der Quellcode enthält keine Analytics-, Tracking- oder externen Datenübertragungen. GitHub Pages stellt lediglich die statischen App-Dateien bereit.

## Hinweis
Service Worker funktionieren auf GitHub Pages (HTTPS) und auf localhost. Beim direkten Öffnen von `index.html` als lokale Datei kann der Offline-Service-Worker browserbedingt nicht aktiv sein.
