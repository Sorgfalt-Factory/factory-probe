// Reine Logik der Aufgabenliste, ohne Oberfläche und ohne Speicher.

/** Neue Aufgabe anlegen. Leerer oder zu langer Titel wird abgelehnt. */
export function neueAufgabe(liste, titel) {
  const t = String(titel ?? "").trim();
  if (t === "") throw new Error("Titel fehlt");
  if (t.length > 200) throw new Error("Titel zu lang");
  const id = liste.reduce((max, a) => Math.max(max, a.id), 0) + 1;
  return [...liste, { id, titel: t }];
}

/** Aufgabe entfernen. Unbekannte Nummer ändert nichts. */
export function aufgabeEntfernen(liste, id) {
  return liste.filter((a) => a.id !== id);
}
