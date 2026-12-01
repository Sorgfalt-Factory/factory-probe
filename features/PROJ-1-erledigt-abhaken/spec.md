# PROJ-1: Aufgaben als erledigt abhaken

Stand: 01.12.2026, Testauftrag für den Probelauf der Software-Factory.

## Ziel

Wer die Aufgabenliste nutzt, kann eine Aufgabe als erledigt abhaken und wieder öffnen, ohne sie zu löschen. Erledigte Aufgaben bleiben sichtbar, sind aber als erledigt erkennbar.

## Ablauf

Neben jeder Aufgabe steht ein Kästchen. Ein Klick hakt die Aufgabe ab, ein zweiter Klick öffnet sie wieder. Der Zustand gilt, solange der Server läuft (wie die Liste selbst).

## Akzeptanzkriterien

- AK-1 [MUSS]: Wenn eine neue Aufgabe angelegt wird, dann ist sie nicht erledigt.
- AK-2 [MUSS]: Wenn eine offene Aufgabe abgehakt wird, dann ist sie erledigt, und alle anderen Aufgaben bleiben unverändert.
- AK-3 [MUSS]: Wenn eine erledigte Aufgabe erneut umgeschaltet wird, dann ist sie wieder offen.
- AK-4 [MUSS]: Wenn eine unbekannte Nummer umgeschaltet werden soll, dann antwortet der Server mit einem Fehler und einer deutschen Meldung, und die Liste bleibt unverändert.
- AK-5 [MUSS]: Wenn die Seite eine erledigte Aufgabe zeigt, dann ist ihr Kästchen angehakt und ihr Titel durchgestrichen.
- AK-6 [DARF-NICHT]: Wenn eine Aufgabe abgehakt wird, dann darf sie nicht aus der Liste verschwinden.
- AK-7 [SOLL]: Wenn Aufgaben abgehakt sind, dann zeigt die Seite über der Liste, wie viele von wie vielen erledigt sind.

## Gehört nicht dazu

Speichern über einen Neustart hinaus, Anmeldung, Sortieren oder Filtern, neue Pakete.
