export function zonTillagd(zon) {
  return `Klart: Zonen ${zon.kod} ${zon.gatunamn} (${zon.zontyp.kod}) har lagts till.`;
}

export function zonAndrad(zon) {
  return `Klart: Gatunamnet för zon ${zon.kod} har ändrats till ${zon.gatunamn}.`;
}

export function zonBorttagen(zon, antal) {
  return `Klart: Zonen ${zon.kod} har tagits bort. ${antal} betalda tillfällen togs också bort.`;
}

export function fordonTillagt(fordon) {
  return `Klart: Fordonet ${fordon.regnr} har lagts till.`;
}

export function fordonAndrat(fordon) {
  return `Klart: Beskrivningen för fordonet ${fordon.regnr} har ändrats.`;
}

export function fordonBorttaget(fordon, antal) {
  return `Klart: Fordonet ${fordon.regnr} har tagits bort. ${antal} betalda tillfällen togs också bort.`;
}

export function filOppnad(filnamn, system) {
  return `Klart: Filen ${filnamn} har öppnats: ${system.zoner.length} zoner, ${system.fordon.length} fordon och ${system.tillfallen.length} tillfällen.`;
}
