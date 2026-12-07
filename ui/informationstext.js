export function fordonstillfallenText(fordon) {
  return `Tillfällen för ${fordon.regnr} – ${fordon.beskrivning}`;
}

export function visaFordonstillfallenText() {
  return 'Visa tillfällen för ett fordon';
}

export function fordonstillfallenRubrik() {
  return 'Tillfällen för ett fordon';
}

export function registreringsnummerText() {
  return 'Registreringsnummer';
}

export function visaFordonText() {
  return 'Visa';
}

export function ingaFordonstillfallenText(fordon) {
  return `Fordonet ${fordon.regnr} har inga tillfällen.`;
}

export function fordonsforslagText(fordon) {
  return `${fordon.regnr} – ${fordon.beskrivning}`;
}

export function zonforslagText(zon) {
  return `${zon.kod} ${zon.gatunamn} (${zon.zontyp.kod})`;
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

export function oppnaAvbrotsText() {
  return 'Öppna avbröts. Data i programmet är oförändrade.';
}

export function tomTillfalleslistaText() {
  return 'Inga tillfällen finns. Välj Starta tillfälle.';
}

export function tomObetaldaAvgifterText() {
  return 'Inga obetalda avgifter.';
}

export function obetaldaAvgifterRubrik() {
  return 'Obetalda avgifter';
}

export function visaObetaldaAvgifterText() {
  return 'Visa obetalda avgifter';
}

export function exporteraCsvText() {
  return 'Exportera CSV';
}

export function exporteraText() {
  return 'Exportera';
}

export function andradMiljoklassText() {
  return 'En ändrad miljöklass gäller tillfällen som avslutas därefter. Avslutade och Betalda tillfällen räknas inte om.';
}

export function miljoklasser() {
  return ['El', 'Hybrid', 'Övrig'];
}
