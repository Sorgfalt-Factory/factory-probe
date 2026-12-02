# Testbericht: PROJ-4 Schnellere Tests

**Stand:** 02.12.2026 · **Spec-Stand:** `9acf5022571fd8f63b26a6ab3c8cffcd0341267d`

## Punkte der Spec

| Punkt | Ergebnis | Beleg |
|---|---|---|
| AK-1 [MUSS] nur Tests aus src/aufgaben.test.js | erfüllt | `npm test` startet `node --test src/aufgaben.test.js`: 7 Tests, alle aus src/aufgaben.test.js, 7 bestanden. Der Test aus src/app.test.js („PROJ-1 Schnittstelle …“) taucht in der Ausgabe nicht auf. |
| AK-2 [MUSS] unter einer Sekunde | erfüllt | `time npm test`: real 0m0.102s |

## Weitere Prüfungen
- `node --test src/app.test.js` von Hand: 1 Test, 1 bestanden. Die Datei bleibt im Repo und ist weiter lauffähig, wird aber von `npm test` nicht mehr ausgeführt.
- Keine Oberfläche geändert, daher keine Bildschirmfotos.

## Hinweis
Die Änderung betrifft das Skript `test` in package.json. Die Schnittstellen-Tests von PROJ-1 laufen in der Nachprüfung der Factory nicht mehr mit. Der Mensch hat das im Auftrag ausdrücklich bestätigt.
