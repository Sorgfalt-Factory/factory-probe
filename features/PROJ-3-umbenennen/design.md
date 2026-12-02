# Design: PROJ-3 Aufgaben umbenennen

**Spec:** [spec.md](spec.md) · **Spec-Stand:** `9acf5022571fd8f63b26a6ab3c8cffcd0341267d` · **Stand:** 02.12.2026

Laut Antwort des Menschen im Auftrag (Option B) gelten alle vier MUSS-Punkte. Die Spec bleibt unverändert.

## A) Bausteine
```
Seite „Aufgabenliste“
+-- Formular „Neue Aufgabe“ (wie bisher)
+-- Meldungszeile (wie bisher, zeigt auch die Meldung bei leerem Titel)
+-- Zählanzeige (wie bisher)
+-- Liste
    +-- Eintrag je Aufgabe
        +-- Kästchen „erledigt“ (wie bisher)
        +-- Titel (neu: Doppelklick öffnet ein Eingabefeld mit dem bisherigen Titel)
        +-- Knopf „Entfernen“ (wie bisher)
```

## B) Datenmodell
Keine Änderung. Eine Aufgabe hat weiter Nummer, Titel und erledigt. Beim Umbenennen ändert sich nur der Titel, Nummer und erledigt bleiben gleich.

## C) Technische Entscheidungen
- **Reine Funktion „umbenennen“** in `src/aufgaben.js`: prüft den Titel wie beim Anlegen (Rand-Leerzeichen weg, leer abgelehnt, höchstens 200 Zeichen) und wirft bei unbekannter Nummer „Aufgabe nicht gefunden“.
- **Neuer Befehl am Server:** `PATCH /api/aufgaben/<nummer>` mit `{ "titel": "…" }`. Antwort ist die ganze Liste wie bei den anderen Befehlen.
- **Seite:** Doppelklick auf den Titel ersetzt ihn durch ein Eingabefeld mit dem alten Titel. Enter sendet den neuen Titel. Ist er leer (auch nur Leerzeichen), sendet die Seite nichts, zeigt wieder den alten Titel und schreibt „Der Titel darf nicht leer sein. Der alte Titel bleibt.“ in die Meldungszeile. Escape zeigt wieder den alten Titel und leert die Meldungszeile.
- **Titel nicht mehr im Kästchen-Label:** Bisher stand der Titel im selben Label wie das Kästchen. Ein Doppelklick darauf hätte das Kästchen zweimal umgeschaltet. Der Titel steht deshalb jetzt neben dem Label, das Kästchen trägt den Titel als unsichtbare Beschriftung für Bildschirmleser. Das Kästchen schaltet weiter per Klick.

## D) Abhängigkeiten
- Keine neuen Pakete

## E) Server nötig?
Ja, die Liste liegt auf dem Server, der neue Titel muss dort gelten (AK-2).

## Lücken der Spec
- **Lücke:** Klick neben das Eingabefeld → **gewählt:** wirkt wie Escape, der alte Titel bleibt ohne Meldung (nichts ändert sich aus Versehen)
- **Lücke:** Längengrenze → **gewählt:** wie beim Anlegen höchstens 200 Zeichen, Rand-Leerzeichen werden entfernt
- **Lücke:** Wortlaut der Meldung bei leerem Titel → **gewählt:** „Der Titel darf nicht leer sein. Der alte Titel bleibt.“ (AK-3)
- **Lücke:** Adresse am Server → **gewählt:** `PATCH /api/aufgaben/<nummer>`, leerer Titel 400 „Titel fehlt“, unbekannte Nummer 404 „Aufgabe nicht gefunden“

## Entscheidungslog
- **Entscheidung:** Titel aus dem Label des Kästchens lösen | **Alternative:** im Titel den Klick abfangen | **Abwägung:** beides nimmt das Umschalten per Klick auf den Titel weg, das Lösen ist einfacher und eindeutiger (02.12.2026)
- **Entscheidung:** leeren Titel schon in der Seite abfangen | **Alternative:** nur der Server lehnt ab | **Abwägung:** die Seite kann die verständlichere Meldung zeigen, der Server prüft trotzdem (02.12.2026)
