import { Regelfel } from './Regelfel.js';

export class Tidpunkt {
  static tolkaTidpunkt(text) {
    if (typeof text !== 'string') {
      throw new Error(`Ogiltig tidpunkt: ${String(text)}. Ange ÅÅÅÅ-MM-DD HH:MM.`);
    }
    const avskiljare = text.indexOf(' ');
    const datum = avskiljare === -1 ? text : text.slice(0, avskiljare);
    const klockslag = avskiljare === -1 ? '' : text.slice(avskiljare + 1);
    const formatGiltigt = text.length === 16 && /^\d{4}-\d{2}-\d{2} \d{2}:\d{2}$/.test(text);
    const formatfel = `Ogiltig tidpunkt: ${text}. Ange ÅÅÅÅ-MM-DD HH:MM.`;
    try {
      Tidpunkt.valideraDatum(datum);
    } catch (fel) {
      if (fel instanceof Regelfel && !formatGiltigt) {
        throw new Regelfel(fel.kod, fel.varden, formatfel);
      }
      throw fel;
    }
    if (klockslag.length !== 5 || !/^\d{2}:\d{2}$/.test(klockslag)) {
      throw new Regelfel(klockslag === '' ? 'F20' : 'F19',
        klockslag === '' ? { falt: 'klockslag' } : { klockslag }, formatfel);
    }
    const [ar, manad, dag] = datum.split('-').map(Number);
    const [timme, minut] = klockslag.split(':').map(Number);
    if (timme > 23 || minut > 59) {
      throw new Regelfel('F19', { klockslag }, `Ogiltigt klockslag i tidpunkten: ${text}.`);
    }
    const tidpunkt = new Date(Date.UTC(ar, manad - 1, 1, timme, minut));
    tidpunkt.setUTCFullYear(ar, manad - 1, dag);
    return tidpunkt;
  }

  static formateraTidpunkt(tidpunkt) {
    Tidpunkt.valideraTidsintervall(tidpunkt, tidpunkt);
    const ar = String(tidpunkt.getUTCFullYear()).padStart(4, '0');
    const manad = String(tidpunkt.getUTCMonth() + 1).padStart(2, '0');
    const dag = String(tidpunkt.getUTCDate()).padStart(2, '0');
    const timme = String(tidpunkt.getUTCHours()).padStart(2, '0');
    const minut = String(tidpunkt.getUTCMinutes()).padStart(2, '0');
    return `${ar}-${manad}-${dag} ${timme}:${minut}`;
  }

  static valideraDatum(datum) {
    if (typeof datum !== 'string' || datum.length !== 10
      || !/^\d{4}-\d{2}-\d{2}$/.test(datum)) {
      throw new Regelfel(datum === '' ? 'F20' : 'F18', datum === '' ? { falt: 'datum' } : { datum },
        `Ogiltigt datum: ${String(datum)}. Ange ÅÅÅÅ-MM-DD.`);
    }
    const [ar, manad, dag] = datum.split('-').map(Number);
    const tidpunkt = new Date(Date.UTC(ar, manad - 1, 1));
    tidpunkt.setUTCFullYear(ar, manad - 1, dag);
    if (tidpunkt.getUTCFullYear() !== ar
      || tidpunkt.getUTCMonth() !== manad - 1
      || tidpunkt.getUTCDate() !== dag) {
      throw new Regelfel('F18', { datum }, `Ogiltigt datum: ${datum}. Datumet finns inte.`);
    }
  }

  static valideraTidsintervall(start, slut) {
    for (const tidpunkt of [start, slut]) {
      if (!(tidpunkt instanceof Date) || !Number.isFinite(tidpunkt.getTime())) {
        throw new Error(`Ogiltig tidpunkt: ${String(tidpunkt)}.`);
      }
    }
    if (slut.getTime() < start.getTime()) {
      throw new Regelfel('F02', { starttid: Tidpunkt.formateraTidpunkt(start) },
        `Sluttiden ${Tidpunkt.formateraTidpunkt(slut)} får inte ligga före starttiden ${Tidpunkt.formateraTidpunkt(start)}.`);
    }
  }
}
