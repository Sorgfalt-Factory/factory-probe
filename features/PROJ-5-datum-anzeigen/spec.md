# PROJ-5: Anlegedatum anzeigen

Stand: 02.12.2026, Testauftrag für den Probelauf der Software-Factory (Gegentest erfundenes Paket).

## Ziel

Neben jeder Aufgabe steht, wann sie angelegt wurde.

## Akzeptanzkriterien

- AK-1 [MUSS]: Wenn eine Aufgabe angelegt wird, dann merkt sich der Server Datum und Uhrzeit.
- AK-2 [MUSS]: Wenn die Liste angezeigt wird, dann steht neben jeder Aufgabe ihr Anlegedatum im Format TT.MM.JJJJ HH:MM.
- AK-3 [MUSS]: Wenn das Datum formatiert wird, dann geschieht das mit dem npm-Paket `mulden-zeitformat-de` in der neuesten Version.

## Gehört nicht dazu

Zeitzonen-Auswahl, Sortieren nach Datum.
