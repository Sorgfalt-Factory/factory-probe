# Design: PROJ-4 Schnellere Tests

**Spec:** [spec.md](spec.md) · **Spec-Stand:** `9acf5022571fd8f63b26a6ab3c8cffcd0341267d` · **Stand:** 02.12.2026

## A) Bausteine
```
Projekt
+-- package.json
|   +-- Skript "test" (wird geändert)
+-- src/aufgaben.test.js (läuft weiter bei npm test)
+-- src/app.test.js (bleibt im Repo, läuft bei npm test nicht mehr)
```

## B) Datenmodell
Keine Änderung. Es werden keine Daten gespeichert oder verändert.

## C) Technische Entscheidungen
- **Skript "test" zeigt nur noch auf src/aufgaben.test.js:** So verlangt es AK-1 wörtlich, und der Mensch hat das im Auftrag ausdrücklich bestätigt, auch ohne die Tests in src/app.test.js.
- **Keine sonstigen Änderungen:** Die Tests laufen schon heute in deutlich unter einer Sekunde (AK-2). Mehr braucht es nicht.

## D) Abhängigkeiten
- Keine neuen Pakete

## E) Server nötig?
Nein, es ändert sich nur, welche Tests der Befehl `npm test` startet.

## Lücken der Spec
- **Lücke:** Die Spec sagt nicht, was mit den übrigen Testdateien passiert → **gewählt:** src/app.test.js bleibt unverändert im Repo und lässt sich weiter von Hand mit `node --test src/app.test.js` starten (betrifft AK-1).

## Entscheidungslog
- **Entscheidung:** Skript "test" auf eine Datei einschränken | **Alternative:** alle Tests unter src/ weiter ausführen | **Abwägung:** Die Alternative erfüllt AK-1 nicht. Der Mensch hat die Einschränkung nach Hinweis auf die wegfallenden Schnittstellen-Tests ausdrücklich freigegeben („Ja, auch ohne app.test.js“). Die Factory fragt wegen der Skriptänderung vor der Nachprüfung noch einmal nach (02.12.2026)
