# Testbericht des Bauers: PROJ-1 Aufgaben als erledigt abhaken (#1)

**Spec:** [spec.md](spec.md) · **Design:** [design.md](design.md)
**Getestet am:** 02.12.2026 · **Commit:** `60ef0ba1a84b6efcc3df442da60efdefb80b9c72` · **Spec-Stand:** `bdb59d5d7500452f1c78affbaa0fe62017758fc2`

## Ergebnis
**Bereit:** Ja
- Punkte der Spec: 7 von 7 bestanden
- Fehler: schwer 0 · mittel 0 · klein 0

## Punkte der Spec
- AK-1 (MUSS): erfüllt · neue Aufgaben kommen mit „erledigt: nein“, Kästchen leer (Unit-Test, Schnittstellen-Test, Browser)
- AK-2 (MUSS): erfüllt · Abhaken der zweiten von drei Aufgaben ändert nur diese (Unit-Test, Schnittstellen-Test, Browser)
- AK-3 (MUSS): erfüllt · zweiter Klick öffnet die Aufgabe wieder (Unit-Test, Schnittstellen-Test, Browser)
- AK-4 (MUSS): erfüllt · `POST /api/aufgaben/99/umschalten` antwortet 404 mit `{"fehler":"Aufgabe nicht gefunden"}`, die Liste ist danach gleich (Schnittstellen-Test, curl). In der Seite erscheint „Fehler: Aufgabe nicht gefunden“ und das Kästchen springt zurück
- AK-5 (MUSS): erfüllt · abgehakte Aufgabe hat ein angehaktes Kästchen und einen durchgestrichenen Titel (im Browser per Stil geprüft: `line-through`)
- AK-6 (DARF-NICHT): erfüllt · nach dem Abhaken stehen weiter alle drei Aufgaben in der Liste
- AK-7 (SOLL): erfüllt · über der Liste steht „1 von 3 erledigt“, ohne Aufgaben „Noch keine Aufgaben“

Zusätzlich geprüft: Neuladen der Seite (Zustand bleibt), Bedienung mit der Leertaste, Umlaute im Titel („Größe prüfen“), Breite 375 px und 1440 px.

## Lücken der Spec und Annahmen
- Lücke: Adresse für das Umschalten → gewählt: `POST /api/aufgaben/<nummer>/umschalten`
- Lücke: Fehlercode bei unbekannter Nummer → gewählt: 404 mit „Aufgabe nicht gefunden“
- Lücke: Wortlaut der Zählanzeige → gewählt: „X von Y erledigt“
- Lücke: Zählanzeige ohne erledigte Aufgaben → gewählt: immer sichtbar, sobald es Aufgaben gibt („0 von 3 erledigt“), ohne Aufgaben „Noch keine Aufgaben“

## Fehler
keine

Beobachtet, aber nicht Teil dieses Features: Das Eingabefeld wird nach dem Hinzufügen nicht geleert (war schon vorher so).

## Automatische Tests
- Befehl und Ergebnis: `npm test` → 8 Tests, 8 bestanden, 0 fehlgeschlagen
- Unit: `src/aufgaben.test.js` (3 bestehende, 4 neue) · Schnittstelle: `src/app.test.js` (1 neuer Ablauf über echten Server)
- Browser: Ablauf mit Playwright (außerhalb des Repos, der Stack hat kein Browser-Testwerkzeug), alle 9 Prüfungen bestanden

## Bildschirmfotos
![Zweite Aufgabe abgehakt, Titel durchgestrichen, Zählanzeige 1 von 3 (1440 px)](factory-bild:proj-1-abgehakt-1440.png)
![Dieselbe Ansicht bei 375 px](factory-bild:proj-1-abgehakt-375.png)
