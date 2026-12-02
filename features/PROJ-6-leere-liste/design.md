# Design: PROJ-6 Hinweis bei leerer Liste

**Spec:** [spec.md](spec.md) · **Spec-Stand:** `691522207e675388b5a3ee6f58d9a928c4675104` · **Stand:** 02.12.2026

## A) Bausteine
```
Seite „Aufgabenliste“
+-- Formular „Neue Aufgabe“ (wie bisher)
+-- Hinweis „Noch keine Aufgaben. Leg oben die erste an.“ (neu, direkt unter dem Formular)
+-- Meldungszeile (wie bisher)
+-- Zählanzeige (wie bisher)
+-- Liste (wie bisher)
```

## B) Datenmodell
Keine Änderung. Ob der Hinweis zu sehen ist, ergibt sich allein aus der Zahl der Aufgaben, die der Server zurückgibt.

## C) Technische Entscheidungen
- **Hinweis als fester Absatz in der Seite**, der nur ein- oder ausgeblendet wird. Der Text steht so genau einmal in der Seite und lässt sich leicht prüfen.
- **Ein- und Ausblenden an derselben Stelle wie die Liste:** Jede Antwort des Servers (Laden, Anlegen, Entfernen, Abhaken, Umbenennen) zeichnet die Liste neu. Dort wird auch der Hinweis gezeigt, wenn die Liste leer ist, und sonst versteckt. Damit erscheint er nach dem Entfernen der letzten Aufgabe sofort wieder, ohne Neuladen (AK-3).
- **Beim Öffnen zunächst versteckt**, bis der Server die Liste geliefert hat. So blinkt der Hinweis nicht kurz auf, wenn schon Aufgaben da sind.

## D) Abhängigkeiten
- Keine neuen Pakete

## E) Server nötig?
Nein, keine Änderung am Server. Die Liste kommt wie bisher vom Server, nur die Seite ändert sich.

## Lücken der Spec
- **Lücke:** Zählanzeige zeigt bei leerer Liste schon „Noch keine Aufgaben“ → **gewählt:** bleibt unverändert (PROJ-2 wird nicht berührt)
- **Lücke:** genaue Lage „unter dem Eingabefeld“ → **gewählt:** direkt unter dem Formular, über Meldungszeile und Zählanzeige
- **Lücke:** Verhalten beim Laden und bei Serverfehler → **gewählt:** Hinweis bleibt versteckt, bis eine Liste vom Server da ist. Bei einem Fehler bleibt der letzte Zustand stehen, die Meldungszeile nennt den Fehler wie bisher

## Entscheidungslog
- **Entscheidung:** fester Absatz, der ein- und ausgeblendet wird | **Alternative:** Hinweis als Eintrag in der Liste erzeugen | **Abwägung:** ein Listeneintrag wäre keine Aufgabe und würde Bildschirmleser verwirren, der feste Absatz ist einfacher (02.12.2026)
- **Entscheidung:** Zählanzeige unverändert lassen | **Alternative:** Text der Zählanzeige bei leerer Liste weglassen | **Abwägung:** die Spec verlangt nur den Hinweis, eine Änderung an PROJ-2 wäre ungefragt (02.12.2026)
