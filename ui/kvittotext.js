import { Tidpunkt } from '../model/Tidpunkt.js';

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

export function fordonMiljoklassAndrad(fordon) {
  return `Klart: Fordonet ${fordon.regnr} har ändrats. Miljöklass: ${fordon.miljoklass}.`;
}

export function fordonBorttaget(fordon, antal) {
  return `Klart: Fordonet ${fordon.regnr} har tagits bort. ${antal} betalda tillfällen togs också bort.`;
}

export function filOppnad(filnamn, system) {
  return `Klart: Filen ${filnamn} har öppnats: ${system.zoner.length} zoner, ${system.fordon.length} fordon och ${system.tillfallen.length} tillfällen.`;
}

export function tillfalleStartat(tillfalle) {
  return `Klart: Tillfälle ${tillfalle.nr} har startats för ${tillfalle.fordon.regnr} i zon ${tillfalle.zon.kod}.`;
}

export function tillfalleAvslutat(tillfalle) {
  return `Klart: Tillfälle ${tillfalle.nr} har avslutats. Avgift: ${tillfalle.avgift} kr.`;
}

export function betalningRegistrerad(tillfalle) {
  return `Klart: Betalning har registrerats för tillfälle ${tillfalle.nr}.`;
}

export function starttidRattad(tillfalle) {
  return `Klart: Starttiden för tillfälle ${tillfalle.nr} har rättats till ${Tidpunkt.formateraTidpunkt(tillfalle.start)}.`;
}

export function sluttidAndrad(tillfalle, tidigareAvgift) {
  return `Klart: Sluttiden för tillfälle ${tillfalle.nr} har ändrats. Ny avgift: ${tillfalle.avgift} kr (tidigare ${tidigareAvgift} kr).`;
}

export function filSparad(filnamn) {
  return `Klart: Data har sparats till ${filnamn}.`;
}

export function rapportExporterad(datum, filnamn) {
  return `Klart: Dygnsrapporten för ${datum} har exporterats till ${filnamn}.`;
}
