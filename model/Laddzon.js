import { Zontyp } from './Zontyp.js';

export class Laddzon extends Zontyp {
  kod = 'LADD';
  #halvtimtaxa = 7.5;
  #tak = 300;

  dygnsavgift(minuter) {
    if (!Number.isInteger(minuter) || minuter < 1 || minuter > 1440) {
      throw new Error('Minuter måste vara ett heltal mellan 1 och 1440.');
    }
    const halvtimmar = Math.ceil(minuter / 30);
    const avgift = Math.min(halvtimmar, 8) * this.#halvtimtaxa + Math.max(halvtimmar - 8, 0) * 20;
    return Math.min(avgift, this.#tak);
  }
}
