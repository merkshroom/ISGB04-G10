import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { afterEach, expect, test, vi } from 'vitest';
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import App from '../ui/App.jsx';
import { fyllFordon, fyllZon, oppnaRakneexempel, valjMeny } from './uiTesthjalp.js';
import { kontrolleraOsparat } from './radTesthjalp.js';

afterEach(cleanup);

function visaRapport(datum) {
  fireEvent.change(screen.getByLabelText('Datum'), { target: { value: datum } });
  fireEvent.click(screen.getByRole('button', { name: 'Visa rapport', exact: true }));
  expect(screen.getByRole('heading', { name: `Dygnsrapport ${datum}`, exact: true })).toBeVisible();
}

function rapportrader() {
  return within(screen.getByRole('table')).getAllByRole('row').slice(1)
    .map((rad) => within(rad).getAllByRole('cell').map((cell) => cell.textContent))
    .filter((celler) => /^\d+$/.test(celler[0]));
}

function lasBlob(blob) {
  return new Promise((resolveText, reject) => {
    const lasare = new FileReader();
    lasare.onload = () => resolveText(lasare.result);
    lasare.onerror = () => reject(lasare.error);
    lasare.readAsText(blob);
  });
}

function fangaNedladdning() {
  const blobbar = [];
  const lankar = [];
  const beskrivningar = ['createObjectURL', 'revokeObjectURL']
    .map((namn) => [namn, Object.getOwnPropertyDescriptor(URL, namn)]);
  const skapaUrl = vi.fn((blob) => {
    blobbar.push(blob);
    return 'blob:test-sparad-fil';
  });
  Object.defineProperties(URL, {
    createObjectURL: { configurable: true, writable: true, value: skapaUrl },
    revokeObjectURL: { configurable: true, writable: true, value: vi.fn() },
  });
  const klick = vi.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(function () {
    lankar.push({ filnamn: this.download, adress: this.getAttribute('href') });
  });
  return {
    blobbar, lankar, skapaUrl,
    aterstall() {
      klick.mockRestore();
      for (const [namn, beskrivning] of beskrivningar) {
        if (beskrivning) Object.defineProperty(URL, namn, beskrivning);
        else delete URL[namn];
      }
    },
  };
}

test('test_AK6_1_dygnsrapport', async () => {
  render(<App />);
  await oppnaRakneexempel();
  valjMeny('Dygnsrapport');
  expect(screen.getByLabelText('Datum')).toHaveAttribute('placeholder', 'ÅÅÅÅ-MM-DD');
  visaRapport('2026-11-24');
  expect(within(screen.getByRole('table')).getAllByRole('columnheader')
    .map((cell) => cell.textContent)).toEqual(['Plac', 'Fordon', 'Zon', 'Start', 'Slut', 'Avgift']);
  expect(rapportrader()).toEqual([
    ['1', 'BBB 222', 'A1', '09:15', '20:45', '160 kr'],
    ['2', 'AAA 111', 'A1', '10:00', '12:00', '40 kr'],
    ['3', 'AAA 111', 'B2', '13:00', '17:00', '40 kr'],
    ['4', 'CCC 333', 'A1', '07:00', '08:10', '30 kr'],
  ]);
  expect(screen.getByRole('table')).toHaveTextContent(/Summa\s*270\s*kr/);
  visaRapport('2026-11-26');
  expect(rapportrader()).toEqual([
    ['1', 'DDD 444', 'BO', '2026-11-24 18:00', '09:00', '90 kr'],
    ['2', 'CCC 333', 'BO', '2026-11-25 23:00', '00:00', '30 kr'],
  ]);
  expect(screen.getByRole('table')).toHaveTextContent(/Summa\s*120\s*kr/);
  visaRapport('2026-11-27');
  expect(screen.getByText('Inga avslutade tillfällen detta datum.')).toBeVisible();
  expect(rapportrader()).toEqual([]);
  expect(screen.getByRole('table')).toHaveTextContent(/Summa\s*0\s*kr/);
  expect(screen.getByRole('status')).not.toHaveTextContent(/^Fel:/);
  kontrolleraOsparat(false);
});

