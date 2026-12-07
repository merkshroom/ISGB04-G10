import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { File } from 'node:buffer';
import { expect, test } from 'vitest';
import { Fordon } from '../model/Fordon.js';
import { Status } from '../model/Status.js';
import { Tidpunkt } from '../model/Tidpunkt.js';
import { Regelfel } from '../model/Regelfel.js';
import { Parkeringssystem } from '../logic/Parkeringssystem.js';
import { Filhanterare } from '../storage/Filhanterare.js';
import { skapaRakneexempel } from './rakneexempel.js';

function tillfallesdata(system) {
  return system.tillfallen.map((p) => [
    p.nr, p.fordon, p.zon, p.start.getTime(), p.slut?.getTime() ?? null, p.status, p.avgift,
  ]);
}

function systemdata(system) {
  return {
    zoner: system.zoner.map((z) => [z, z.kod, z.gatunamn, z.zontyp]),
    fordon: system.fordon.map((f) => [f, f.regnr, f.beskrivning, f.miljoklass]),
    tillfallen: tillfallesdata(system),
  };
}

function kontrolleraF24(anrop) {
  let fel;
  try { anrop(); } catch (kastat) { fel = kastat; }
  expect(fel).toBeInstanceOf(Regelfel);
  expect(fel.kod).toBe('F24');
  expect(fel.varden).toEqual({ miljoklass: 'Grön' });
}

test('test_AK10_c_miljoklass', async () => {
  const system = new Parkeringssystem();
  const text = readFileSync(resolve('docs/exempel/rakneexempel.txt'), 'utf8');
  const fil = new File([text], 'rakneexempel.txt', { type: 'text/plain', lastModified: 0 });
  system.ersattData(await new Filhanterare().oppna(fil));
  expect(system.hamtaTillfalle(4)).toMatchObject({ avgift: 90, status: Status.AVSLUTAT });
  expect(system.hamtaFordon('DDD 444').miljoklass).toBe('Övrig');
  system.laggTillZon('L1', 'Laddgatan', 'LADD');
  const nio = system.starta('DDD 444', 'L1', '2026-11-27 08:00');
  system.avsluta(nio.nr, '2026-11-27 09:00');
  expect(nio).toMatchObject({ nr: 9, avgift: 15, status: Status.AVSLUTAT });
  const fore = tillfallesdata(system);
  system.andraFordon('DDD 444', 'Blå skåpbil', 'El');
  expect(system.hamtaFordon('DDD 444')).toMatchObject({ miljoklass: 'El', beskrivning: 'Blå skåpbil' });
  expect(tillfallesdata(system)).toEqual(fore);
  const tio = system.starta('DDD 444', 'BO', '2026-11-27 10:00');
  system.avsluta(tio.nr, '2026-11-27 12:00');
  expect(tio).toMatchObject({ nr: 10, avgift: 30 });
  const elva = system.starta('DDD 444', 'L1', '2026-11-27 13:00');
  system.avsluta(elva.nr, '2026-11-27 15:00');
  expect(elva).toMatchObject({ nr: 11, avgift: 15 });
  const hybrid = system.laggTillFordon('EEE 555', 'Grön Saab', 'Hybrid');
  expect(hybrid.miljoklass).toBe('Hybrid');
  for (const [regnr, nr] of [['EEE 555', 12], ['BBB 222', 13]]) {
    const p = system.starta(regnr, 'L1', '2026-11-27 13:00');
    system.avsluta(p.nr, '2026-11-27 15:00');
    expect(p).toMatchObject({ nr, avgift: 30 });
  }
});

test('test_AK10_c_miljoklasser_och_standard', () => {
  expect(new Fordon('EEE 555', 'Grön Saab').miljoklass).toBe('Övrig');
  for (const klass of ['El', 'Hybrid', 'Övrig']) {
    expect(new Fordon('EEE 555', 'Grön Saab', klass).miljoklass).toBe(klass);
  }
  const system = skapaRakneexempel();
  const fordon = system.laggTillFordon('EEE 555', 'Grön Saab');
  expect(fordon.miljoklass).toBe('Övrig');
  expect(system.fordon).toHaveLength(5);
  system.andraFordon('EEE 555', 'Grön Saab', 'Hybrid');
  expect(fordon).toMatchObject({ miljoklass: 'Hybrid', beskrivning: 'Grön Saab' });
  system.andraFordon('EEE 555', 'Grön kombi');
  expect(fordon).toMatchObject({ miljoklass: 'Hybrid', beskrivning: 'Grön kombi' });
});

