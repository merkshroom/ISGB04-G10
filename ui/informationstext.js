export function fordonstillfallenText(fordon) {
  return `Tillfällen för ${fordon.regnr} – ${fordon.beskrivning}`;
}

export function dygnsrapportText(datum) {
  return `Dygnsrapport ${datum}`;
}

export function tomRapportText() {
  return 'Inga avslutade tillfällen detta datum.';
}

export function avslutatText() {
  return 'Programmet är avslutat. Du kan nu stänga fliken.';
}
