import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { File } from 'node:buffer';
import { expect, test } from 'vitest';
import { Filhanterare, FilformatFel } from '../storage/Filhanterare.js';
import { Parkeringssystem } from '../logic/Parkeringssystem.js';
import { Status } from '../model/Status.js';
import { Tidpunkt } from '../model/Tidpunkt.js';
import { skapaRakneexempel } from './rakneexempel.js';

function exempeltext(version = 1) {
  const namn = version === 1 ? 'rakneexempel.txt' : 'rakneexempel-v2.txt';
  return readFileSync(resolve('docs/exempel', namn), 'utf8');
}

function oppnaText(text) {
  const fil = new File([text], 'parkering.txt', { type: 'text/plain', lastModified: 0 });
  return new Filhanterare().oppna(fil);
}

async function migrera(data) {
  const modul = '../logic/Filmigrering.js';
  const { migreraVersion1 } = await import(modul);
  return migreraVersion1(data);
}

async function oppnaVersion1(system, text = exempeltext()) {
  const data = await oppnaText(text);
  system.ersattData(await migrera(data));
}

function samlingar(system) {
  return { zoner: system.zoner, fordon: system.fordon, tillfallen: system.tillfallen };
}

function faltdata(data) {
  return {
    zoner: data.zoner.map((z) => [z.kod, z.gatunamn, z.zontyp.kod]),
    fordon: data.fordon.map((f) => [f.regnr, f.beskrivning, f.miljoklass]),
    tillfallen: data.tillfallen.map((p) => [
      p.nr, p.fordon.regnr, p.zon.kod, p.start.getTime(), p.slut?.getTime() ?? null,
      p.status, p.avgift,
    ]),
  };
}

function kontrolleraReferenser(system) {
  for (const p of system.tillfallen) {
    expect(p.fordon).toBe(system.hamtaFordon(p.fordon.regnr));
    expect(p.zon).toBe(system.hamtaZon(p.zon.kod));
  }
}

function kontrolleraAvgifter(system, avgifter) {
  expect(system.tillfallen.map((p) => p.avgift)).toEqual(avgifter);
  expect(system.tillfallen.map((p) => p.status)).toEqual([
    Status.BETALT, Status.BETALT, Status.AVSLUTAT, Status.AVSLUTAT,
    Status.BETALT, Status.AVSLUTAT, Status.PAGAENDE, Status.BETALT,
    ...avgifter.slice(8).map(() => Status.AVSLUTAT),
  ]);
  expect(system.hamtaTillfalle(7)).toMatchObject({ slut: null, avgift: null });
}

function andraRad(text, rad, andring) {
  const rader = text.split(/\r?\n/);
  rader[rad - 1] = andring(rader[rad - 1]);
  return rader.join('\n');
}

function rapportdata(rapport) {
  return {
    tillfallen: rapport.tillfallen.map((p) => [
      p.nr, p.fordon.regnr, p.zon.kod, Tidpunkt.formateraTidpunkt(p.start),
      Tidpunkt.formateraTidpunkt(p.slut), p.avgift,
    ]),
    summa: rapport.summa,
  };
}

test('test_AK10_b_version1_nya_regler', async () => {
  const system = new Parkeringssystem();
  const data = await oppnaText(exempeltext());
  expect(data.version).toBe(1);
  expect(data.tillfallen.filter((p) => [3, 8].includes(p.nr)).map((p) => p.avgift))
    .toEqual([40, 40]);
  const fore = faltdata(data);
  const migrerade = await migrera(data);
  expect(faltdata(data)).toEqual(fore);
  expect(system.tillfallen).toEqual([]);
  system.ersattData(migrerade);
  expect(faltdata(system)).toEqual(faltdata(skapaRakneexempel()));
  expect(system.fordon.map((f) => f.miljoklass)).toEqual(['Övrig', 'Övrig', 'Övrig', 'Övrig']);
  kontrolleraAvgifter(system, [40, 160, 30, 90, 40, 30, null, 30]);
  kontrolleraReferenser(system);
});