test('test_AK10_c_F24_ogiltig_miljoklass', () => {
  kontrolleraF24(() => new Fordon('EEE 555', 'Grön Saab', 'Grön'));
  const system = skapaRakneexempel();
  const fore = systemdata(system);
  for (const anrop of [
    () => system.laggTillFordon('EEE 555', 'Grön Saab', 'Grön'),
    () => system.andraFordon('DDD 444', 'Blå buss', 'Grön'),
    () => system.hamtaFordon('DDD 444').andraMiljoklass('Grön'),
  ]) {
    kontrolleraF24(anrop);
    expect(systemdata(system)).toEqual(fore);
    expect(system.fordon).toHaveLength(4);
    expect(() => system.hamtaFordon('EEE 555')).toThrow();
    expect(system.hamtaFordon('DDD 444')).toMatchObject({ beskrivning: 'Blå skåpbil', miljoklass: 'Övrig' });
  }
});

test('test_AK10_c_BB8_byte_av_miljoklass', () => {
  const system = skapaRakneexempel();
  const ursprungliga = tillfallesdata(system);
  system.laggTillZon('L1', 'Laddgatan', 'LADD');
  const nio = system.starta('DDD 444', 'L1', '2026-11-27 10:00');
  system.andraFordon('DDD 444', 'Blå skåpbil', 'El');
  system.avsluta(nio.nr, '2026-11-27 12:00');
  expect(nio).toMatchObject({ nr: 9, avgift: 15, status: Status.AVSLUTAT });
  expect(tillfallesdata(system).slice(0, 8)).toEqual(ursprungliga);
  const tio = system.starta('BBB 222', 'L1', '2026-11-27 08:00');
  system.avsluta(tio.nr, '2026-11-27 10:00');
  system.registreraBetalning(tio.nr);
  expect(tio).toMatchObject({ nr: 10, avgift: 30, status: Status.BETALT });
  system.andraFordon('BBB 222', 'Vit Saab', 'El');
  expect(tio).toMatchObject({ nr: 10, avgift: 30, status: Status.BETALT });
  expect(tillfallesdata(system).slice(0, 8)).toEqual(ursprungliga);
  system.andraFordon('DDD 444', 'Blå skåpbil', 'Övrig');
  expect(nio).toMatchObject({ nr: 9, avgift: 15, status: Status.AVSLUTAT });
  expect(tillfallesdata(system).slice(0, 8)).toEqual(ursprungliga);
});

test('test_AK10_c_andrad_sluttid_aktuell_miljoklass', () => {
  const system = skapaRakneexempel();
  system.laggTillZon('L1', 'Laddgatan', 'LADD');
  const nio = system.starta('DDD 444', 'L1', '2026-11-27 10:00');
  system.avsluta(nio.nr, '2026-11-27 12:00');
  expect(nio).toMatchObject({ nr: 9, avgift: 30, status: Status.AVSLUTAT });
  system.andraFordon('DDD 444', 'Blå skåpbil', 'El');
  expect(nio.avgift).toBe(30);
  system.andraSluttid(nio.nr, '2026-11-27 13:00');
  expect(nio).toMatchObject({
    slut: Tidpunkt.tolkaTidpunkt('2026-11-27 13:00'), avgift: 23, status: Status.AVSLUTAT,
  });
});

test('test_AK8_1_AK10_a_lika_summa_sortering', () => {
  const system = skapaRakneexempel();
  system.avsluta(7, '2026-11-26 09:00');
  expect(system.hamtaTillfalle(7).avgift).toBe(30);
  system.registreraBetalning(4);
  system.registreraBetalning(6);
  const fore = systemdata(system);
  const resultat = system.obetaldaAvgifter();
  expect(resultat).toHaveLength(2);
  expect(resultat.map((rad) => [rad.fordon.regnr, rad.tillfallen.map((p) => p.nr), rad.summa]))
    .toEqual([['AAA 111', [7], 30], ['CCC 333', [3], 30]]);
  expect(resultat[0].fordon).toBe(system.hamtaFordon('AAA 111'));
  expect(resultat[1].fordon).toBe(system.hamtaFordon('CCC 333'));
  expect(resultat[0].tillfallen[0]).toBe(system.hamtaTillfalle(7));
  expect(resultat[1].tillfallen[0]).toBe(system.hamtaTillfalle(3));
  expect(systemdata(system)).toEqual(fore);
});
