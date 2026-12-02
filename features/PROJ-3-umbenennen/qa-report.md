# Testbericht des Bauers: PROJ-3 Aufgaben umbenennen (#4)

**Spec:** [spec.md](spec.md) · **Design:** [design.md](design.md)
**Getestet am:** 02.12.2026 · **Commit:** `25283703dd4138cbbac197f14acaaf0702aaf602` · **Spec-Stand:** `9acf5022571fd8f63b26a6ab3c8cffcd0341267d`

## Ergebnis
**Bereit:** Ja
- Punkte der Spec: 4 von 4 bestanden
- Fehler: schwer 0 · mittel 0 · klein 0

## Punkte der Spec
- AK-1 (MUSS): erfüllt · Doppelklick auf „Mulde bestelen“ zeigt ein Eingabefeld mit genau diesem Titel, das Kästchen bleibt dabei unverändert (Browser)
- AK-2 (MUSS): erfüllt · Enter nach „Mulde bestellen“ zeigt den neuen Titel, der Server liefert `{ id: 1, titel: "Mulde bestellen", erledigt: false }` (Unit-Test, Schnittstellen-Test, Browser)
- AK-3 (MUSS): erfüllt · Enter mit nur Leerzeichen lässt „Fahrer anrufen“ stehen, die Meldungszeile zeigt „Der Titel darf nicht leer sein. Der alte Titel bleibt.“, der Server lehnt leere Titel mit 400 „Titel fehlt“ ab (Unit-Test, Schnittstellen-Test, Browser)
- AK-4 (MUSS): erfüllt · Escape nach Eingabe von „Anders“ lässt „Größe prüfen“ stehen, Meldungszeile leer, Server unverändert (Browser)

Zusätzlich geprüft: Klick neben das Feld verwirft die Eingabe, Kästchen und Zählanzeige aus PROJ-1 funktionieren weiter, eine erledigte Aufgabe bleibt nach dem Umbenennen erledigt, Umlaute im Titel, Breite 375 px und 1280 px.

## Lücken der Spec und Annahmen
- Lücke: Klick neben das Eingabefeld → gewählt: wirkt wie Escape
- Lücke: Längengrenze → gewählt: höchstens 200 Zeichen, Rand-Leerzeichen werden entfernt (wie beim Anlegen)
- Lücke: Wortlaut der Meldung → gewählt: „Der Titel darf nicht leer sein. Der alte Titel bleibt.“
- Lücke: Adresse am Server → gewählt: `PATCH /api/aufgaben/<nummer>`
- Der Titel steht nicht mehr im Label des Kästchens, sonst würde ein Doppelklick das Kästchen zweimal umschalten. Ein Klick auf den Titel hakt deshalb nicht mehr ab, das Kästchen selbst schon.

## Fehler
keine

## Automatische Tests
- Befehl und Ergebnis: `npm test` → 12 Tests, 12 bestanden, 0 fehlgeschlagen
- Unit: `src/aufgaben.test.js` (3 neue) · Schnittstelle: `src/app.test.js` (1 neuer Ablauf über echten Server)
- Browser: Ablauf mit Playwright (außerhalb des Repos, der Stack hat kein Browser-Testwerkzeug), alle 8 Prüfungen bestanden

## Bildschirmfotos
![Eingabefeld nach Doppelklick mit altem Titel](factory-bild:proj-3-eingabefeld.png)
![Neuer Titel nach Enter](factory-bild:proj-3-umbenannt.png)
![Meldung bei leerem Titel, alter Titel bleibt](factory-bild:proj-3-leerer-titel.png)
![Ansicht bei 375 px](factory-bild:proj-3-375.png)
