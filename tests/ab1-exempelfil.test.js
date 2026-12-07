import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { File } from 'node:buffer';
import { expect, test } from 'vitest';
import { Filhanterare } from '../storage/Filhanterare.js';
import { Parkeringssystem } from '../logic/Parkeringssystem.js';
import { Tidpunkt } from '../model/Tidpunkt.js';

async function oppnaSystem(text) {
  const fil = new File([text], 'parkering.txt', { type: 'text/plain', lastModified: 0 });
  const data = await new Filhanterare().oppna(fil);
  expect(data.version).toBe(2);
  const system = new Parkeringssystem();
  system.ersattData(data);
  return system;
}

function kontrolleraExemplet(system) {
  const zon = system.hamtaZon('L1');
  expect([zon.gatunamn, zon.zontyp.kod]).toEqual(['Hamngatan', 'LADD']);
  expect(system.fordon.map((f) => [f.regnr, f.miljoklass])).toEqual([
    ['AAA 111', 'Övrig'], ['BBB 222', 'Övrig'], ['CCC 333', 'Övrig'], ['DDD 444', 'El'],
  ]);
  expect(system.tillfallen.map((p) => p.avgift)).toEqual([40, 160, 30, 90, 40, 30, null, 30, 15, 100]);
  expect([9, 10].map((nr) => system.hamtaTillfalle(nr)).map((p) => [
    p.fordon.regnr, p.zon.kod, Tidpunkt.formateraTidpunkt(p.start), Tidpunkt.formateraTidpunkt(p.slut),
  ])).toEqual([
    ['DDD 444', 'L1', '2026-11-27 08:00', '2026-11-27 10:00'],
    ['BBB 222', 'L1', '2026-11-27 08:00', '2026-11-27 13:00'],
  ]);
  // De sparade avgifterna ska vara de som reglerna ger, inte bara de som står i filen.
  for (const p of system.tillfallen.filter((tillfalle) => tillfalle.slut !== null)) {
    expect(p.beraknaAvgift(p.slut)).toBe(p.avgift);
  }
  const rapport = system.dygnsrapport('2026-11-24');
  expect(rapport.tillfallen.map((p) => p.nr)).toEqual([2, 1, 5, 8]);
  expect(rapport.summa).toBe(270);
}

test('test_AK10_c_exempelfil_AB1', async () => {
  const system = await oppnaSystem(readFileSync(resolve('docs/exempel/rakneexempel-ab1.txt'), 'utf8'));
  kontrolleraExemplet(system);
  const sparad = new Filhanterare().spara({
    zoner: system.zoner, fordon: system.fordon, tillfallen: system.tillfallen,
  });
  kontrolleraExemplet(await oppnaSystem(sparad));
});
