import { expect, test } from 'vitest';
import { Zontyp } from '../model/zontyper.js';
import { Zon } from '../model/Zon.js';
import { Fordon } from '../model/Fordon.js';
import { Parkeringstillfalle } from '../model/Parkeringstillfalle.js';
import { Tidpunkt } from '../model/Tidpunkt.js';
import { Status } from '../model/Status.js';
import { skapaRakneexempel } from './rakneexempel.js';

function skapaTillfalle(fordon, kod, start) {
  const zonkod = { LADD: 'L1', A: 'A1', B: 'B2', BOENDE: 'BO' }[kod];
  const zon = new Zon(zonkod, 'Laddgatan', Zontyp.skapa(kod));
  return new Parkeringstillfalle(1, fordon, zon, Tidpunkt.tolkaTidpunkt(start));
}

function avgift(tillfalle, sluttid) {
  return tillfalle.beraknaAvgift(Tidpunkt.tolkaTidpunkt(sluttid));
}

test('test_AK10_a_laddzon_per_dygn', () => {
  const system = skapaRakneexempel();
  system.laggTillZon('L1', 'Laddgatan', 'LADD');
  const p = system.starta('BBB 222', 'L1', '2026-11-24 22:00');
  system.avsluta(p.nr, '2026-11-25 03:00');
  expect(p).toMatchObject({ avgift: 75, status: Status.AVSLUTAT });
  expect(p.fordon.miljoklass).toBe('Övrig');
});

test('test_AK10_a_laddzon_dygnstak', () => {
  const system = skapaRakneexempel();
  system.laggTillZon('L1', 'Laddgatan', 'LADD');
  const forsta = system.starta('BBB 222', 'L1', '2026-11-24 08:00');
  system.avsluta(forsta.nr, '2026-11-24 20:00');
  expect(forsta.avgift).toBe(300);
  expect(forsta.fordon.miljoklass).toBe('Övrig');
  const andra = system.starta('DDD 444', 'L1', '2026-11-24 08:00');
  system.avsluta(andra.nr, '2026-11-25 20:00');
  expect(andra.avgift).toBe(600);
  expect(andra.fordon.miljoklass).toBe('Övrig');
});

test('test_AK10_a_halvtimmar_A_och_B', () => {
  const minuter = [1, 30, 31, 60, 61];
  expect(minuter.map((minut) => Zontyp.skapa('A').dygnsavgift(minut))).toEqual([10, 10, 20, 20, 30]);
  expect(minuter.map((minut) => Zontyp.skapa('B').dygnsavgift(minut))).toEqual([5, 5, 10, 10, 15]);
});

test('test_AK10_a_laddzon_halvtimmar_och_tak', () => {
  const zontyp = Zontyp.skapa('LADD');
  expect(zontyp.kod).toBe('LADD');
  expect([30, 239, 240, 241, 270].map((minut) => zontyp.dygnsavgift(minut)))
    .toEqual([7.5, 60, 60, 80, 80]);
  expect([570, 571, 600, 1440].map((minut) => zontyp.dygnsavgift(minut)))
    .toEqual([280, 300, 300, 300]);
  for (const minut of [0, 1441, 90.5]) expect(() => zontyp.dygnsavgift(minut)).toThrow();
});

test('test_AK10_c_rabatt_bara_i_laddzon', () => {
  for (const [regnr, beskrivning, klass, kort, lang] of [
    ['EEE 555', 'Grön Saab', 'El', 4, 15],
    ['FFF 666', 'Gul Fiat', 'Hybrid', 8, 30],
    ['GGG 777', 'Svart Audi', 'Övrig', 8, 30],
  ]) {
    const fordon = new Fordon(regnr, beskrivning, klass);
    const p = skapaTillfalle(fordon, 'LADD', '2026-11-27 10:00');
    expect(avgift(p, '2026-11-27 10:30')).toBe(kort);
    expect(avgift(p, '2026-11-27 12:00')).toBe(lang);
  }
  const elbil = new Fordon('EEE 555', 'Grön Saab', 'El');
  for (const [kod, belopp] of [['A', 40], ['B', 20], ['BOENDE', 30]]) {
    const p = skapaTillfalle(elbil, kod, '2026-11-27 10:00');
    expect(avgift(p, '2026-11-27 12:00')).toBe(belopp);
  }
});

test('test_AK10_a_avrundning_per_dygn', () => {
  for (const [regnr, beskrivning, klass, tvaDygn, ettDygn] of [
    ['EEE 555', 'Grön Saab', 'El', 8, 4], ['GGG 777', 'Svart Audi', 'Övrig', 16, 8],
  ]) {
    const p = skapaTillfalle(new Fordon(regnr, beskrivning, klass), 'LADD', '2026-11-27 23:30');
    expect(avgift(p, '2026-11-28 00:30')).toBe(tvaDygn);
    expect(avgift(p, '2026-11-28 00:00')).toBe(ettDygn);
    expect(avgift(p, '2026-11-27 23:30')).toBe(0);
  }
});

test('test_AK10_c_el_vid_taket', () => {
  const elbil = new Fordon('EEE 555', 'Grön Saab', 'El');
  const ovrig = new Fordon('GGG 777', 'Svart Audi', 'Övrig');
  const el = skapaTillfalle(elbil, 'LADD', '2026-11-27 08:00');
  expect(avgift(el, '2026-11-27 20:00')).toBe(150);
  expect(avgift(el, '2026-11-28 20:00')).toBe(300);
  const p = skapaTillfalle(ovrig, 'LADD', '2026-11-27 08:00');
  expect(avgift(p, '2026-11-27 20:00')).toBe(300);
  expect(avgift(p, '2026-11-28 20:00')).toBe(600);
});