test('test_AK10_c_rundresa_ny_version', async () => {
  const system = new Parkeringssystem();
  await oppnaVersion1(system);
  system.laggTillZon('L1', 'Laddgatan', 'LADD');
  const nio = system.starta('DDD 444', 'L1', '2026-11-27 10:00');
  system.avsluta(nio.nr, '2026-11-27 12:00');
  expect(nio).toMatchObject({ nr: 9, avgift: 30, status: Status.AVSLUTAT });
  system.andraFordon('DDD 444', 'Blå skåpbil', 'El');
  expect(system.hamtaFordon('DDD 444').miljoklass).toBe('El');
  expect(nio.avgift).toBe(30);
  const fore = faltdata(system);
  const text = new Filhanterare().spara(samlingar(system));
  const rader = text.split(/\r?\n/);
  expect(rader[0]).toBe('PARKERING;2');
  for (const rad of [
    'L1;Laddgatan;LADD', 'AAA 111;Röd Volvo;Övrig', 'BBB 222;Vit Saab;Övrig',
    'CCC 333;Röd kombi;Övrig', 'DDD 444;Blå skåpbil;El',
    '9;DDD 444;L1;2026-11-27 10:00;2026-11-27 12:00;AVSLUTAT;30',
  ]) expect(rader).toContain(rad);
  const nytt = new Parkeringssystem();
  const data = await oppnaText(text);
  expect(data.version).toBe(2);
  nytt.ersattData(data);
  expect(faltdata(nytt)).toEqual(fore);
  expect(faltdata(system)).toEqual(fore);
  expect(nytt.hamtaFordon('DDD 444').miljoklass).toBe('El');
  kontrolleraAvgifter(nytt, [40, 160, 30, 90, 40, 30, null, 30, 30]);
  kontrolleraReferenser(nytt);
});

test('test_AK10_b_version1_belopp_raknas_om', async () => {
  const rader = exempeltext().split(/\r?\n/);
  for (const rad of [12, 13, 14, 15, 16, 17, 19]) {
    rader[rad - 1] = rader[rad - 1].replace(/;\d+$/, ';999');
  }
  const system = new Parkeringssystem();
  let forsta;
  for (let gang = 0; gang < 2; gang++) {
    const data = await oppnaText(rader.join('\n'));
    expect(data.version).toBe(1);
    expect(data.tillfallen.filter((p) => p.nr !== 7).map((p) => p.avgift))
      .toEqual([999, 999, 999, 999, 999, 999, 999]);
    system.ersattData(await migrera(data));
    kontrolleraAvgifter(system, [40, 160, 30, 90, 40, 30, null, 30]);
    expect(faltdata(system)).toEqual(faltdata(skapaRakneexempel()));
    if (gang === 0) forsta = faltdata(system);
    else expect(faltdata(system)).toEqual(forsta);
    kontrolleraReferenser(system);
  }
});

