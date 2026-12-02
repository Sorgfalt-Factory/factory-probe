// Reine Logik der Aufgabenliste, ohne Oberfläche und ohne Speicher.

/** Fehler, wenn eine Aufgabe mit der Nummer nicht existiert. */
export class AufgabeNichtGefunden extends Error {
  constructor() {
    super("Aufgabe nicht gefunden");
    this.name = "AufgabeNichtGefunden";
  }
}

/** Neue Aufgabe anlegen. Leerer oder zu langer Titel wird abgelehnt. Neue Aufgaben sind offen. */
export function neueAufgabe(liste, titel) {
  const t = String(titel ?? "").trim();
  if (t === "") throw new Error("Titel fehlt");
  if (t.length > 200) throw new Error("Titel zu lang");
  const id = liste.reduce((max, a) => Math.max(max, a.id), 0) + 1;
  return [...liste, { id, titel: t, erledigt: false }];
}

/** Aufgabe entfernen. Unbekannte Nummer ändert nichts. */
export function aufgabeEntfernen(liste, id) {
  return liste.filter((a) => a.id !== id);
}

/** Erledigt-Zustand einer Aufgabe umdrehen. Unbekannte Nummer wirft AufgabeNichtGefunden. */
export function aufgabeUmschalten(liste, id) {
  if (!liste.some((a) => a.id === id)) throw new AufgabeNichtGefunden();
  return liste.map((a) => (a.id === id ? { ...a, erledigt: !a.erledigt } : a));
}
