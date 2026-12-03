# Hühnerweihnacht

Ein kleiner, statischer Adventskalender: Monoschrift, weiße Seite und jeden Tag eine große Zahl. Ein Tipp öffnet eine Sternanimation und eine persönliche Karte mit ASCII-Hühnern. Auf Handy und Desktop dieselbe ruhige Tagesansicht, ohne Galerie. Keine Installation, keine externen Schriftarten, kein Build und keine Tracking-Dienste.

## Lokal starten

Öffne ein Terminal in diesem Ordner und starte:

```sh
python3 -m http.server 8000
```

Öffne anschließend http://localhost:8000 im Browser. Mit `Ctrl+C` beendest du den Server. Bitte nicht einfach `index.html` doppelklicken: Der Browser benötigt einen lokalen Webserver, um die Textdatei einzulesen.

Auf dem Handy im gleichen WLAN: `http://DEINE-LOKALE-IP:8000` aufrufen. Die lokale IP des Macs findest du in den Systemeinstellungen unter WLAN → Details → TCP/IP. Der Mac muss dabei eingeschaltet bleiben und der Server laufen.

## Eigene Sätze eintragen

Jede Karte zeigt genau eine kleine Kategorieüberschrift und einen Text. Beides kannst du in **saetze.txt** ändern, zum Beispiel mit VS Code oder TextEdit im Modus „Reiner Text“. Die vorhandenen Inhalte sind Beispiele zum Ersetzen.

Eine Zeile pro Türchen, Kategorie und Text mit einem senkrechten Strich `|` trennen:

```text
Ganz besonders toll finde ich an dir … | deinen Blick für die kleinen schönen Dinge.
Das will ich mit dir machen | Einen Tag ans Meer fahren.
Ein bisschen Federleichtigkeit für heute | Nicht jeder Tag braucht ein goldenes Ei.
```

Die Kategorien sind frei wählbar und dürfen sich wiederholen. So kannst du persönliche Botschaften, gemeinsame Pläne und einzelne Hühnersprüche nach Belieben mischen. Es erscheint kein zusätzlicher Hühnertext.

- Genau 24 nicht leere Zeilen: Zeile 1 gehört zum 1. Dezember, Zeile 24 zu Heiligabend.
- Links vom ersten `|` steht die Kategorie, rechts der Text. Beide müssen ausgefüllt sein.
- Als UTF-8 speichern und die Webseite neu laden.
- Leerzeilen werden übersprungen; automatische Zeilenumbrüche im Editor sind in Ordnung.

Die 24 großen ASCII-Bilder findest du in **bilder.js**, ebenfalls in Tagesreihenfolge. `title` ist die Bildunterschrift, `lines` enthält die einzelnen Bildzeilen.

## Ausprobieren

Unter **Türchen** unten auf der Seite kannst du die bisherigen Tage bis einschließlich heute direkt auswählen. Zukünftige Türchen bleiben geschlossen. Es gibt keinen Vorschau-Schalter und keine Galerie.

Die Startansicht zeigt das Datum des ausgewählten Türchens, die Tageszahl, ein kleines ASCII-Huhn, Sterne und die Türchenauswahl. Im geöffneten Türchen wird das Datum nicht wiederholt. Die Schriftfarbe stellst du in **style.css** ganz oben bei `--ink` ein: Petrol `#286267`, Orange `#a34f26` oder Senfgelb `#806613`. Der Hintergrund bleibt weiß.

## Datumsverhalten

Vom 1. bis 24. Dezember zeigt die Seite nur die jeweilige Tageszahl. Du kannst die heutige Karte beliebig oft öffnen. Vergangene Tage sind über die Türchenauswahl erreichbar. Vom 25. bis 31. Dezember bleibt der Weihnachtsgruß vom 24. sichtbar. Von Januar bis November ist der Kalender einschließlich Türchenauswahl geschlossen. Es gilt das lokale Datum des Geräts. Eine über Mitternacht geöffnete Seite aktualisiert sich automatisch.

Die Datumssperre ist ein spielerischer Effekt: Bei einer statischen Webseite sind Texte und Bilder technisch jederzeit einsehbar.

## Später auf GitHub Pages veröffentlichen

1. Die Dateien in ein GitHub-Repository hochladen. `index.html` muss direkt im Hauptordner liegen.
2. Im Repository unter **Settings → Pages → Build and deployment** die Quelle **Deploy from a branch** wählen.
3. Den verwendeten Branch (meist `main`) und den Ordner **/ (root)** auswählen und speichern.
4. Die dort angezeigte Pages-Adresse nach der Bereitstellung öffnen – auch vom Handy.

Alle Dateipfade sind relativ; die Seite funktioniert auch unter einem Repository-Unterpfad. Eine `.nojekyll`-Datei liegt bereits bei. Es wurde nichts veröffentlicht oder auf GitHub hochgeladen.