test('test_AK10_c_version2_behaller_avgifter', async () => {
  const system = new Parkeringssystem();
  const data = await oppnaText(exempeltext(2));
  expect(data.version).toBe(2);
  system.ersattData(data);
  expect(system.zoner.map((z) => [z.kod, z.zontyp.kod])).toEqual([
    ['A1', 'A'], ['B2', 'B'], ['BO', 'BOENDE'], ['L1', 'LADD'],
  ]);
  expect(system.fordon.map((f) => [f.regnr, f.miljoklass])).toEqual([
    ['AAA 111', 'Övrig'], ['BBB 222', 'Hybrid'], ['CCC 333', 'Övrig'], ['DDD 444', 'El'],
  ]);
  expect(system.tillfallen.map((p) => p.nr)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
  kontrolleraAvgifter(system, [40, 160, 30, 90, 40, 30, null, 30, 75, 15]);
  system.andraFordon('BBB 222', 'Vit Saab', 'El');
  system.andraFordon('DDD 444', 'Blå skåpbil', 'Övrig');
  expect(system.hamtaFordon('BBB 222').miljoklass).toBe('El');
  expect(system.hamtaFordon('DDD 444').miljoklass).toBe('Övrig');
  kontrolleraAvgifter(system, [40, 160, 30, 90, 40, 30, null, 30, 75, 15]);
  const fore = faltdata(system);
  const text = new Filhanterare().spara(samlingar(system));
  expect(text.split(/\r?\n/)[0]).toBe('PARKERING;2');
  expect(text.split(/\r?\n/)).toContain('BBB 222;Vit Saab;El');
  expect(text.split(/\r?\n/)).toContain('DDD 444;Blå skåpbil;Övrig');
  const nytt = new Parkeringssystem();
  const sparade = await oppnaText(text);
  expect(sparade.version).toBe(2);
  nytt.ersattData(sparade);
  expect(faltdata(nytt)).toEqual(fore);
  expect(faltdata(system)).toEqual(fore);
  kontrolleraReferenser(nytt);
  const kopia = andraRad(exempeltext(2), 20, (rad) => rad.replace(/;30$/, ';40'));
  const medFyrtio = new Parkeringssystem();
  medFyrtio.ersattData(await oppnaText(kopia));
  expect(medFyrtio.hamtaTillfalle(8).avgift).toBe(40);
});

test('test_AK10_c_trasig_fil_version_och_miljoklass', async () => {
  const system = new Parkeringssystem();
  system.ersattData(await oppnaText(exempeltext(2)));
  const fore = faltdata(system);
  const referenser = samlingar(system);
  for (const [text, rad, orsak] of [
    [andraRad(exempeltext(2), 1, () => 'PARKERING;3'), 1, /okänd.*version/i],
    [andraRad(exempeltext(2), 9, () => 'BBB 222;Vit Saab;Grön'), 9, /ogiltig miljöklass/i],
    [andraRad(exempeltext(2), 8, () => 'AAA 111;Röd Volvo'), 8, /fel antal fält/i],
    [andraRad(exempeltext(), 7, () => 'AAA 111;Röd Volvo;Övrig'), 7, /fel antal fält/i],
    [andraRad(exempeltext(2), 22, (r) => r.replace(';L1;', ';X9;')), 22, /zon.*X9/i],
  ]) {
    const resultat = oppnaText(text).then((data) => system.ersattData(data));
    await expect(resultat).rejects.toBeInstanceOf(FilformatFel);
    await expect(resultat).rejects.toMatchObject({ kod: 'F08', rad, orsak: expect.stringMatching(orsak) });
    await expect(resultat).rejects.toHaveProperty('varden', { rad, orsak: expect.stringMatching(orsak) });
    expect(faltdata(system)).toEqual(fore);
    expect(system.zoner).toHaveLength(4);
    expect(system.fordon).toHaveLength(4);
    expect(system.tillfallen).toHaveLength(10);
    for (const namn of ['zoner', 'fordon', 'tillfallen']) {
      system[namn].forEach((objekt, index) => expect(objekt).toBe(referenser[namn][index]));
    }
  }
});

test('test_AK10_b_rapport_efter_version1', async () => {
  const system = new Parkeringssystem();
  await oppnaVersion1(system);
  const fore = faltdata(system);
  const forvantad = {
    tillfallen: [
      [2, 'BBB 222', 'A1', '2026-11-24 09:15', '2026-11-24 20:45', 160],
      [1, 'AAA 111', 'A1', '2026-11-24 10:00', '2026-11-24 12:00', 40],
      [5, 'AAA 111', 'B2', '2026-11-24 13:00', '2026-11-24 17:00', 40],
      [8, 'CCC 333', 'A1', '2026-11-24 07:00', '2026-11-24 08:10', 30],
    ],
    summa: 270,
  };
  expect(rapportdata(system.dygnsrapport('2026-11-24'))).toEqual(forvantad);
  expect(rapportdata(system.dygnsrapport('2026-11-25'))).toEqual({
    tillfallen: [[3, 'CCC 333', 'B2', '2026-11-24 22:30', '2026-11-25 01:15', 30]], summa: 30,
  });
  expect(rapportdata(system.dygnsrapport('2026-11-26'))).toEqual({
    tillfallen: [
      [4, 'DDD 444', 'BO', '2026-11-24 18:00', '2026-11-26 09:00', 90],
      [6, 'CCC 333', 'BO', '2026-11-25 23:00', '2026-11-26 00:00', 30],
    ],
    summa: 120,
  });
  expect(rapportdata(system.dygnsrapport('2026-11-24'))).toEqual(forvantad);
  expect(faltdata(system)).toEqual(fore);
  const nytt = new Parkeringssystem();
  await oppnaVersion1(nytt);
  expect(rapportdata(nytt.dygnsrapport('2026-11-24'))).toEqual(forvantad);
  expect(faltdata(nytt)).toEqual(fore);
  const text = new Filhanterare().spara(samlingar(system));
  const rundresa = new Parkeringssystem();
  rundresa.ersattData(await oppnaText(text));
  expect(rapportdata(rundresa.dygnsrapport('2026-11-24'))).toEqual(forvantad);
  expect(faltdata(rundresa)).toEqual(fore);
  expect(faltdata(system)).toEqual(fore);
});
