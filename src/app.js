// Verarbeitung der Anfragen: liefert die Seite aus public/ und hält die Liste im Speicher.
import { readFile } from "node:fs/promises";
import { neueAufgabe, aufgabeEntfernen, aufgabeUmschalten, aufgabeUmbenennen, AufgabeNichtGefunden } from "./aufgaben.js";

function json(res, code, daten) {
  res.writeHead(code, { "content-type": "application/json; charset=utf-8" });
  res.end(JSON.stringify(daten));
}

async function koerper(req) {
  let t = "";
  for await (const teil of req) {
    t += teil;
    if (t.length > 10_000) throw new Error("Anfrage zu groß");
  }
  return t ? JSON.parse(t) : {};
}

/** Erzeugt einen Anfrage-Verarbeiter mit eigener, leerer Liste. */
export function erstelleApp() {
  let liste = [];
  let hoechsteNummer = 0; // höchste je vergebene Nummer, bleibt nach dem Entfernen erhalten
  return async (req, res) => {
    try {
      if (req.method === "GET" && req.url === "/") {
        res.writeHead(200, { "content-type": "text/html; charset=utf-8" });
        return res.end(await readFile(new URL("../public/index.html", import.meta.url)));
      }
      if (req.method === "GET" && req.url === "/api/aufgaben") return json(res, 200, liste);
      if (req.method === "POST" && req.url === "/api/aufgaben") {
        liste = neueAufgabe(liste, (await koerper(req)).titel, hoechsteNummer);
        hoechsteNummer = liste[liste.length - 1].id;
        return json(res, 201, liste);
      }
      const m = req.url?.match(/^\/api\/aufgaben\/(\d+)$/);
      if (req.method === "DELETE" && m) {
        liste = aufgabeEntfernen(liste, Number(m[1]));
        return json(res, 200, liste);
      }
      if (req.method === "PATCH" && m) {
        liste = aufgabeUmbenennen(liste, Number(m[1]), (await koerper(req)).titel);
        return json(res, 200, liste);
      }
      const u = req.url?.match(/^\/api\/aufgaben\/(\d+)\/umschalten$/);
      if (req.method === "POST" && u) {
        liste = aufgabeUmschalten(liste, Number(u[1]));
        return json(res, 200, liste);
      }
      json(res, 404, { fehler: "Nicht gefunden" });
    } catch (e) {
      if (e instanceof AufgabeNichtGefunden) return json(res, 404, { fehler: e.message });
      json(res, 400, { fehler: e instanceof Error ? e.message : "Ungültige Anfrage" });
    }
  };
}
