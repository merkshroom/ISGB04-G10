import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { File } from 'node:buffer';
import { expect, test } from 'vitest';
import { Filhanterare, FilformatFel } from '../storage/Filhanterare.js';
import { Parkeringssystem } from '../logic/Parkeringssystem.js';

function exempeltext() {
  return readFileSync(resolve('docs/exempel/rakneexempel-v2.txt'), 'utf8');
}

function oppnaText(text) {
  return new Filhanterare().oppna(new File([text], 'parkering.txt', {
    type: 'text/plain', lastModified: 0,
  }));
}

function faltdata(system) {
  return {
    zoner: system.zoner.map((z) => [z.kod, z.gatunamn, z.zontyp.kod]),
    fordon: system.fordon.map((f) => [f.regnr, f.beskrivning, f.miljoklass]),
    tillfallen: system.tillfallen.map((p) => [
      p.nr, p.fordon.regnr, p.zon.kod, p.start.getTime(), p.slut?.getTime() ?? null,
      p.avgift, p.status,
    ]),
  };
}

test('test_K5_tom_rad_fore_versionsrad', async () => {
  const system = new Parkeringssystem();
  system.ersattData(await oppnaText(exempeltext()));
  const fore = faltdata(system);
  const referenser = { zoner: system.zoner, fordon: system.fordon, tillfallen: system.tillfallen };
  const orsak = 'Saknad version: förväntade PARKERING;1 eller PARKERING;2.';
  for (const prefix of ['\n', '   \n']) {
    const resultat = oppnaText(prefix + exempeltext()).then((data) => system.ersattData(data));
    await expect(resultat).rejects.toBeInstanceOf(FilformatFel);
    await expect(resultat).rejects.toMatchObject({
      kod: 'F08', rad: 1, orsak, varden: { rad: 1, orsak },
    });
    expect(faltdata(system)).toEqual(fore);
    expect(system.zoner).toHaveLength(4);
    expect(system.fordon).toHaveLength(4);
    expect(system.tillfallen).toHaveLength(10);
    for (const namn of ['zoner', 'fordon', 'tillfallen']) {
      system[namn].forEach((objekt, index) => expect(objekt).toBe(referenser[namn][index]));
    }
  }
});

test('test_K5_tomma_rader_efter_versionsrad', async () => {
  const originalrader = exempeltext().split(/\r?\n/);
  if (originalrader.at(-1) === '') originalrader.pop();
  for (const tomrad of ['', '   ']) {
    const rader = [];
    for (const rad of originalrader) {
      if (rad === '[FORDON]' || rad === '[TILLFALLEN]') rader.push(tomrad);
      rader.push(rad);
      if (rad === 'PARKERING;2') rader.push(tomrad);
    }
    rader.push(tomrad, '');
    const system = new Parkeringssystem();
    const data = await oppnaText(rader.join('\n'));
    expect(data.version).toBe(2);
    system.ersattData(data);
    expect(system.zoner).toHaveLength(4);
    expect(system.fordon).toHaveLength(4);
    expect(system.tillfallen).toHaveLength(10);
    const original = new Parkeringssystem();
    original.ersattData(await oppnaText(exempeltext()));
    expect(faltdata(system)).toEqual(faltdata(original));
    for (const p of system.tillfallen) {
      expect(p.zon).toBe(system.hamtaZon(p.zon.kod));
      expect(p.fordon).toBe(system.hamtaFordon(p.fordon.regnr));
    }
  }
});