test('test_AK6_1_spara', async () => {
  const nedladdning = fangaNedladdning();
  try {
    render(<App />);
    await oppnaRakneexempel();
    valjMeny('Fordon');
    fireEvent.click(screen.getByRole('button', { name: 'Lägg till fordon' }));
    fyllFordon('EEE 555', 'Grön Saab');
    fireEvent.click(screen.getByRole('button', { name: 'Lägg till', exact: true }));
    kontrolleraOsparat(true);
    valjMeny('Spara');
    expect(screen.getByLabelText('Filnamn')).toHaveValue('rakneexempel.txt');
    fireEvent.click(screen.getByRole('button', { name: 'Spara till fil', exact: true }));
    expect(await screen.findByText('Klart: Data har sparats till rakneexempel.txt.')).toBeVisible();
    kontrolleraOsparat(false);
    expect(screen.getByRole('heading', { name: 'Fordon', exact: true })).toBeVisible();
    expect(screen.queryByLabelText('Filnamn')).not.toBeInTheDocument();
    expect(nedladdning.skapaUrl).toHaveBeenCalledTimes(1);
    expect(nedladdning.lankar).toEqual([
      { filnamn: 'rakneexempel.txt', adress: 'blob:test-sparad-fil' },
    ]);
    const sparadText = await lasBlob(nedladdning.blobbar[0]);
    const exempelrader = readFileSync(resolve('docs/exempel/rakneexempel.txt'), 'utf8').split(/\r?\n/);
    const nyaRader = exempelrader.map((rad, index) => {
      if (index === 0) return 'PARKERING;2';
      if (index >= 6 && index <= 9) return `${rad};Övrig`;
      if (index === 13 || index === 18) return rad.replace(/;40$/, ';30');
      return rad;
    });
    nyaRader.splice(nyaRader.indexOf('[TILLFALLEN]'), 0, 'EEE 555;Grön Saab;Övrig');
    expect(sparadText.split(/\r?\n/)).toEqual(nyaRader);
  } finally {
    nedladdning.aterstall();
  }
});

test('test_AK6_1_avsluta', () => {
  const forsta = render(<App />);
  valjMeny('Avsluta');
  const dialog = screen.getByRole('dialog');
  expect(dialog).toHaveTextContent('Vill du avsluta programmet?');
  expect(within(dialog).getAllByRole('button').map((knapp) => knapp.textContent))
    .toEqual(['Avsluta', 'Avbryt']);
  expect(within(dialog).getByRole('button', { name: 'Avbryt' })).toHaveFocus();
  fireEvent.click(within(dialog).getByRole('button', { name: 'Avbryt' }));
  expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  expect(screen.getByRole('heading', { name: 'Start', exact: true })).toBeVisible();
  expect(screen.getByText('I minnet finns 0 zoner, 0 fordon och 0 tillfällen.')).toBeVisible();
  kontrolleraOsparat(false);
  valjMeny('Avsluta');
  fireEvent.click(within(screen.getByRole('dialog')).getByRole('button', { name: 'Avsluta' }));
  expect(screen.getByText('Programmet är avslutat. Du kan nu stänga fliken.')).toBeVisible();
  for (const knapp of within(screen.getByRole('navigation')).getAllByRole('button')) {
    expect(knapp).toBeDisabled();
  }
  forsta.unmount();
  render(<App />);
  valjMeny('Zoner');
  fireEvent.click(screen.getByRole('button', { name: 'Lägg till zon' }));
  fyllZon('A1', 'Torggatan', 'A');
  fireEvent.click(screen.getByRole('button', { name: 'Lägg till', exact: true }));
  valjMeny('Avsluta');
  const osparatDialog = screen.getByRole('dialog');
  expect(osparatDialog).toHaveTextContent('Det finns osparade ändringar. Vill du spara innan du avslutar?');
  expect(within(osparatDialog).getAllByRole('button').map((knapp) => knapp.textContent))
    .toEqual(['Spara och avsluta', 'Avsluta utan att spara', 'Avbryt']);
  expect(within(osparatDialog).getByRole('button', { name: 'Avbryt' })).toHaveFocus();
});
