import { TextDecoder } from 'node:util';
import { afterEach, expect, test, vi } from 'vitest';
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import App from '../ui/App.jsx';
import { oppnaRakneexempel, tabellrader, valjMeny } from './uiTesthjalp.js';
import { kontrolleraFaltfel, kontrolleraOsparat } from './radTesthjalp.js';

afterEach(cleanup);

function fangaNedladdning() {
  const blobbar = [];
  const lankar = [];
  const beskrivningar = ['createObjectURL', 'revokeObjectURL']
    .map((namn) => [namn, Object.getOwnPropertyDescriptor(URL, namn)]);
  const skapaUrl = vi.fn((blob) => {
    blobbar.push(blob);
    return 'blob:test-csv';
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

function lasByte(blob) {
  return new Promise((resolveByte, reject) => {
    const lasare = new FileReader();
    lasare.onload = () => resolveByte(new Uint8Array(lasare.result));
    lasare.onerror = () => reject(lasare.error);
    lasare.readAsArrayBuffer(blob);
  });
}

function lasSystemvyer() {
  valjMeny('Zoner');
  const zoner = tabellrader();
  valjMeny('Fordon');
  const fordon = tabellrader();
  valjMeny('Tillfällen');
  return { zoner, fordon, tillfallen: tabellrader() };
}

function visaRapport() {
  valjMeny('Dygnsrapport');
  expect(screen.queryByRole('button', { name: 'Exportera CSV', exact: true })).not.toBeInTheDocument();
  fireEvent.change(screen.getByLabelText('Datum'), { target: { value: '2026-11-24' } });
  fireEvent.click(screen.getByRole('button', { name: 'Visa rapport', exact: true }));
  expect(screen.getByRole('heading', { name: 'Dygnsrapport 2026-11-24' })).toBeVisible();
  fireEvent.click(screen.getByRole('button', { name: 'Exportera CSV', exact: true }));
}

test('test_AK9_1_export_csv_i_granssnittet', async () => {
  const nedladdning = fangaNedladdning();
  try {
    render(<App />);
    await oppnaRakneexempel();
    const fore = lasSystemvyer();
    visaRapport();
    expect(screen.getByLabelText('Filnamn')).toHaveValue('dygnsrapport-2026-11-24.csv');
    const formular = screen.getByLabelText('Filnamn').closest('form');
    expect(within(formular).getAllByRole('button').map((knapp) => knapp.textContent))
      .toEqual(['Exportera', 'Avbryt']);
    fireEvent.click(within(formular).getByRole('button', { name: 'Exportera', exact: true }));
    expect(await screen.findByText(
      'Klart: Dygnsrapporten för 2026-11-24 har exporterats till dygnsrapport-2026-11-24.csv.',
    )).toBeVisible();
    kontrolleraOsparat(false);
    expect(nedladdning.skapaUrl).toHaveBeenCalledTimes(1);
    expect(nedladdning.lankar).toEqual([
      { filnamn: 'dygnsrapport-2026-11-24.csv', adress: 'blob:test-csv' },
    ]);
    const byte = await lasByte(nedladdning.blobbar[0]);
    expect(Array.from(byte.slice(0, 3))).toEqual([0xEF, 0xBB, 0xBF]);
    const text = new TextDecoder('utf-8', { fatal: true, ignoreBOM: true }).decode(byte.subarray(3));
    expect(text).toBe(
      'Plac;Fordon;Zon;Start;Slut;Avgift\r\n'
      + '1;BBB 222;A1;2026-11-24 09:15;2026-11-24 20:45;160\r\n'
      + '2;AAA 111;A1;2026-11-24 10:00;2026-11-24 12:00;40\r\n'
      + '3;AAA 111;B2;2026-11-24 13:00;2026-11-24 17:00;40\r\n'
      + '4;CCC 333;A1;2026-11-24 07:00;2026-11-24 08:10;30\r\n'
      + 'Summa;;;;;270\r\n',
    );
    expect(lasSystemvyer()).toEqual(fore);
    kontrolleraOsparat(false);
  } finally {
    nedladdning.aterstall();
  }
});

test('test_AK6_2_export_tomt_filnamn', async () => {
  const nedladdning = fangaNedladdning();
  try {
    render(<App />);
    await oppnaRakneexempel();
    visaRapport();
    const rapportrader = tabellrader();
    fireEvent.change(screen.getByLabelText('Filnamn'), { target: { value: '' } });
    fireEvent.click(screen.getByRole('button', { name: 'Exportera', exact: true }));
    kontrolleraFaltfel('Filnamn', '', 'Fel: Filnamn måste fyllas i.');
    expect(nedladdning.skapaUrl).not.toHaveBeenCalled();
    expect(nedladdning.lankar).toEqual([]);
    expect(screen.queryByText(/^Klart:/)).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Avbryt', exact: true }));
    expect(screen.queryByLabelText('Filnamn')).not.toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Exportera', exact: true })).not.toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Avbryt', exact: true })).not.toBeInTheDocument();
    expect(nedladdning.skapaUrl).not.toHaveBeenCalled();
    expect(nedladdning.lankar).toEqual([]);
    expect(screen.getByRole('heading', { name: 'Dygnsrapport 2026-11-24' })).toBeVisible();
    expect(tabellrader()).toEqual(rapportrader);
    kontrolleraOsparat(false);
  } finally {
    nedladdning.aterstall();
  }
});
