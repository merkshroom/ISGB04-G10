import { Regelfel } from '../model/Regelfel.js';

export class FilformatFel extends Regelfel {
  constructor(rad, orsak) {
    super('F08', { rad, orsak }, `Rad ${rad}: ${orsak}`);
    this.name = 'FilformatFel';
    this.rad = rad;
    this.orsak = orsak;
  }
}
