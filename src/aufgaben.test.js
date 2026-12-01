import { test } from "node:test";
import assert from "node:assert/strict";
import { neueAufgabe, aufgabeEntfernen } from "./aufgaben.js";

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
