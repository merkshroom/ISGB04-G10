import { Tidpunkt } from '../model/Tidpunkt.js';

export class Rapportexport {
  static csv(datum, rapport) {
    const rader = ['Plac;Fordon;Zon;Start;Slut;Avgift'];
    for (const [index, tillfalle] of rapport.tillfallen.entries()) {
      rader.push([
        index + 1, tillfalle.fordon.regnr, tillfalle.zon.kod,
        Tidpunkt.formateraTidpunkt(tillfalle.start),
        Tidpunkt.formateraTidpunkt(tillfalle.slut), tillfalle.avgift,
      ].join(';'));
    }
    rader.push(`Summa;;;;;${rapport.summa}`);
    return `\uFEFF${rader.join('\r\n')}\r\n`;
  }
}
