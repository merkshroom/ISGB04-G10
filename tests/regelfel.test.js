import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { File } from 'node:buffer';
import { expect, test } from 'vitest';
import { Regelfel } from '../model/Regelfel.js';
import { Zontyp } from '../model/zontyper.js';
import { Status } from '../model/Status.js';
import { Filhanterare, FilformatFel } from '../storage/Filhanterare.js';
import { skapaRakneexempel } from './rakneexempel.js';

function systemData(system) {
  return {
    zoner: system.zoner.map((z) => [z.kod, z.gatunamn, z.zontyp.kod]),
    fordon: system.fordon.map((f) => [f.regnr, f.beskrivning]),
    tillfallen: system.tillfallen.map((p) => [
      p.nr, p.fordon.regnr, p.zon.kod, p.start, p.slut, p.avgift, p.status,
    ]),
  };
}

function fangaFel(anrop) {
  try {
    anrop();
  } catch (fel) {
    return fel;
  }
  throw new Error('Det förväntade undantaget kastades inte.');
}

function kontrolleraRegelfel(system, anrop, kod, varden) {
  const fore = systemData(system);
  const referenser = {
    zoner: system.zoner, fordon: system.fordon, tillfallen: system.tillfallen,
  };
  const fel = fangaFel(anrop);
  expect(fel).toBeInstanceOf(Regelfel);
  expect(fel.kod).toBe(kod);
  expect(fel.varden).toEqual(varden);
  expect(systemData(system)).toEqual(fore);
  for (const namn of ['zoner', 'fordon', 'tillfallen']) {
    system[namn].forEach((objekt, index) => expect(objekt).toBe(referenser[namn][index]));
  }
}

test('test_AK6_2_regelfel_klass', () => {
  const fel = new Regelfel('F01', { regnr: 'EEE 555' }, 'Fordonet EEE 555 finns inte.');
  expect(fel).toBeInstanceOf(Error);
  expect(fel).toBeInstanceOf(Regelfel);
  expect(fel.kod).toBe('F01');
  expect(fel.varden).toEqual({ regnr: 'EEE 555' });
  expect(fel.message).toBe('Fordonet EEE 555 finns inte.');
  const filfel = new FilformatFel(19, 'Duplicerat tillfällesnummer: 1.');
  expect(filfel).toBeInstanceOf(Regelfel);
  expect(filfel.kod).toBe('F08');
  expect(filfel.varden).toEqual({ rad: 19, orsak: 'Duplicerat tillfällesnummer: 1.' });
  expect(filfel.rad).toBe(19);
  expect(filfel.orsak).toBe('Duplicerat tillfällesnummer: 1.');
});

test('test_AK6_2_fordon_saknas', () => {
  const system = skapaRakneexempel();
  kontrolleraRegelfel(system,
    () => system.starta('eee555', 'A1', '2026-11-26 10:00'), 'F01', { regnr: 'EEE 555' });
  kontrolleraRegelfel(system,
    () => system.listaTillfallen('EEE 555'), 'F01', { regnr: 'EEE 555' });
  expect(system.tillfallen).toHaveLength(8);
  expect(system.zoner).toHaveLength(3);
  expect(system.fordon).toHaveLength(4);
  expect(system.starta('BBB 222', 'A1', '2026-11-26 10:00').nr).toBe(9);
});

test('test_AK6_2_sluttid_fore_starttid', () => {
  const system = skapaRakneexempel();
  kontrolleraRegelfel(system, () => system.avsluta(7, '2026-11-26 07:00'),
    'F02', { starttid: '2026-11-26 07:30' });
  expect(system.hamtaTillfalle(7)).toMatchObject({
    status: Status.PAGAENDE, slut: null, avgift: null,
  });
  kontrolleraRegelfel(system, () => system.andraSluttid(4, '2026-11-24 17:00'),
    'F02', { starttid: '2026-11-24 18:00' });
});

test('test_AK6_2_zon_saknas', () => {
  const system = skapaRakneexempel();
  for (const anrop of [
    () => system.starta('BBB 222', 'a9', '2026-11-26 10:00'),
    () => system.andraZon('A9', 'Torggatan'),
    () => system.taBortZon('A9'),
  ]) {
    kontrolleraRegelfel(system, anrop, 'F03', { zonkod: 'A9' });
  }
});

