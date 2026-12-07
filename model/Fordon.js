import { Regelfel } from './Regelfel.js';

export class Fordon {
  #regnr;
  #beskrivning;
  #miljoklass;

  constructor(regnr, beskrivning, miljoklass = 'Övrig') {
    const normaliseratRegnr = Fordon.valideraRegnr(regnr);
    Fordon.valideraBeskrivning(beskrivning);
    Fordon.valideraMiljoklass(miljoklass);
    this.#regnr = normaliseratRegnr;
    this.#beskrivning = beskrivning;
    this.#miljoklass = miljoklass;
  }

  get regnr() {
    return this.#regnr;
  }

  get beskrivning() {
    return this.#beskrivning;
  }

  get miljoklass() {
    return this.#miljoklass;
  }

  static valideraRegnr(regnr) {
    const versaler = typeof regnr === 'string' ? regnr.toUpperCase() : '';
    const delar = /^([A-Z]{3}) ?([0-9]{3})$/.exec(versaler);
    if (!delar || delar[0] !== versaler) {
      throw new Regelfel(regnr === '' ? 'F20' : 'F07', regnr === '' ? { falt: 'regnr' } : { regnr },
        `Ogiltigt registreringsnummer: ${String(regnr)}. Ange tre bokstäver och tre siffror, till exempel AAA 111.`);
    }
    return `${delar[1]} ${delar[2]}`;
  }

  static valideraBeskrivning(beskrivning) {
    if (typeof beskrivning !== 'string' || beskrivning.trim() === ''
      || /[;\r\n]/.test(beskrivning)) {
      const meddelande = `Ogiltig beskrivning: ${String(beskrivning)}. Ange text utan semikolon eller radbrytning.`;
      if (typeof beskrivning === 'string') {
        if (beskrivning.trim() === '') throw new Regelfel('F20', { falt: 'beskrivning' }, meddelande);
        if (beskrivning.includes(';')) throw new Regelfel('F23', { falt: 'beskrivning' }, meddelande);
      }
      throw new Error(meddelande);
    }
  }

  andraBeskrivning(beskrivning) {
    Fordon.valideraBeskrivning(beskrivning);
    this.#beskrivning = beskrivning;
  }

  static valideraMiljoklass(miljoklass) {
    if (!['El', 'Hybrid', 'Övrig'].includes(miljoklass)) {
      throw new Regelfel('F24', { miljoklass },
        `Ogiltig miljöklass: "${String(miljoklass)}". Välj El, Hybrid eller Övrig.`);
    }
  }

  andraMiljoklass(miljoklass) {
    Fordon.valideraMiljoklass(miljoklass);
    this.#miljoklass = miljoklass;
  }
}
