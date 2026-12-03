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

test("PROJ-3 Schnittstelle: Umbenennen, leerer Titel, unbekannte Nummer", async () => {
  const start = (await anfrage("GET", "/api/aufgaben")).inhalt;
  const id = start[0].id;

  let r = await anfrage("PATCH", "/api/aufgaben/" + id, { titel: "Mulde größer bestellen" });
  assert.equal(r.status, 200, "AK-2");
  assert.equal(r.inhalt.find((a) => a.id === id).titel, "Mulde größer bestellen", "AK-2 neuer Titel");
  assert.deepEqual(r.inhalt.map((a) => a.id), start.map((a) => a.id), "AK-2 Nummern bleiben");

  const vorher = (await anfrage("GET", "/api/aufgaben")).inhalt;
  r = await anfrage("PATCH", "/api/aufgaben/" + id, { titel: "   " });
  assert.equal(r.status, 400, "AK-3");
  assert.equal(r.inhalt.fehler, "Titel fehlt");
  assert.deepEqual((await anfrage("GET", "/api/aufgaben")).inhalt, vorher, "AK-3 alter Titel bleibt");

  r = await anfrage("PATCH", "/api/aufgaben/99", { titel: "X" });
  assert.equal(r.status, 404);
  assert.equal(r.inhalt.fehler, "Aufgabe nicht gefunden");
});

test("#15: Nummer einer entfernten Aufgabe wird nie wieder vergeben", async () => {
  const eigener = createServer(erstelleApp());
  await new Promise((fertig) => eigener.listen(0, "127.0.0.1", fertig));
  const adresse = "http://127.0.0.1:" + eigener.address().port;
  const senden = async (methode, pfad, daten) =>
    (await fetch(adresse + pfad, {
      method: methode,
      headers: { "content-type": "application/json" },
      body: daten ? JSON.stringify(daten) : undefined,
    })).json();
  try {
    await senden("POST", "/api/aufgaben", { titel: "A" });
    await senden("POST", "/api/aufgaben", { titel: "B" });
    await senden("DELETE", "/api/aufgaben/2");
    const liste = await senden("POST", "/api/aufgaben", { titel: "C" });
    assert.deepEqual(liste.map((a) => [a.id, a.titel]), [[1, "A"], [3, "C"]]);

    // Auch wenn alle Aufgaben entfernt wurden, geht die Zählung weiter.
    await senden("DELETE", "/api/aufgaben/1");
    await senden("DELETE", "/api/aufgaben/3");
    const neu = await senden("POST", "/api/aufgaben", { titel: "D" });
    assert.deepEqual(neu.map((a) => a.id), [4]);
  } finally {
    await new Promise((fertig) => eigener.close(fertig));
  }
});

test("PROJ-6 Seite: Hinweis bei leerer Liste steht unter dem Formular und ist anfangs versteckt", async () => {
  const r = await fetch(basis + "/");
  const html = await r.text();
  const formEnde = html.indexOf("</form>");
  const hinweis = html.indexOf('<p id="leer" hidden>Noch keine Aufgaben. Leg oben die erste an.</p>');
  assert.ok(formEnde > 0 && hinweis > formEnde, "AK-1 Hinweis direkt unter dem Eingabefeld");
  assert.ok(html.indexOf("<ul id=\"liste\">") > hinweis, "AK-1 Hinweis vor der Liste");
  assert.match(html, /leer\.hidden = aufgaben\.length !== 0;/, "AK-2 und AK-3 Hinweis folgt jeder neuen Liste");
});