test('test_AK1_3_tomt_falt', () => {
  const system = skapaRakneexempel();
  const fall = [
    [() => system.laggTillZon('', 'Torggatan', 'A'), 'zonkod'],
    [() => system.laggTillZon('C3', '', 'A'), 'gatunamn'],
    [() => system.laggTillZon('C3', '   ', 'A'), 'gatunamn'],
    [() => system.laggTillFordon('', 'Grön Saab'), 'regnr'],
    [() => system.laggTillFordon('EEE 555', '   '), 'beskrivning'],
    [() => system.starta('BBB 222', 'A1', ' 10:00'), 'datum'],
    [() => system.avsluta(7, '2026-11-26 '), 'klockslag'],
    [() => system.dygnsrapport(''), 'datum'],
  ];
  for (const [anrop, falt] of fall) {
    kontrolleraRegelfel(system, anrop, 'F20', { falt });
  }
  kontrolleraRegelfel(system, () => system.laggTillZon('   ', 'Torggatan', 'A'),
    'F22', { zonkod: '   ' });
  kontrolleraRegelfel(system, () => system.laggTillZon('C3', 'Torggatan', ''),
    'F20', { falt: 'zontyp' });
});

test('test_AK1_3_datum_och_klockslag', () => {
  const system = skapaRakneexempel();
  const fall = [
    [() => system.starta('BBB 222', 'A1', '24/11 10:00'), 'F18', { datum: '24/11' }],
    [() => system.starta('BBB 222', 'A1', '2026-02-30 10:00'), 'F18', { datum: '2026-02-30' }],
    [() => system.avsluta(7, '2026-11-26 9.15'), 'F19', { klockslag: '9.15' }],
    [() => system.avsluta(7, '2026-11-26 10:60'), 'F19', { klockslag: '10:60' }],
    [() => system.dygnsrapport('24/11'), 'F18', { datum: '24/11' }],
  ];
  for (const [anrop, kod, varden] of fall) {
    kontrolleraRegelfel(system, anrop, kod, varden);
  }
  expect(system.hamtaTillfalle(7).status).toBe(Status.PAGAENDE);
});

test('test_AK1_3_format_regnr_zonkod', () => {
  const system = skapaRakneexempel();
  for (const anrop of [
    () => system.laggTillFordon('ABC 12D', 'Grön Saab'),
    () => system.starta('ABC 12D', 'A1', '2026-11-26 10:00'),
  ]) {
    kontrolleraRegelfel(system, anrop, 'F07', { regnr: 'ABC 12D' });
  }
  kontrolleraRegelfel(system, () => system.laggTillZon('A-1', 'Torggatan', 'A'),
    'F22', { zonkod: 'A-1' });
  kontrolleraRegelfel(system, () => system.starta('BBB 222', 'a-1', '2026-11-26 10:00'),
    'F22', { zonkod: 'a-1' });
});

test('test_AK1_1_semikolon', () => {
  const system = skapaRakneexempel();
  const fall = [
    [() => system.laggTillZon('C3', 'Torg;gatan', 'A'), 'gatunamn'],
    [() => system.andraZon('A1', 'Torg;gatan'), 'gatunamn'],
    [() => system.laggTillFordon('EEE 555', 'Grön;Saab'), 'beskrivning'],
    [() => system.andraFordon('AAA 111', 'Röd;Volvo'), 'beskrivning'],
  ];
  for (const [anrop, falt] of fall) {
    kontrolleraRegelfel(system, anrop, 'F23', { falt });
  }
  expect(system.hamtaZon('A1').gatunamn).toBe('Torggatan');
  expect(system.hamtaFordon('AAA 111').beskrivning).toBe('Röd Volvo');
});

test('test_AK2_1_dubbletter', () => {
  const system = skapaRakneexempel();
  kontrolleraRegelfel(system, () => system.laggTillZon('a1', 'Nygatan', 'B'),
    'F09', { zonkod: 'A1' });
  kontrolleraRegelfel(system, () => system.laggTillFordon('aaa111', 'Grön Saab'),
    'F10', { regnr: 'AAA 111' });
  expect(system.zoner).toHaveLength(3);
  expect(system.fordon).toHaveLength(4);
  expect(system.hamtaZon('A1')).toMatchObject({ gatunamn: 'Torggatan' });
  expect(system.hamtaZon('A1').zontyp.kod).toBe('A');
});

