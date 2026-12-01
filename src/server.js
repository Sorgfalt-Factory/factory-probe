// Kleiner Server: liefert die Seite aus public/ und hält die Liste im Speicher.
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { neueAufgabe, aufgabeEntfernen } from "./aufgaben.js";

let liste = [];
const port = Number(process.env.PORT ?? 3000);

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

createServer(async (req, res) => {
  try {
    if (req.method === "GET" && req.url === "/") {
      res.writeHead(200, { "content-type": "text/html; charset=utf-8" });
      return res.end(await readFile(new URL("../public/index.html", import.meta.url)));
    }
    if (req.method === "GET" && req.url === "/api/aufgaben") return json(res, 200, liste);
    if (req.method === "POST" && req.url === "/api/aufgaben") {
      liste = neueAufgabe(liste, (await koerper(req)).titel);
      return json(res, 201, liste);
    }
    const m = req.url?.match(/^\/api\/aufgaben\/(\d+)$/);
    if (req.method === "DELETE" && m) {
      liste = aufgabeEntfernen(liste, Number(m[1]));
      return json(res, 200, liste);
    }
    json(res, 404, { fehler: "Nicht gefunden" });
  } catch (e) {
    json(res, 400, { fehler: e instanceof Error ? e.message : "Ungültige Anfrage" });
  }
}).listen(port, "0.0.0.0");
