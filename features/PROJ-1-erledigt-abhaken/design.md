# Design: PROJ-1 Aufgaben als erledigt abhaken

**Spec:** [spec.md](spec.md) · **Spec-Stand:** `bdb59d5d7500452f1c78affbaa0fe62017758fc2` · **Stand:** 02.12.2026

## A) Bausteine
```
Seite „Aufgabenliste“
+-- Formular „Neue Aufgabe“ (wie bisher)
+-- Meldungszeile (wie bisher, zeigt Fehler)
+-- Zählanzeige „X von Y erledigt“ (neu, über der Liste)
+-- Liste
    +-- Eintrag je Aufgabe
        +-- Kästchen „erledigt“ (neu)
        +-- Titel (durchgestrichen, wenn erledigt)
        +-- Knopf „Entfernen“ (wie bisher)
```

## B) Datenmodell
Jede Aufgabe hat:
- Nummer (wie bisher)
- Titel (wie bisher)
- erledigt: ja oder nein (neu, bei neuen Aufgaben immer „nein“)

Gespeichert in: dem Speicher des laufenden Servers, wie die Liste selbst. Nach einem Neustart ist alles weg (laut Spec gewollt).

## C) Technische Entscheidungen
- **Umschalten statt Setzen:** Der Server kennt einen Befehl „Aufgabe umschalten“. Er dreht den Zustand um, so wie es die Spec mit „erneut umschalten“ beschreibt.
- **Logik getrennt von Server und Seite:** Das Umschalten steckt als reine Funktion in `src/aufgaben.js` neben Anlegen und Entfernen. So lässt es sich ohne Server testen.
- **Server-Teil testbar machen:** Die Verarbeitung der Anfragen wandert aus `src/server.js` in eine eigene Datei `src/app.js`. `src/server.js` startet nur noch den Server. So kann ein Test einen eigenen Server auf einem freien Port starten und die Schnittstelle echt prüfen.
- **Unbekannte Nummer:** Der Server antwortet mit Fehler 404 und der Meldung „Aufgabe nicht gefunden“. Die Liste bleibt, wie sie war.
- **Seite bleibt beim Server:** Die Seite zeigt nach jedem Klick die Liste, die der Server zurückgibt. Schlägt das Umschalten fehl, springt das Kästchen zurück und die Meldungszeile nennt den Fehler.

## D) Abhängigkeiten
- Keine neuen Pakete

## E) Server nötig?
Ja, weil die Liste schon heute auf dem Server liegt und der Zustand dort gelten soll (AK-2 bis AK-4).

## Lücken der Spec
- **Lücke:** Adresse für das Umschalten → **gewählt:** `POST /api/aufgaben/<nummer>/umschalten`, Antwort ist die ganze Liste wie bei den anderen Befehlen (betrifft AK-2, AK-3)
- **Lücke:** Fehlercode bei unbekannter Nummer → **gewählt:** 404 mit `{ "fehler": "Aufgabe nicht gefunden" }` (betrifft AK-4)
- **Lücke:** Wortlaut der Zählanzeige → **gewählt:** „X von Y erledigt“ (betrifft AK-7)
- **Lücke:** Zählanzeige ohne erledigte Aufgaben → **gewählt:** sie steht immer da, sobald es Aufgaben gibt, also auch „0 von 3 erledigt“. Ohne Aufgaben steht dort „Noch keine Aufgaben“ (betrifft AK-7)

## Entscheidungslog
- **Entscheidung:** eigener Befehl „umschalten“ | **Alternative:** Zustand mit PATCH ausdrücklich setzen | **Abwägung:** Die Spec spricht nur vom Umschalten, ein Befehl ohne Eingabe hat weniger Fehlerquellen (02.12.2026)
- **Entscheidung:** Server-Verarbeitung nach `src/app.js` auslagern | **Alternative:** nur die reine Logik testen | **Abwägung:** AK-4 verlangt eine Antwort des Servers, die sollte ein Test wirklich prüfen (02.12.2026)

## Umsetzung
Gebaut wie geplant. Neu sind die Funktion „umschalten“ in `src/aufgaben.js`, die Verarbeitung der Anfragen in `src/app.js` (vorher in `src/server.js`) und Kästchen, Durchstreichung und Zählanzeige in `public/index.html`. Keine Abweichung vom Plan.
