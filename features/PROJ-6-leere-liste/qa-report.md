# Testbericht des Bauers: PROJ-6 Hinweis bei leerer Liste (#10)

**Spec:** [spec.md](spec.md) · **Design:** [design.md](design.md)
**Getestet am:** 02.12.2026 · **Commit:** `0f40e193de555a617f477a0797a15f28883f17b1` · **Spec-Stand:** `691522207e675388b5a3ee6f58d9a928c4675104`

## Ergebnis
**Bereit:** Ja
- Punkte der Spec: 3 von 3 bestanden
- Fehler: schwer 0 · mittel 0 · klein 0

## Punkte der Spec
- AK-1 (MUSS): erfüllt · Beim Öffnen mit leerer Liste steht direkt unter dem Eingabefeld „Noch keine Aufgaben. Leg oben die erste an.“ (Schnittstellen-Test, Browser)
- AK-2 (MUSS): erfüllt · Nach dem Anlegen von „Mulde bestellen“ ist der Hinweis weg, ebenso bei zwei Aufgaben, nach Neuladen und wenn noch eine Aufgabe übrig ist (Browser)
- AK-3 (MUSS): erfüllt · Nach dem Entfernen der letzten Aufgabe erscheint der Hinweis sofort wieder, die Seite wurde dabei nicht neu geladen (Browser)

Zusätzlich geprüft: Ansicht bei 375 px, Zählanzeige, Anlegen und Entfernen funktionieren weiter.

## Lücken der Spec und Annahmen
- Lücke: Zählanzeige zeigt bei leerer Liste schon „Noch keine Aufgaben“ → gewählt: bleibt unverändert, beide Texte stehen dann untereinander
- Lücke: genaue Lage → gewählt: direkt unter dem Formular, über Meldungszeile und Zählanzeige
- Lücke: Laden und Serverfehler → gewählt: Hinweis bleibt versteckt, bis die Liste vom Server da ist, bei Fehler bleibt der letzte Zustand

## Fehler
keine

## Automatische Tests
- Befehl und Ergebnis: `npm test` → 13 Tests, 13 bestanden, 0 fehlgeschlagen
- Schnittstelle: `src/app.test.js` (1 neuer Test: Hinweistext, Lage und Umschaltung in der ausgelieferten Seite)
- Browser: Ablauf mit Playwright (außerhalb des Repos, der Stack hat kein Browser-Testwerkzeug), alle 8 Prüfungen bestanden

## Bildschirmfotos
![Hinweis bei leerer Liste](factory-bild:proj-6-leer.png)
![Kein Hinweis mit zwei Aufgaben](factory-bild:proj-6-mit-aufgaben.png)
![Hinweis wieder da nach Entfernen der letzten Aufgabe](factory-bild:proj-6-wieder-leer.png)
![Ansicht bei 375 px](factory-bild:proj-6-375.png)
