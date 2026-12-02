// Kleiner Server: startet die Aufgabenliste aus app.js auf dem Port aus PORT (Vorgabe 3000).
import { createServer } from "node:http";
import { erstelleApp } from "./app.js";

const port = Number(process.env.PORT ?? 3000);
createServer(erstelleApp()).listen(port, "0.0.0.0");
