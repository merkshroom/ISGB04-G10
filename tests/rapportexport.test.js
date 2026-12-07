import { expect, test } from 'vitest';
import { skapaRakneexempel } from './rakneexempel.js';

function lasTillfallen(tillfallen) {
  return tillfallen.map((tillfalle) => ({
    referens: tillfalle, nr: tillfalle.nr, fordon: tillfalle.fordon, zon: tillfalle.zon,
    start: tillfalle.start.getTime(), slut: tillfalle.slut?.getTime() ?? null,
    avgift: tillfalle.avgift, status: tillfalle.status,
  }));
}

async function kontrolleraCsv(datum, forvantadText) {
  const system = skapaRakneexempel();
  const rapport = system.dygnsrapport(datum);
  const tillfallenFore = lasTillfallen(system.tillfallen);
  const rapportFore = { tillfallen: lasTillfallen(rapport.tillfallen), summa: rapport.summa };
  const { Rapportexport } = await import('../storage/Rapportexport.js');

  expect(Rapportexport.csv(datum, rapport)).toBe(forvantadText);
  expect(lasTillfallen(system.tillfallen)).toEqual(tillfallenFore);
  expect({ tillfallen: lasTillfallen(rapport.tillfallen), summa: rapport.summa }).toEqual(rapportFore);
}

test('test_AK9_1_export_csv', async () => {
  await kontrolleraCsv('2026-11-24',
    '\uFEFFPlac;Fordon;Zon;Start;Slut;Avgift\r\n'
    + '1;BBB 222;A1;2026-11-24 09:15;2026-11-24 20:45;160\r\n'
    + '2;AAA 111;A1;2026-11-24 10:00;2026-11-24 12:00;40\r\n'
    + '3;AAA 111;B2;2026-11-24 13:00;2026-11-24 17:00;40\r\n'
    + '4;CCC 333;A1;2026-11-24 07:00;2026-11-24 08:10;30\r\n'
    + 'Summa;;;;;270\r\n');
});

test('test_AK9_1_export_flera_dygn', async () => {
  await kontrolleraCsv('2026-11-26',
    '\uFEFFPlac;Fordon;Zon;Start;Slut;Avgift\r\n'
    + '1;DDD 444;BO;2026-11-24 18:00;2026-11-26 09:00;90\r\n'
    + '2;CCC 333;BO;2026-11-25 23:00;2026-11-26 00:00;30\r\n'
    + 'Summa;;;;;120\r\n');
});

test('test_AK9_1_export_tom_rapport', async () => {
  await kontrolleraCsv('2026-11-27',
    '\uFEFFPlac;Fordon;Zon;Start;Slut;Avgift\r\n'
    + 'Summa;;;;;0\r\n');
});