test('test_AK2_2_borttagning_felkod', () => {
  const system = skapaRakneexempel();
  const fall = [
    [() => system.taBortZon('A1'), 'F11', { zonkod: 'A1' }],
    [() => system.taBortZon('b2'), 'F11', { zonkod: 'B2' }],
    [() => system.taBortFordon('AAA 111'), 'F12', { regnr: 'AAA 111' }],
    [() => system.taBortFordon('ddd444'), 'F12', { regnr: 'DDD 444' }],
  ];
  for (const [anrop, kod, varden] of fall) {
    kontrolleraRegelfel(system, anrop, kod, varden);
  }
});

test('test_AK1_2_statusfel_avslut_betalning', () => {
  const system = skapaRakneexempel();
  const fall = [
    [() => system.registreraBetalning(7), 'F04', 7],
    [() => system.avsluta(1, '2026-11-24 13:00'), 'F05', 1],
    [() => system.avsluta(3, '2026-11-25 02:00'), 'F16', 3],
    [() => system.registreraBetalning(1), 'F17', 1],
  ];
  for (const [anrop, kod, nr] of fall) {
    kontrolleraRegelfel(system, anrop, kod, { nr });
  }
});

test('test_AK1_1_statusfel_andring', () => {
  const system = skapaRakneexempel();
  const fall = [
    [() => system.andraStarttid(1, '2026-11-24 09:00'), 'F13', 1],
    [() => system.andraSluttid(1, '2026-11-24 13:00'), 'F13', 1],
    [() => system.andraStarttid(3, '2026-11-24 22:00'), 'F14', 3],
    [() => system.andraSluttid(7, '2026-11-26 12:00'), 'F15', 7],
  ];
  for (const [anrop, kod, nr] of fall) {
    kontrolleraRegelfel(system, anrop, kod, { nr });
  }
});

test('test_AK2_3_andra_pagaende_felkod', () => {
  const system = skapaRakneexempel();
  kontrolleraRegelfel(system, () => system.starta('aaa111', 'B2', '2026-11-26 10:00'),
    'F06', { regnr: 'AAA 111', nr: 7 });
  expect(system.tillfallen).toHaveLength(8);
  expect(system.starta('BBB 222', 'A1', '2026-11-26 10:00').nr).toBe(9);
});

test('test_AK5_2_filformatfel_kod', async () => {
  const system = skapaRakneexempel();
  const fore = systemData(system);
  const referenser = {
    zoner: system.zoner, fordon: system.fordon, tillfallen: system.tillfallen,
  };
  const rader = readFileSync(resolve('docs/exempel/rakneexempel.txt'), 'utf8').split('\n');
  rader[18] = rader[18].replace(/^8;/, '1;');
  const fil = new File([rader.join('\n')], 'parkering.txt', { lastModified: 0 });
  const resultat = (async () => {
    const data = await new Filhanterare().oppna(fil);
    system.ersattData(data);
  })();
  await expect(resultat).rejects.toBeInstanceOf(Regelfel);
  await expect(resultat).rejects.toBeInstanceOf(FilformatFel);
  await expect(resultat).rejects.toMatchObject({
    kod: 'F08', varden: { rad: 19, orsak: 'Duplicerat tillfällesnummer: 1.' },
  });
  expect(systemData(system)).toEqual(fore);
  for (const namn of ['zoner', 'fordon', 'tillfallen']) {
    system[namn].forEach((objekt, index) => expect(objekt).toBe(referenser[namn][index]));
  }
});

test('test_AK6_2_felordning', () => {
  const system = skapaRakneexempel();
  const fall = [
    [() => system.starta('EEE 555', 'A1', '2026-13-01 10:00'), 'F18', { datum: '2026-13-01' }],
    [() => system.starta('EEE 555', 'A-1', '2026-11-26 10:00'), 'F22', { zonkod: 'A-1' }],
    [() => system.starta('EEE 555', 'A9', '2026-11-26 10:00'), 'F01', { regnr: 'EEE 555' }],
    [() => system.avsluta(1, '24/11 13:00'), 'F18', { datum: '24/11' }],
  ];
  for (const [anrop, kod, varden] of fall) {
    kontrolleraRegelfel(system, anrop, kod, varden);
  }
});

test('test_AK6_2_programfel_ej_regelfel', () => {
  for (const [kod, minuter] of [['A', 0], ['B', 1441]]) {
    const fel = fangaFel(() => Zontyp.skapa(kod).dygnsavgift(minuter));
    expect(fel).toBeInstanceOf(Error);
    expect(fel).not.toBeInstanceOf(Regelfel);
    expect(fel).not.toHaveProperty('kod');
  }
});
