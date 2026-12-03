export class Regelfel extends Error {
  constructor(kod, varden, meddelande) {
    super(meddelande);
    this.kod = kod;
    this.varden = varden;
  }
}
