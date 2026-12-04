import { expect, test } from 'vitest';
import { skapaRakneexempel } from './rakneexempel.js';

function lasData(system) {
  return {
    zoner: system.zoner.map((zon) => ({
      referens: zon, kod: zon.kod, gatunamn: zon.gatunamn, zontyp: zon.zontyp,
      zontypkod: zon.zontyp.kod,
    })),
    fordon: system.fordon.map((fordon) => ({
      referens: fordon, regnr: fordon.regnr, beskrivning: fordon.beskrivning,
    })),
    tillfallen: system.tillfallen.map((tillfalle) => ({
      referens: tillfalle, nr: tillfalle.nr, fordon: tillfalle.fordon, zon: tillfalle.zon,
      start: tillfalle.start.getTime(), slut: tillfalle.slut?.getTime() ?? null,
      avgift: tillfalle.avgift, status: tillfalle.status,
    })),
  };
}

function kontrolleraLista(system, forvantade) {
  const fore = lasData(system);
  const resultat = system.obetaldaAvgifter();
  expect(resultat).toHaveLength(forvantade.length);
  for (const [index, [regnr, nummer, summa]] of forvantade.entries()) {
    const rad = resultat[index];
    expect(Object.keys(rad).sort()).toEqual(['fordon', 'summa', 'tillfallen']);
    expect(rad.fordon).toBe(system.hamtaFordon(regnr));
    expect(rad.tillfallen.map((tillfalle) => tillfalle.nr)).toEqual(nummer);
    for (const [position, nr] of nummer.entries()) {
      expect(rad.tillfallen[position]).toBe(system.hamtaTillfalle(nr));
    }
    expect(rad.summa).toBe(summa);
  }
  expect(lasData(system)).toEqual(fore);
}

test('test_AK8_1_obetalda_avgifter', () => {
  const system = skapaRakneexempel();
  kontrolleraLista(system, [
    ['DDD 444', [4], 90],
    ['CCC 333', [3, 6], 70],
  ]);
});

test('test_AK8_2_efter_betalning', () => {
  const system = skapaRakneexempel();
  system.registreraBetalning(4);
  kontrolleraLista(system, [['CCC 333', [3, 6], 70]]);
  system.registreraBetalning(3);
  kontrolleraLista(system, [['CCC 333', [6], 30]]);
});

test('test_AK8_1_tom_lista_och_sortering', () => {
  const system = skapaRakneexempel();
  for (const nr of [3, 4, 6]) system.registreraBetalning(nr);
  kontrolleraLista(system, []);

  const nyttSystem = skapaRakneexempel();
  nyttSystem.avsluta(7, '2026-11-26 09:30');
  nyttSystem.registreraBetalning(4);
  nyttSystem.registreraBetalning(6);
  kontrolleraLista(nyttSystem, [
    ['AAA 111', [7], 40],
    ['CCC 333', [3], 40],
  ]);
});
