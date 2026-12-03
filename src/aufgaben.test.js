import { test } from "node:test";
import assert from "node:assert/strict";
import { neueAufgabe, aufgabeEntfernen, aufgabeUmschalten, aufgabeUmbenennen, AufgabeNichtGefunden } from "./aufgaben.js";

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

test("PROJ-3 AK-2: Umbenennen ändert nur den Titel, Nummer und Zustand bleiben", () => {
  const l = aufgabeUmschalten(neueAufgabe(neueAufgabe([], "Mulde bestelen"), "B"), 1);
  const neu = aufgabeUmbenennen(l, 1, "  Mulde bestellen  ");
  assert.deepEqual(neu, [
    { id: 1, titel: "Mulde bestellen", erledigt: true },
    { id: 2, titel: "B", erledigt: false },
  ]);
  assert.equal(l[0].titel, "Mulde bestelen", "alte Liste bleibt unverändert");
});

test("PROJ-3 AK-3: leerer Titel wird abgelehnt, zu langer auch", () => {
  const l = neueAufgabe([], "A");
  assert.throws(() => aufgabeUmbenennen(l, 1, "   "), /Titel fehlt/);
  assert.throws(() => aufgabeUmbenennen(l, 1, ""), /Titel fehlt/);
  assert.throws(() => aufgabeUmbenennen(l, 1, "x".repeat(201)), /Titel zu lang/);
  assert.equal(aufgabeUmbenennen(l, 1, "x".repeat(200))[0].titel.length, 200);
});

test("PROJ-3: unbekannte Nummer wirft deutschen Fehler", () => {
  assert.throws(() => aufgabeUmbenennen(neueAufgabe([], "A"), 99, "B"), AufgabeNichtGefunden);
});

test("#15: neue Aufgabe zählt ab der höchsten je vergebenen Nummer weiter", () => {
  assert.deepEqual(neueAufgabe([{ id: 1, titel: "A", erledigt: false }], "C", 2).map((a) => a.id), [1, 3]);
  assert.deepEqual(neueAufgabe([], "D", 3).map((a) => a.id), [4]);
});
