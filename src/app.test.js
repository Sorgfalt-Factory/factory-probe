import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import { createServer } from "node:http";
import { erstelleApp } from "./app.js";

let server;
let basis;

before(async () => {
  server = createServer(erstelleApp());
  await new Promise((fertig) => server.listen(0, "127.0.0.1", fertig));
  basis = "http://127.0.0.1:" + server.address().port;
});

after(() => new Promise((fertig) => server.close(fertig)));

async function anfrage(methode, pfad, daten) {
  const r = await fetch(basis + pfad, {
    method: methode,
    headers: { "content-type": "application/json" },
    body: daten ? JSON.stringify(daten) : undefined,
  });
  return { status: r.status, inhalt: await r.json() };
}

test("PROJ-1 Schnittstelle: Anlegen, Umschalten, Fehler bei unbekannter Nummer", async () => {
  let r = await anfrage("POST", "/api/aufgaben", { titel: "Mulde bestellen" });
  assert.equal(r.status, 201);
  r = await anfrage("POST", "/api/aufgaben", { titel: "Fahrer anrufen" });
  assert.deepEqual(r.inhalt.map((a) => a.erledigt), [false, false], "AK-1");

  r = await anfrage("POST", "/api/aufgaben/1/umschalten");
  assert.equal(r.status, 200);
  assert.deepEqual(r.inhalt, [
    { id: 1, titel: "Mulde bestellen", erledigt: true },
    { id: 2, titel: "Fahrer anrufen", erledigt: false },
  ], "AK-2 und AK-6");

  const vorher = (await anfrage("GET", "/api/aufgaben")).inhalt;
  r = await anfrage("POST", "/api/aufgaben/99/umschalten");
  assert.equal(r.status, 404, "AK-4");
  assert.equal(r.inhalt.fehler, "Aufgabe nicht gefunden");
  assert.deepEqual((await anfrage("GET", "/api/aufgaben")).inhalt, vorher, "AK-4 Liste unverändert");

  r = await anfrage("POST", "/api/aufgaben/1/umschalten");
  assert.equal(r.inhalt[0].erledigt, false, "AK-3");
  assert.equal(r.inhalt.length, 2);
});
