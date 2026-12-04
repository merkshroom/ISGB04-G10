import { Zontyp } from './zontyper.js';
import { Regelfel } from './Regelfel.js';

export class Zon {
  #kod;
  #gatunamn;
  #zontyp;

  constructor(kod, gatunamn, zontyp) {
    const normaliseradKod = Zon.valideraKod(kod);
    Zon.valideraGatunamn(gatunamn);
    if (!(zontyp instanceof Zontyp)) {
      throw new Error(`Ogiltig zontyp: ${String(zontyp)}. En Zontyp krävs.`);
    }
    this.#kod = normaliseradKod;
    this.#gatunamn = gatunamn;
    this.#zontyp = zontyp;
  }

  get kod() {
    return this.#kod;
  }

  get gatunamn() {
    return this.#gatunamn;
  }

  get zontyp() {
    return this.#zontyp;
  }

  static valideraKod(kod) {
    const normaliseradKod = typeof kod === 'string' ? kod.toUpperCase() : '';
    if (/^[A-ZÅÄÖ0-9]+$/.exec(normaliseradKod)?.[0] !== normaliseradKod) {
      throw new Regelfel(kod === '' ? 'F20' : 'F22', kod === '' ? { falt: 'zonkod' } : { zonkod: kod },
        `Ogiltig zonkod: ${String(kod)}. Ange bokstäver eller siffror utan mellanslag.`);
    }
    return normaliseradKod;
  }

  static valideraGatunamn(gatunamn) {
    if (typeof gatunamn !== 'string' || gatunamn.trim() === ''
      || /[;\r\n]/.test(gatunamn)) {
      const meddelande = `Ogiltigt gatunamn: ${String(gatunamn)}. Ange text utan semikolon eller radbrytning.`;
      if (typeof gatunamn === 'string') {
        if (gatunamn.trim() === '') throw new Regelfel('F20', { falt: 'gatunamn' }, meddelande);
        if (gatunamn.includes(';')) throw new Regelfel('F23', { falt: 'gatunamn' }, meddelande);
      }
      throw new Error(meddelande);
    }
  }

  andraGatunamn(gatunamn) {
    Zon.valideraGatunamn(gatunamn);
    this.#gatunamn = gatunamn;
  }
}
