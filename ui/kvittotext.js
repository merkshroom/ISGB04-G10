export function kvittotext(kod, objekt) {
  switch (kod) {
    case 'K01':
      return `Klart: Zonen ${objekt.kod} ${objekt.gatunamn} (${objekt.zontyp.kod}) har lagts till.`;
    case 'K04':
      return `Klart: Fordonet ${objekt.regnr} har lagts till.`;
    case 'K13':
      return `Klart: Filen ${objekt.filnamn} har öppnats: ${objekt.zoner} zoner, ${objekt.fordon} fordon och ${objekt.tillfallen} tillfällen.`;
    default:
      throw new Error(`Okänd kvittokod: ${kod}.`);
  }
}
