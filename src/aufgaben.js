// Reine Logik der Aufgabenliste, ohne Oberfläche und ohne Speicher.

/** Fehler, wenn eine Aufgabe mit der Nummer nicht existiert. */
export class AufgabeNichtGefunden extends Error {
  constructor() {
    super("Aufgabe nicht gefunden");
    this.name = "AufgabeNichtGefunden";
  }
}

/** Titel bereinigen und prüfen: Rand-Leerzeichen weg, leer oder über 200 Zeichen wird abgelehnt. */
function titelPruefen(titel) {
  const t = String(titel ?? "").trim();
  if (t === "") throw new Error("Titel fehlt");
  if (t.length > 200) throw new Error("Titel zu lang");
  return t;
}

/**
 * Neue Aufgabe anlegen. Leerer oder zu langer Titel wird abgelehnt. Neue Aufgaben sind offen.
 * `bisherHoechste` ist die höchste je vergebene Nummer, auch von schon entfernten Aufgaben.
 * So wird eine Nummer nie zweimal vergeben.
 */
export function neueAufgabe(liste, titel, bisherHoechste = 0) {
  const t = titelPruefen(titel);
  const id = liste.reduce((max, a) => Math.max(max, a.id), bisherHoechste) + 1;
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

/** Titel einer Aufgabe ändern. Nummer und Zustand bleiben. Unbekannte Nummer wirft AufgabeNichtGefunden. */
export function aufgabeUmbenennen(liste, id, titel) {
  if (!liste.some((a) => a.id === id)) throw new AufgabeNichtGefunden();
  const t = titelPruefen(titel);
  return liste.map((a) => (a.id === id ? { ...a, titel: t } : a));
}
