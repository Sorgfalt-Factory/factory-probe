import { test } from "node:test";
import assert from "node:assert/strict";
import { neueAufgabe, aufgabeEntfernen, aufgabeUmschalten, AufgabeNichtGefunden } from "./aufgaben.js";

test("neue Aufgabe bekommt die nächste Nummer", () => {
  const l = neueAufgabe(neueAufgabe([], "Mulde bestellen"), "Fahrer anrufen");
  assert.deepEqual(l.map((a) => a.id), [1, 2]);
  assert.equal(l[1].titel, "Fahrer anrufen");
});

test("leerer Titel wird abgelehnt", () => {
  assert.throws(() => neueAufgabe([], "   "), /Titel fehlt/);
});

test("Entfernen lässt andere Aufgaben stehen", () => {
  const l = neueAufgabe(neueAufgabe([], "A"), "B");
  assert.deepEqual(aufgabeEntfernen(l, 1).map((a) => a.titel), ["B"]);
});

test("PROJ-1 AK-1: neue Aufgabe ist nicht erledigt", () => {
  const l = neueAufgabe([], "Mulde bestellen");
  assert.equal(l[0].erledigt, false);
});

test("PROJ-1 AK-2/AK-6: Abhaken ändert nur diese Aufgabe und entfernt nichts", () => {
  const l = neueAufgabe(neueAufgabe(neueAufgabe([], "A"), "B"), "C");
  const neu = aufgabeUmschalten(l, 2);
  assert.deepEqual(neu, [
    { id: 1, titel: "A", erledigt: false },
    { id: 2, titel: "B", erledigt: true },
    { id: 3, titel: "C", erledigt: false },
  ]);
  assert.equal(l[1].erledigt, false, "alte Liste bleibt unverändert");
});

test("PROJ-1 AK-3: erneutes Umschalten öffnet die Aufgabe wieder", () => {
  const l = neueAufgabe([], "A");
  assert.equal(aufgabeUmschalten(aufgabeUmschalten(l, 1), 1)[0].erledigt, false);
});

test("PROJ-1 AK-4: unbekannte Nummer wirft deutschen Fehler", () => {
  const l = neueAufgabe([], "A");
  assert.throws(() => aufgabeUmschalten(l, 99), AufgabeNichtGefunden);
  assert.throws(() => aufgabeUmschalten(l, 99), /Aufgabe nicht gefunden/);
});
